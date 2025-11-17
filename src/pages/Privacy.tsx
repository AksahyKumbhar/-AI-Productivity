import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const Privacy = () => {
  return (
    <div className="container py-12 max-w-4xl animate-fade-in">
      <h1 className="text-4xl font-bold mb-8">Privacy Policy</h1>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Information Collection and Use</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground">
            <p>
              We collect information that you provide directly to us when using our AI Productivity Tools. This includes text content for readability analysis, resume files for ATS scanning, and any information you submit through our contact forms.
            </p>
            <p>
              Your uploaded files and text are processed temporarily to provide our AI-powered services and are not permanently stored on our servers. We implement industry-standard security measures to protect your data during processing.
            </p>
            <p>
              We do not sell, trade, or rent your personal information to third parties. Any data collected is used solely to improve our services and provide you with the requested analysis and suggestions.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Data Security</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground">
            <p>
              We take the security of your data seriously. All file uploads and text submissions are transmitted using secure SSL encryption. Our servers implement multiple layers of security to prevent unauthorized access.
            </p>
            <p>
              While we strive to use commercially acceptable means to protect your personal information, no method of transmission over the Internet or electronic storage is 100% secure. We cannot guarantee absolute security but are committed to protecting your data to the best of our ability.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Your Rights</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground">
            <p>
              You have the right to access, update, or delete the information we have about you. Since we process your content temporarily and don't permanently store analysis data, most information is automatically removed after processing.
            </p>
            <p>
              If you have any questions or concerns about our privacy practices, please contact us using the information provided on our Contact page. We are committed to addressing your privacy concerns promptly and transparently.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Privacy;
