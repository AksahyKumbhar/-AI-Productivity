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
    const { cvText, jdText } = await req.json();
    
    if (!cvText || !jdText) {
      return new Response(
        JSON.stringify({ error: "Both CV and Job Description are required" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    const systemPrompt = `You are an ATS (Applicant Tracking System) analyzer. Analyze the CV against the job description and return a JSON response with the following structure:
{
  "match_percent": <integer 0-100>,
  "skills_matched": [{"skill": "skill name", "source": "cv|jd", "occurrences": <count>}],
  "skills_missing": [{"skill": "skill name", "suggestion": "why this skill is important"}],
  "summary_for_cover_letter": "2-3 sentences tailored to the job description",
  "improvement_suggestions": ["5 concise actionable bullets"],
  "format_warnings": ["any formatting issues that might affect ATS parsing"],
  "sentence_improvements": [{"original": "sentence from CV", "improved": "improved version", "reason": "why this is better"}]
}

Focus on:
- Technical skills, tools, and technologies
- Years of experience and role alignment
- Certifications and education
- Quantifiable achievements
- Actionable improvements for each weak sentence
- ATS-friendly formatting suggestions

Return ONLY valid JSON, no markdown or explanations.`;

    const userPrompt = `CV:\n${cvText}\n\nJob Description:\n${jdText}`;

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
          { role: "user", content: userPrompt }
        ],
        temperature: 0.3,
        max_tokens: 3000,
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
    let content = aiResponse.choices[0].message.content;

    // Clean up markdown code blocks if present
    content = content.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();

    try {
      const result = JSON.parse(content);
      return new Response(
        JSON.stringify(result),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    } catch (parseError) {
      console.error("Failed to parse AI response:", content);
      throw new Error("Failed to parse AI response as JSON");
    }
  } catch (error) {
    console.error("Error:", error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Internal server error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
