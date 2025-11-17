// import { useState } from "react";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
// import { Label } from "@/components/ui/label";
// import { Input } from "@/components/ui/input";
// import { Textarea } from "@/components/ui/textarea";
// import { Badge } from "@/components/ui/badge";
// import { Progress } from "@/components/ui/progress";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import { Upload, Loader2, CheckCircle2, XCircle, Lightbulb } from "lucide-react";
// import { useToast } from "@/hooks/use-toast";
// import { supabase } from "@/integrations/supabase/client";

// type ATSResults = {
//   match_percent: number;
//   skills_matched: { skill: string; source: string; occurrences: number }[];
//   skills_missing: { skill: string; suggestion: string }[];
//   summary_for_cover_letter: string;
//   improvement_suggestions: string[];
//   format_warnings: string[];
//   sentence_improvements?: { original: string; improved: string; reason: string }[];
// };

// const ATS = () => {
//   const [cvFile, setCvFile] = useState<File | null>(null);
//   const [jdFile, setJdFile] = useState<File | null>(null);
//   const [cvText, setCvText] = useState("");
//   const [jdText, setJdText] = useState("");
//   const [isAnalyzing, setIsAnalyzing] = useState(false);
//   const [results, setResults] = useState<ATSResults | null>(null);
//   const { toast } = useToast();

//   const handleFileChange = (
//     e: React.ChangeEvent<HTMLInputElement>,
//     type: "cv" | "jd"
//   ) => {
//     if (e.target.files && e.target.files[0]) {
//       if (type === "cv") {
//         setCvFile(e.target.files[0]);
//       } else {
//         setJdFile(e.target.files[0]);
//       }
//     }
//   };

//   const handleAnalyze = async () => {
//     let cvTextToAnalyze = cvText;
//     let jdTextToAnalyze = jdText;

//     if (cvFile) {
//       const reader = new FileReader();
//       cvTextToAnalyze = await new Promise((resolve, reject) => {
//         reader.onload = (e) => resolve(e.target?.result as string);
//         reader.onerror = reject;
//         reader.readAsText(cvFile);
//       });
//     }

//     if (jdFile) {
//       const reader = new FileReader();
//       jdTextToAnalyze = await new Promise((resolve, reject) => {
//         reader.onload = (e) => resolve(e.target?.result as string);
//         reader.onerror = reject;
//         reader.readAsText(jdFile);
//       });
//     }

//     if (!cvTextToAnalyze.trim() || !jdTextToAnalyze.trim()) {
//       toast({
//         title: "Input required",
//         description: "Please provide both CV and Job Description (via text or file).",
//         variant: "destructive",
//       });
//       return;
//     }

//     setIsAnalyzing(true);

//     try {
//       const { data, error } = await supabase.functions.invoke('analyze-ats', {
//         body: { 
//           cvText: cvTextToAnalyze,
//           jdText: jdTextToAnalyze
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
//         description: `Your resume matches ${data.match_percent}% with the job description.`,
//       });
//     } catch (error) {
//       console.error("Error analyzing:", error);
//       toast({
//         title: "Error",
//         description: "Failed to analyze. Please try again.",
//         variant: "destructive",
//       });
//     } finally {
//       setIsAnalyzing(false);
//     }
//   };

//   const getMatchColor = (percent: number): string => {
//     if (percent <= 40) return "text-score-very-low";
//     if (percent <= 60) return "text-score-medium";
//     if (percent <= 80) return "text-score-high";
//     return "text-score-very-high";
//   };

//   return (
//     <div className="container py-12 max-w-6xl animate-fade-in">
//       <div className="mb-8">
//         <h1 className="text-4xl font-bold mb-2">ATS Resume Scanner</h1>
//         <p className="text-muted-foreground">
//           Optimize your resume for Applicant Tracking Systems and increase your chances of getting hired.
//         </p>
//       </div>

//       <div className="grid lg:grid-cols-2 gap-8">
//         {/* Upload Section */}
//         <div className="space-y-6">
//           <Card>
//             <CardHeader>
//               <CardTitle>Upload Files</CardTitle>
//               <CardDescription>
//                 Upload your CV and the job description to analyze compatibility.
//               </CardDescription>
//             </CardHeader>
//             <CardContent className="space-y-6">
//               <Tabs defaultValue="file">
//                 <TabsList className="grid w-full grid-cols-2">
//                   <TabsTrigger value="file">File Upload</TabsTrigger>
//                   <TabsTrigger value="text">Text Input</TabsTrigger>
//                 </TabsList>
                
