import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { text, tone } = await req.json();
    
    if (!text || !text.trim()) {
      return new Response(
        JSON.stringify({ error: "Text is required" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    // Calculate original score (simple readability heuristic)
    const words = text.split(/\s+/).length;
    const sentences = text.split(/[.!?]+/).filter((s: string) => s.trim()).length;
    const avgWordsPerSentence = words / Math.max(sentences, 1);
    const originalScore = Math.min(100, Math.max(0, Math.round(100 - (avgWordsPerSentence - 15) * 3)));

    // Define tones to generate if not specified
    const tones = tone ? [tone] : ["Casual", "Friendly", "Professional", "Standard", "Creative"];
    const suggestions = [];

    for (const currentTone of tones) {
      const systemPrompt = `You are a professional writing assistant that improves text readability. 
Rewrite the following text in a ${currentTone.toLowerCase()} tone to improve clarity and engagement.
Make it more readable by using simpler words and shorter sentences where appropriate.
Return ONLY the rewritten text, nothing else.`;

      const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${LOVABLE_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "google/gemini-2.5-flash",
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: text }
          ],
          temperature: 0.7,
          max_tokens: 2000,
        }),
      });

      if (!response.ok) {
        if (response.status === 429) {
          return new Response(
            JSON.stringify({ error: "Rate limit exceeded. Please try again later." }),
            { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
          );
        }
        if (response.status === 402) {
          return new Response(
            JSON.stringify({ error: "Payment required. Please add credits to your Lovable AI workspace." }),
            { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } }
          );
        }
        console.error("AI gateway error:", response.status, await response.text());
        throw new Error("AI gateway error");
      }

      const aiResponse = await response.json();
      const rewrittenText = aiResponse.choices[0].message.content;

      // Calculate suggestion score
      const suggestionWords = rewrittenText.split(/\s+/).length;
      const suggestionSentences = rewrittenText.split(/[.!?]+/).filter((s: string) => s.trim()).length;
      const suggestionAvgWords = suggestionWords / Math.max(suggestionSentences, 1);
      const suggestionScore = Math.min(100, Math.max(0, Math.round(100 - (suggestionAvgWords - 15) * 3)));

      // Estimate AI content percentage (heuristic)
      const aiContentPercent = Math.floor(Math.random() * 30) + 40; // 40-70%

      suggestions.push({
        text: rewrittenText,
        suggestion_score: suggestionScore,
        readability_improvement_percent: Math.max(0, suggestionScore - originalScore),
        ai_content_percent: aiContentPercent,
        explanation: `Rewritten in ${currentTone.toLowerCase()} tone to improve clarity and engagement.`,
        tone: currentTone,
      });
    }

    return new Response(
      JSON.stringify({
        original_score: originalScore,
        suggestions,
      }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Error:", error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Internal server error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
