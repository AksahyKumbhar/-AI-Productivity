// import { useState } from "react";
// import { Button } from "@/components/ui/button";
// import { Textarea } from "@/components/ui/textarea";
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
// import { Label } from "@/components/ui/label";
// import { Input } from "@/components/ui/input";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import { Badge } from "@/components/ui/badge";
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
// import { Copy, RefreshCw, Upload, Loader2 } from "lucide-react";
// import { useToast } from "@/hooks/use-toast";
// import { supabase } from "@/integrations/supabase/client";

// type Suggestion = {
//   text: string;
//   suggestion_score: number;
//   readability_improvement_percent: number;
//   ai_content_percent: number;
//   explanation: string;
//   tone: string;
// };

// const Readability = () => {
//   const [inputText, setInputText] = useState("");
//   const [file, setFile] = useState<File | null>(null);
//   const [selectedTone, setSelectedTone] = useState<string>("all");
//   const [isAnalyzing, setIsAnalyzing] = useState(false);
//   const [results, setResults] = useState<{
//     original_score: number;
//     suggestions: Suggestion[];
//   } | null>(null);
//   const [regeneratingIndex, setRegeneratingIndex] = useState<number | null>(null);
//   const { toast } = useToast();

//   const getScoreColor = (score: number): string => {
//     if (score <= 20) return "text-score-very-low";
//     if (score <= 40) return "text-score-low";
//     if (score <= 60) return "text-score-medium";
//     if (score <= 80) return "text-score-high";
//     return "text-score-very-high";
//   };

//   const getScoreBadge = (score: number): string => {
//     if (score <= 20) return "Very Low";
//     if (score <= 40) return "Low";
//     if (score <= 60) return "Medium";
//     if (score <= 80) return "Good";
//     return "Excellent";
//   };

//   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     if (e.target.files && e.target.files[0]) {
//       setFile(e.target.files[0]);
//     }
//   };

//   const handleAnalyze = async () => {
//     let textToAnalyze = inputText;

//     if (file) {
//       const reader = new FileReader();
//       textToAnalyze = await new Promise((resolve, reject) => {
//         reader.onload = (e) => resolve(e.target?.result as string);
//         reader.onerror = reject;
//         reader.readAsText(file);
//       });
//     }

//     if (!textToAnalyze.trim()) {
//       toast({
//         title: "Input required",
//         description: "Please enter text or upload a file to analyze.",
//         variant: "destructive",
//       });
//       return;
//     }

//     setIsAnalyzing(true);
    
//     try {
//       const { data, error } = await supabase.functions.invoke('analyze-readability', {
//         body: { 
//           text: textToAnalyze,
//           tone: selectedTone === "all" ? null : selectedTone
//         }
//       });

//       if (error) throw error;

//       if (data.error) {
//         toast({
//           title: "Error",
//           description: data.error,
//           variant: "destructive",
//         });
//         return;
//       }

//       setResults(data);
//       toast({
//         title: "Analysis complete!",
//         description: "Your text has been analyzed successfully.",
//       });
//     } catch (error) {
//       console.error("Error analyzing text:", error);
//       toast({
//         title: "Error",
//         description: "Failed to analyze text. Please try again.",
//         variant: "destructive",
//       });
//     } finally {
//       setIsAnalyzing(false);
//     }
//   };

//   const handleRegenerate = async (index: number, tone: string) => {
//     setRegeneratingIndex(index);
    
//     try {
//       const { data, error } = await supabase.functions.invoke('regenerate-suggestion', {
//         body: { 
//           text: inputText,
//           tone: tone,
//           originalScore: results?.original_score || 0
//         }
//       });

//       if (error) throw error;

//       if (data.error) {
//         toast({
//           title: "Error",
//           description: data.error,
//           variant: "destructive",
//         });
//         return;
//       }

//       if (results) {
//         const newSuggestions = [...results.suggestions];
//         newSuggestions[index] = data;
//         setResults({
//           ...results,
//           suggestions: newSuggestions,
//         });
//         toast({
//           title: "Regenerated!",
//           description: "A new variation has been created.",
//         });
//       }
//     } catch (error) {
//       console.error("Error regenerating:", error);
//       toast({
//         title: "Error",
//         description: "Failed to regenerate. Please try again.",
//         variant: "destructive",
//       });
//     } finally {
//       setRegeneratingIndex(null);
//     }
//   };

//   const handleCopy = (text: string) => {
//     navigator.clipboard.writeText(text);
//     toast({
//       title: "Copied!",
//       description: "Text copied to clipboard.",
//     });
//   };