//                 <TabsContent value="file" className="space-y-6">
//                   <div className="space-y-2">
//                     <Label htmlFor="cv">Your Resume/CV</Label>
//                     <div className="flex items-center gap-2">
//                       <Input
//                         id="cv"
//                         type="file"
//                         accept=".pdf,.doc,.docx,.txt,.rtf,.md"
//                         onChange={(e) => handleFileChange(e, "cv")}
//                       />
//                       <Button variant="outline" size="icon">
//                         <Upload className="h-4 w-4" />
//                       </Button>
//                     </div>
//                     {cvFile && (
//                       <p className="text-sm text-muted-foreground flex items-center gap-2">
//                         <CheckCircle2 className="h-4 w-4 text-score-very-high" />
//                         {cvFile.name}
//                       </p>
//                     )}
//                     <p className="text-xs text-muted-foreground">
//                       Supported: PDF, DOC, DOCX, TXT, RTF, MD
//                     </p>
//                   </div>

//                   <div className="space-y-2">
//                     <Label htmlFor="jd">Job Description</Label>
//                     <div className="flex items-center gap-2">
//                       <Input
//                         id="jd"
//                         type="file"
//                         accept=".pdf,.doc,.docx,.txt,.rtf,.md"
//                         onChange={(e) => handleFileChange(e, "jd")}
//                       />
//                       <Button variant="outline" size="icon">
//                         <Upload className="h-4 w-4" />
//                       </Button>
//                     </div>
//                     {jdFile && (
//                       <p className="text-sm text-muted-foreground flex items-center gap-2">
//                         <CheckCircle2 className="h-4 w-4 text-score-very-high" />
//                         {jdFile.name}
//                       </p>
//                     )}
//                     <p className="text-xs text-muted-foreground">
//                       Supported: PDF, DOC, DOCX, TXT, RTF, MD
//                     </p>
//                   </div>
//                 </TabsContent>

//                 <TabsContent value="text" className="space-y-6">
//                   <div className="space-y-2">
//                     <Label htmlFor="cv-text">Your Resume/CV (Text)</Label>
//                     <Textarea
//                       id="cv-text"
//                       placeholder="Paste your resume text here..."
//                       className="min-h-[200px]"
//                       value={cvText}
//                       onChange={(e) => setCvText(e.target.value)}
//                     />
//                   </div>

//                   <div className="space-y-2">
//                     <Label htmlFor="jd-text">Job Description (Text)</Label>
//                     <Textarea
//                       id="jd-text"
//                       placeholder="Paste job description here..."
//                       className="min-h-[200px]"
//                       value={jdText}
//                       onChange={(e) => setJdText(e.target.value)}
//                     />
//                   </div>
//                 </TabsContent>
//               </Tabs>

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
//                   "Analyze Compatibility"
//                 )}
//               </Button>
//             </CardContent>
//           </Card>
//         </div>

//         {/* Results Section */}
//         <div>
//           {results ? (
//             <div className="space-y-6">
//               <Card className="shadow-card">
//                 <CardHeader>
//                   <CardTitle>Match Score</CardTitle>
//                 </CardHeader>
//                 <CardContent>
//                   <div className="space-y-4">
//                     <div className={`text-6xl font-bold ${getMatchColor(results.match_percent)}`}>
//                       {results.match_percent}%
//                     </div>
//                     <Progress value={results.match_percent} className="h-3" />
//                     <p className="text-sm text-muted-foreground">
//                       Your resume matches the job description
//                     </p>
//                   </div>
//                 </CardContent>
//               </Card>

//               <Card className="shadow-card">
//                 <CardHeader>
//                   <CardTitle>Skills Analysis</CardTitle>
//                 </CardHeader>
//                 <CardContent className="space-y-4">
//                   <div>
//                     <h4 className="font-semibold mb-2 flex items-center gap-2">
//                       <CheckCircle2 className="h-4 w-4 text-score-very-high" />
//                       Matched Skills ({results.skills_matched.length})
//                     </h4>
//                     <div className="flex flex-wrap gap-2">
//                       {results.skills_matched.map((skill, i) => (
//                         <Badge key={i} variant="secondary">
//                           {skill.skill}
//                           {skill.occurrences > 1 && (
//                             <span className="ml-1 text-xs">×{skill.occurrences}</span>
//                           )}
//                         </Badge>
//                       ))}
//                     </div>
//                   </div>

