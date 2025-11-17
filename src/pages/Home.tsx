import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Target, Sparkles, ArrowRight } from "lucide-react";

const Home = () => {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 md:py-32">
        <div className="absolute inset-0 gradient-hero opacity-10"></div>
        <div className="container relative">
          <div className="mx-auto max-w-3xl text-center animate-slide-up">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
              AI-Powered Productivity Tools
            </h1>

            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Enhance your writing, optimize your resume, and boost your productivity with our suite of AI-powered tools.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild className="shadow-glow">
                <Link to="/readability">
                  Try Readability Tool <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/ats">ATS Resume Scanner</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/50">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Powerful Features</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Everything you need to create better content and land your dream job.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="shadow-card hover:shadow-glow transition-all duration-300">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg gradient-primary flex items-center justify-center mb-4">
                  <FileText className="h-6 w-6 text-primary-foreground" />
                </div>
                <CardTitle>Readability Analyzer</CardTitle>
                <CardDescription>
                  Transform your text with AI-powered suggestions in multiple tones.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>✓ 5 unique rewriting styles</li>
                  <li>✓ Readability scoring (0-100)</li>
                  <li>✓ AI content detection</li>
                  <li>✓ Regenerate suggestions</li>
                  <li>✓ File upload support</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="shadow-card hover:shadow-glow transition-all duration-300">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg gradient-accent flex items-center justify-center mb-4">
                  <Target className="h-6 w-6 text-accent-foreground" />
                </div>
                <CardTitle>ATS Resume Scanner</CardTitle>
                <CardDescription>
                  Optimize your resume for Applicant Tracking Systems.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>✓ Match percentage scoring</li>
                  <li>✓ Skills gap analysis</li>
                  <li>✓ AI improvement suggestions</li>
                  <li>✓ Cover letter summaries</li>
                  <li>✓ Multiple file formats</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="shadow-card hover:shadow-glow transition-all duration-300">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg gradient-primary flex items-center justify-center mb-4">
                  <Sparkles className="h-6 w-6 text-primary-foreground" />
                </div>
                <CardTitle>Smart Analysis</CardTitle>
                <CardDescription>
                  Get actionable insights powered by advanced AI.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>✓ Real-time feedback</li>
                  <li>✓ Color-coded scoring</li>
                  <li>✓ Detailed explanations</li>
                  <li>✓ Export results</li>
                  <li>✓ Dark mode support</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to boost your productivity?
            </h2>
            <p className="text-muted-foreground mb-8">
              Start using our AI-powered tools today and see the difference.
            </p>
            <Button size="lg" asChild className="shadow-glow">
              <Link to="/readability">Get Started Free</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