//   return (
//     <div className="container py-12 max-w-6xl animate-fade-in">
//       <div className="mb-8">
//         <h1 className="text-4xl font-bold mb-2">Readability Analyzer</h1>
//         <p className="text-muted-foreground">
//           Improve your writing with AI-powered suggestions in multiple tones.
//         </p>
//       </div>

//       <div className="grid lg:grid-cols-2 gap-8">
//         {/* Input Section */}
//         <div>
//           <Card>
//             <CardHeader>
//               <CardTitle>Input Text</CardTitle>
//               <CardDescription>
//                 Enter your text or upload a file to analyze.
//               </CardDescription>
//             </CardHeader>
//             <CardContent className="space-y-4">
//               <Tabs defaultValue="text">
//                 <TabsList className="grid w-full grid-cols-2">
//                   <TabsTrigger value="text">Text Input</TabsTrigger>
//                   <TabsTrigger value="file">File Upload</TabsTrigger>
//                 </TabsList>
//                 <TabsContent value="text" className="space-y-4">
//                   <div>
//                     <Label htmlFor="text">Your Text</Label>
//                     <Textarea
//                       id="text"
//                       placeholder="Paste your text here..."
//                       className="min-h-[300px] mt-2"
//                       value={inputText}
//                       onChange={(e) => setInputText(e.target.value)}
//                     />
//                   </div>
//                 </TabsContent>
//                 <TabsContent value="file" className="space-y-4">
//                   <div>
//                     <Label htmlFor="file">Upload File</Label>
//                     <div className="flex items-center gap-2 mt-2">
//                       <Input
//                         id="file"
//                         type="file"
//                         accept=".txt,.pdf,.doc,.docx,.rtf,.md"
//                         onChange={handleFileChange}
//                       />
//                       <Button variant="outline" size="icon">
//                         <Upload className="h-4 w-4" />
//                       </Button>
//                     </div>
//                     {file && (
//                       <p className="text-sm text-muted-foreground mt-2">
//                         Selected: {file.name}
//                       </p>
//                     )}
//                   </div>
//                 </TabsContent>
//               </Tabs>

//               <div>
//                 <Label htmlFor="tone">Select Tone (Optional)</Label>
//                 <Select value={selectedTone} onValueChange={setSelectedTone}>
//                   <SelectTrigger id="tone" className="mt-2">
//                     <SelectValue placeholder="Select a tone" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     <SelectItem value="all">All Tones (5 variations)</SelectItem>
//                     <SelectItem value="Casual">Casual</SelectItem>
//                     <SelectItem value="Friendly">Friendly</SelectItem>
//                     <SelectItem value="Professional">Professional</SelectItem>
//                     <SelectItem value="Standard">Standard</SelectItem>
//                     <SelectItem value="Creative">Creative</SelectItem>
//                   </SelectContent>
//                 </Select>
//               </div>

//               <Button
//                 onClick={handleAnalyze}
//                 disabled={isAnalyzing}
//                 className="w-full shadow-glow"
//                 size="lg"
//               >
//                 {isAnalyzing ? (
//                   <>
//                     <Loader2 className="mr-2 h-4 w-4 animate-spin" />
//                     Analyzing...
//                   </>
//                 ) : (
//                   "Analyze Text"
//                 )}
//               </Button>
//             </CardContent>
//           </Card>
//         </div>

//         {/* Results Section */}
//         <div>
//           {results ? (
//             <div className="space-y-6">
//               <Card>
//                 <CardHeader>
//                   <CardTitle>Original Score</CardTitle>
//                 </CardHeader>
//                 <CardContent>
//                   <div className="flex items-center justify-between">
//                     <div>
//                       <div className={`text-5xl font-bold ${getScoreColor(results.original_score)}`}>
//                         {results.original_score}
//                       </div>
//                       <Badge variant="outline" className="mt-2">
//                         {getScoreBadge(results.original_score)}
//                       </Badge>
//                     </div>
//                   </div>
//                 </CardContent>
//               </Card>