//                   <div>
//                     <h4 className="font-semibold mb-2 flex items-center gap-2">
//                       <XCircle className="h-4 w-4 text-score-low" />
//                       Missing Skills ({results.skills_missing.length})
//                     </h4>
//                     <div className="space-y-2">
//                       {results.skills_missing.map((item, i) => (
//                         <div key={i} className="text-sm">
//                           <Badge variant="outline" className="mb-1">
//                             {item.skill}
//                           </Badge>
//                           <p className="text-muted-foreground text-xs">
//                             {item.suggestion}
//                           </p>
//                         </div>
//                       ))}
//                     </div>
//                   </div>
//                 </CardContent>
//               </Card>

//               <Card className="shadow-card">
//                 <CardHeader>
//                   <CardTitle>Cover Letter Summary</CardTitle>
//                 </CardHeader>
//                 <CardContent>
//                   <p className="text-sm leading-relaxed">{results.summary_for_cover_letter}</p>
//                 </CardContent>
//               </Card>

//               <Card className="shadow-card">
//                 <CardHeader>
//                   <CardTitle>Improvement Suggestions</CardTitle>
//                 </CardHeader>
//                 <CardContent>
//                   <ul className="space-y-2">
//                     {results.improvement_suggestions.map((suggestion, i) => (
//                       <li key={i} className="text-sm flex items-start gap-2">
//                         <span className="text-primary mt-1">•</span>
//                         <span>{suggestion}</span>
//                       </li>
//                     ))}
//                   </ul>
//                 </CardContent>
//               </Card>

//               {results.format_warnings.length > 0 && (
//                 <Card className="shadow-card border-score-low">
//                   <CardHeader>
//                     <CardTitle className="text-score-low">Format Warnings</CardTitle>
//                   </CardHeader>
//                   <CardContent>
//                     <ul className="space-y-2">
//                       {results.format_warnings.map((warning, i) => (
//                         <li key={i} className="text-sm flex items-start gap-2">
//                           <XCircle className="h-4 w-4 text-score-low mt-0.5" />
//                           <span>{warning}</span>
//                         </li>
//                       ))}
//                     </ul>
//                   </CardContent>
//                 </Card>
//               )}

//               {results.sentence_improvements && results.sentence_improvements.length > 0 && (
//                 <Card className="shadow-card">
//                   <CardHeader>
//                     <CardTitle className="flex items-center gap-2">
//                       <Lightbulb className="h-5 w-5 text-primary" />
//                       AI Sentence Improvements
//                     </CardTitle>
//                     <CardDescription>
//                       Specific suggestions to strengthen your resume sentences
//                     </CardDescription>
//                   </CardHeader>
//                   <CardContent className="space-y-4">
//                     {results.sentence_improvements.map((item, i) => (
//                       <div key={i} className="space-y-2 p-4 rounded-lg bg-muted/30">
//                         <div>
//                           <p className="text-xs font-semibold text-muted-foreground mb-1">Original:</p>
//                           <p className="text-sm">{item.original}</p>
//                         </div>
//                         <div>
//                           <p className="text-xs font-semibold text-primary mb-1">Improved:</p>
//                           <p className="text-sm font-medium">{item.improved}</p>
//                         </div>
//                         <div>
//                           <p className="text-xs text-muted-foreground italic">{item.reason}</p>
//                         </div>
//                       </div>
//                     ))}
//                   </CardContent>
//                 </Card>
//               )}
//             </div>
//           ) : (
//             <Card className="h-full flex items-center justify-center min-h-[400px]">
//               <CardContent className="text-center">
//                 <p className="text-muted-foreground">
//                   Upload your CV and job description to see analysis results.
//                 </p>
//               </CardContent>
//             </Card>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ATS;


import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Upload, Loader2, CheckCircle2, XCircle, Lightbulb } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

type ATSResults = {
  match_percent: number;
  skills_matched: { skill: string; source: string; occurrences: number }[];
  skills_missing: { skill: string; suggestion: string }[];
  summary_for_cover_letter: string;
  improvement_suggestions: string[];
  format_warnings: string[];
  sentence_improvements?: { original: string; improved: string; reason: string }[];
};