//               <div className="space-y-4">
//                 <h3 className="text-2xl font-bold">Suggestions</h3>
//                 {results.suggestions.map((suggestion, index) => (
//                   <Card key={index} className="shadow-card">
//                     <CardHeader>
//                       <div className="flex items-center justify-between">
//                         <div className="flex items-center gap-2">
//                           <CardTitle className="text-lg">{suggestion.tone}</CardTitle>
//                           <Badge variant="secondary">
//                             Score: {suggestion.suggestion_score}
//                           </Badge>
//                         </div>
//                         <div className="flex gap-2">
//                           <Button
//                             variant="outline"
//                             size="icon"
//                             onClick={() => handleRegenerate(index, suggestion.tone)}
//                             disabled={regeneratingIndex === index}
//                           >
//                             {regeneratingIndex === index ? (
//                               <Loader2 className="h-4 w-4 animate-spin" />
//                             ) : (
//                               <RefreshCw className="h-4 w-4" />
//                             )}
//                           </Button>
//                           <Button
//                             variant="outline"
//                             size="icon"
//                             onClick={() => handleCopy(suggestion.text)}
//                           >
//                             <Copy className="h-4 w-4" />
//                           </Button>
//                         </div>
//                       </div>
//                       <CardDescription>{suggestion.explanation}</CardDescription>
//                     </CardHeader>
//                     <CardContent>
//                       <p className="text-sm mb-4 leading-relaxed">{suggestion.text}</p>
//                       <div className="flex gap-4 text-xs text-muted-foreground">
//                         <div>
//                           Improvement:{" "}
//                           <span className="text-score-very-high font-semibold">
//                             +{suggestion.readability_improvement_percent}%
//                           </span>
//                         </div>
//                         <div>
//                           AI Content:{" "}
//                           <span className="font-semibold">
//                             {suggestion.ai_content_percent}%
//                           </span>
//                         </div>
//                       </div>
//                     </CardContent>
//                   </Card>
//                 ))}
//               </div>
//             </div>
//           ) : (
//             <Card className="h-full flex items-center justify-center min-h-[400px]">
//               <CardContent className="text-center">
//                 <p className="text-muted-foreground">
//                   Enter text and click "Analyze Text" to see results.
//                 </p>
//               </CardContent>
//             </Card>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Readability;



import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Copy, RefreshCw, Upload, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

type Suggestion = {
  text: string;
  suggestion_score: number;
  readability_improvement_percent: number;
  ai_content_percent: number;
  explanation: string;
  tone: string;
};

const Readability = () => {
  const [inputText, setInputText] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [selectedTone, setSelectedTone] = useState<string>("all");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState<{
    original_score: number;
    suggestions: Suggestion[];
  } | null>(null);
  const [regeneratingIndex, setRegeneratingIndex] = useState<number | null>(null);
  const { toast } = useToast();

  const getScoreColor = (score: number): string => {
    if (score <= 20) return "text-score-very-low";
    if (score <= 40) return "text-score-low";
    if (score <= 60) return "text-score-medium";
    if (score <= 80) return "text-score-high";
    return "text-score-very-high";
  };

  const getScoreBadge = (score: number): string => {
    if (score <= 20) return "Very Low";
    if (score <= 40) return "Low";
    if (score <= 60) return "Medium";
    if (score <= 80) return "Good";
    return "Excellent";
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleAnalyze = async () => {
    let textToAnalyze = inputText;

    if (file) {
      const reader = new FileReader();
      textToAnalyze = await new Promise((resolve, reject) => {
        reader.onload = (e) => resolve(e.target?.result as string);
        reader.onerror = reject;
        reader.readAsText(file);
      });
    }

    if (!textToAnalyze.trim()) {
      toast({
        title: "Input required",
        description: "Please enter text or upload a file to analyze.",
        variant: "destructive",
      });
      return;
    }

    setIsAnalyzing(true);

    try {
      const { data, error } = await supabase.functions.invoke("analyze-readability", {
        body: {
          text: textToAnalyze,
          tone: selectedTone === "all" ? null : selectedTone,
        },
      });

      if (error) throw error;

      if (data.error) {
        toast({
          title: "Error",
          description: data.error,
          variant: "destructive",
        });
        return;
      }

      setResults(data);
      toast({
        title: "Analysis complete!",
        description: "Your text has been analyzed successfully.",
      });
    } catch (error) {
      console.error("Error analyzing text:", error);
      toast({
        title: "Error",
        description: "Failed to analyze text. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleRegenerate = async (index: number, tone: string) => {
    setRegeneratingIndex(index);

    try {
      const { data, error } = await supabase.functions.invoke("regenerate-suggestion", {
        body: {
          text: inputText,
          tone: tone,
          originalScore: results?.original_score || 0,
        },
      });

      if (error) throw error;

      if (data.error) {
        toast({
          title: "Error",
          description: data.error,
          variant: "destructive",
        });
        return;
      }

      if (results) {
        const newSuggestions = [...results.suggestions];
        newSuggestions[index] = data;

        setResults({
          ...results,
          suggestions: newSuggestions,
        });

        toast({
          title: "Regenerated!",
          description: "A new variation has been created.",
        });
      }
    } catch (error) {
      console.error("Error regenerating:", error);
      toast({
        title: "Error",
        description: "Failed to regenerate. Please try again.",
        variant: "destructive",
      });
    } finally {
      setRegeneratingIndex(null);
    }
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied!",
      description: "Text copied to clipboard.",
    });
  };

  // ✅ CLEAR BUTTON FUNCTION
  const handleClear = () => {
    setInputText("");
    setFile(null);
    setResults(null);
    toast({
      title: "Cleared",
      description: "Text, file & results have been reset.",
    });
  };

  return (
    <div className="container py-12 max-w-6xl animate-fade-in">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Readability Analyzer</h1>
        <p className="text-muted-foreground">Improve your writing with AI-powered suggestions in multiple tones.</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle>Input Text</CardTitle>
              <CardDescription>Enter your text or upload a file to analyze.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Tabs defaultValue="text">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="text">Text Input</TabsTrigger>
                  <TabsTrigger value="file">File Upload</TabsTrigger>
                </TabsList>

                <TabsContent value="text" className="space-y-4">
                  <div>
                    <Label htmlFor="text">Your Text</Label>
                    <Textarea
                      id="text"
                      placeholder="Paste your text here..."
                      className="min-h-[300px] mt-2"
                      value={inputText}
                      onChange={(e) => setInputText(e.target.value)}
                    />
                  </div>
                </TabsContent>

                <TabsContent value="file" className="space-y-4">
                  <div>
                    <Label htmlFor="file">Upload File</Label>
                    <div className="flex items-center gap-2 mt-2">
                      <Input
                        key={file ? file.name : "no-file"} // resets input file visually
                        id="file"
                        type="file"
                        accept=".txt,.pdf,.doc,.docx,.rtf,.md"
                        onChange={handleFileChange}
                      />
                      <Button variant="outline" size="icon">
                        <Upload className="h-4 w-4" />
                      </Button>
                    </div>
                    {file && <p className="text-sm text-muted-foreground mt-2">Selected: {file.name}</p>}
                  </div>
                </TabsContent>
              </Tabs>

              <div>
                <Label htmlFor="tone">Select Tone (Optional)</Label>
                <Select value={selectedTone} onValueChange={setSelectedTone}>
                  <SelectTrigger id="tone" className="mt-2">
                    <SelectValue placeholder="Select a tone" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Tones (5 variations)</SelectItem>
                    <SelectItem value="Casual">Casual</SelectItem>
                    <SelectItem value="Friendly">Friendly</SelectItem>
                    <SelectItem value="Professional">Professional</SelectItem>
                    <SelectItem value="Standard">Standard</SelectItem>
                    <SelectItem value="Creative">Creative</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Analyze + Clear Buttons */}
              <div className="flex gap-2">
                <Button
                  onClick={handleAnalyze}
                  disabled={isAnalyzing}
                  className="w-full shadow-glow"
                  size="lg"
                >
                  {isAnalyzing ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    "Analyze Text"
                  )}
                </Button>

                <Button variant="outline" size="lg" onClick={handleClear} className="w-full">
                  Clear
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Results Section */}
        <div>
          {results ? (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Original Score</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className={`text-5xl font-bold ${getScoreColor(results.original_score)}`}>
                        {results.original_score}
                      </div>
                      <Badge variant="outline" className="mt-2">
                        {getScoreBadge(results.original_score)}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="space-y-4">
                <h3 className="text-2xl font-bold">Suggestions</h3>

                {results.suggestions.map((suggestion, index) => (
                  <Card key={index} className="shadow-card">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <CardTitle className="text-lg">{suggestion.tone}</CardTitle>
                          <Badge variant="secondary">Score: {suggestion.suggestion_score}</Badge>
                        </div>

                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() => handleRegenerate(index, suggestion.tone)}
                            disabled={regeneratingIndex === index}
                          >
                            {regeneratingIndex === index ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                              <RefreshCw className="h-4 w-4" />
                            )}
                          </Button>

                          <Button variant="outline" size="icon" onClick={() => handleCopy(suggestion.text)}>
                            <Copy className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>

                      <CardDescription>{suggestion.explanation}</CardDescription>
                    </CardHeader>

                    <CardContent>
                      <p className="text-sm mb-4 leading-relaxed">{suggestion.text}</p>

                      <div className="flex gap-4 text-xs text-muted-foreground">
                        <div>
                          Improvement:
                          <span className="text-score-very-high font-semibold">
                            +{suggestion.readability_improvement_percent}%
                          </span>
                        </div>

                        <div>
                          AI Content:
                          <span className="font-semibold">{suggestion.ai_content_percent}%</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ) : (
            <Card className="h-full flex items-center justify-center min-h-[400px]">
              <CardContent className="text-center">
                <p className="text-muted-foreground">Enter text and click "Analyze Text" to see results.</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default Readability;