const ATS = () => {
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [jdFile, setJdFile] = useState<File | null>(null);
  const [cvText, setCvText] = useState("");
  const [jdText, setJdText] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState<ATSResults | null>(null);
  const { toast } = useToast();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: "cv" | "jd") => {
    if (e.target.files && e.target.files[0]) {
      if (type === "cv") setCvFile(e.target.files[0]);
      else setJdFile(e.target.files[0]);
    }
  };

  const handleAnalyze = async () => {
    let cvTextToAnalyze = cvText;
    let jdTextToAnalyze = jdText;

    if (cvFile) {
      const reader = new FileReader();
      cvTextToAnalyze = await new Promise((resolve, reject) => {
        reader.onload = (e) => resolve(e.target?.result as string);
        reader.onerror = reject;
        reader.readAsText(cvFile);
      });
    }

    if (jdFile) {
      const reader = new FileReader();
      jdTextToAnalyze = await new Promise((resolve, reject) => {
        reader.onload = (e) => resolve(e.target?.result as string);
        reader.onerror = reject;
        reader.readAsText(jdFile);
      });
    }

    if (!cvTextToAnalyze.trim() || !jdTextToAnalyze.trim()) {
      toast({
        title: "Input required",
        description: "Please provide both CV and Job Description.",
        variant: "destructive",
      });
      return;
    }

    setIsAnalyzing(true);

    try {
      const { data, error } = await supabase.functions.invoke("analyze-ats", {
        body: { cvText: cvTextToAnalyze, jdText: jdTextToAnalyze },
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
        description: `Your resume matches ${data.match_percent}% with the job description.`,
      });
    } catch (err) {
      console.error("Error analyzing:", err);
      toast({
        title: "Error",
        description: "Failed to analyze. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  // ✅ CLEAR ALL BUTTON FUNCTION
  const handleClearAll = () => {
    setCvFile(null);
    setJdFile(null);
    setCvText("");
    setJdText("");
    setResults(null);

    toast({
      title: "Cleared",
      description: "All text and uploaded files have been cleared.",
    });
  };

  const getMatchColor = (percent: number): string => {
    if (percent <= 40) return "text-score-very-low";
    if (percent <= 60) return "text-score-medium";
    if (percent <= 80) return "text-score-high";
    return "text-score-very-high";
  };

  return (
    <div className="container py-12 max-w-6xl animate-fade-in">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">ATS Resume Scanner</h1>
        <p className="text-muted-foreground">
          Optimize your resume for Applicant Tracking Systems and increase your chances of getting hired.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Upload Section */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Upload Files</CardTitle>
              <CardDescription>Upload your CV and the job description.</CardDescription>
            </CardHeader>

            <CardContent className="space-y-6">
              <Tabs defaultValue="file">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="file">File Upload</TabsTrigger>
                  <TabsTrigger value="text">Text Input</TabsTrigger>
                </TabsList>

                {/* FILE UPLOAD */}
                <TabsContent value="file" className="space-y-6">
                  <div className="space-y-2">
                    <Label>Your Resume/CV</Label>
                    <div className="flex items-center gap-2">
                      <Input
                        key={cvFile ? cvFile.name : "cv-empty"}   // important reset
                        type="file"
                        accept=".pdf,.doc,.docx,.txt,.rtf,.md"
                        onChange={(e) => handleFileChange(e, "cv")}
                      />
                      {/* <Button variant="outline" size="icon">
                      
                        <Upload className="h-4 w-4" />
                      </Button> */}
                    </div>
                    {cvFile && (
                      <p className="text-sm text-muted-foreground flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-score-very-high" />
                        {cvFile.name}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label>Job Description</Label>
                    <div className="flex items-center gap-2">
                      <Input
                        key={jdFile ? jdFile.name : "jd-empty"}  // important reset
                        type="file"
                        accept=".pdf,.doc,.docx,.txt,.rtf,.md"
                        onChange={(e) => handleFileChange(e, "jd")}
                      />
                      {/* <Button variant="outline" size="icon">
                        <Upload className="h-4 w-4" />
                      </Button> */}
                    </div>
                    {jdFile && (
                      <p className="text-sm text-muted-foreground flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-score-very-high" />
                        {jdFile.name}
                      </p>
                    )}
                  </div>
                </TabsContent>

                {/* TEXT INPUT */}
                <TabsContent value="text" className="space-y-6">
                  <div>
                    <Label>Your Resume/CV (Text)</Label>
                    <Textarea
                      className="min-h-[200px]"
                      placeholder="Paste your resume here..."
                      value={cvText}
                      onChange={(e) => setCvText(e.target.value)}
                    />
                  </div>

                  <div>
                    <Label>Job Description (Text)</Label>
                    <Textarea
                      className="min-h-[200px]"
                      placeholder="Paste job description here..."
                      value={jdText}
                      onChange={(e) => setJdText(e.target.value)}
                    />
                  </div>
                </TabsContent>
              </Tabs>

              {/* ANALYZE BUTTON */}
              <Button onClick={handleAnalyze} disabled={isAnalyzing} className="w-full shadow-glow" size="lg">
                {isAnalyzing ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Analyzing...
                  </>
                ) : (
                  "Analyze Compatibility"
                )}
              </Button>

              {/* CLEAR BUTTON */}
              <Button onClick={handleClearAll} variant="outline" className="w-full">
                Clear All
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* RESULTS SECTION */}
        <div>
          {!results ? (
            <Card className="h-full flex items-center justify-center min-h-[400px]">
              <CardContent className="text-center">
                <p className="text-muted-foreground">
                  Upload your CV and job description to see analysis results.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-6">
              {/* MATCH SCORE */}
              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle>Match Score</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className={`text-6xl font-bold ${getMatchColor(results.match_percent)}`}>
                      {results.match_percent}%
                    </div>
                    <Progress value={results.match_percent} className="h-3" />
                    <p className="text-sm text-muted-foreground">Your resume matches the job description</p>
                  </div>
                </CardContent>
              </Card>

              {/* SKILLS */}
              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle>Skills Analysis</CardTitle>
                </CardHeader>

                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-score-very-high" />
                      Matched Skills ({results.skills_matched.length})
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {results.skills_matched.map((skill, i) => (
                        <Badge key={i} variant="secondary">
                          {skill.skill}
                          {skill.occurrences > 1 && (
                            <span className="ml-1 text-xs">×{skill.occurrences}</span>
                          )}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <XCircle className="h-4 w-4 text-score-low" />
                      Missing Skills ({results.skills_missing.length})
                    </h4>
                    <div className="space-y-2">
                      {results.skills_missing.map((item, i) => (
                        <div key={i} className="text-sm">
                          <Badge variant="outline" className="mb-1">
                            {item.skill}
                          </Badge>
                          <p className="text-muted-foreground text-xs">{item.suggestion}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* SUMMARY */}
              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle>Cover Letter Summary</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm">{results.summary_for_cover_letter}</p>
                </CardContent>
              </Card>

              {/* IMPROVEMENT SUGGESTIONS */}
              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle>Improvement Suggestions</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {results.improvement_suggestions.map((s, i) => (
                      <li key={i} className="text-sm flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* FORMAT WARNINGS */}
              {results.format_warnings.length > 0 && (
                <Card className="shadow-card border-score-low">
                  <CardHeader>
                    <CardTitle className="text-score-low">Format Warnings</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {results.format_warnings.map((w, i) => (
                        <li key={i} className="text-sm flex items-start gap-2">
                          <XCircle className="h-4 w-4 text-score-low mt-0.5" />
                          <span>{w}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )}

              {/* SENTENCE IMPROVEMENTS */}
              {results.sentence_improvements && results.sentence_improvements.length > 0 && (
                <Card className="shadow-card">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Lightbulb className="h-5 w-5 text-primary" />
                      AI Sentence Improvements
                    </CardTitle>
                    <CardDescription>Specific suggestions to improve resume sentences</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {results.sentence_improvements.map((item, i) => (
                      <div key={i} className="space-y-2 p-4 rounded-lg bg-muted/30">
                        <div>
                          <p className="text-xs font-semibold text-muted-foreground mb-1">Original:</p>
                          <p className="text-sm">{item.original}</p>
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-primary mb-1">Improved:</p>
                          <p className="text-sm font-medium">{item.improved}</p>
                        </div>
                        <p className="text-xs text-muted-foreground italic">{item.reason}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ATS;


