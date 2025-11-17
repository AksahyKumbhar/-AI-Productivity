import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const Copyright = () => {
  return (
    <div className="container py-12 max-w-4xl animate-fade-in">
      <h1 className="text-4xl font-bold mb-8">Copyright & Terms</h1>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Intellectual Property Rights</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground">
            <p>
              All content, features, and functionality of AI Productivity Tools, including but not limited to text, graphics, logos, button icons, images, audio clips, digital downloads, data compilations, and software, are the exclusive property of AI Productivity Tools and are protected by international copyright, trademark, patent, trade secret, and other intellectual property laws.
            </p>
            <p>
              The AI-generated suggestions and analysis provided by our tools are created using advanced language models. While we provide these outputs as a service, users retain ownership of their original content and uploaded files.
            </p>
            <p>
              You may not reproduce, distribute, modify, create derivative works of, publicly display, publicly perform, republish, download, store, or transmit any of the material on our website without prior written consent, except as necessary for your own personal, non-commercial use.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>User Content Rights</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground">
            <p>
              When you submit content to our AI Productivity Tools for analysis, you grant us a limited, temporary license to process that content solely for the purpose of providing you with our services. This license terminates once the analysis is complete and the content is removed from our temporary processing systems.
            </p>
            <p>
              You represent and warrant that you own or have the necessary rights to any content you submit through our services, and that such content does not violate any third-party rights or applicable laws.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Limitation of Liability</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground">
            <p>
              Our AI-powered tools provide suggestions and analysis to assist you in improving your content. However, we make no guarantees regarding the accuracy, completeness, or effectiveness of these suggestions. Users should apply their own judgment when implementing any recommendations.
            </p>
            <p>
              AI Productivity Tools and its creators shall not be liable for any direct, indirect, incidental, consequential, or punitive damages arising from your use of our services or inability to use our services. This includes but is not limited to job application outcomes, content quality, or any business decisions made based on our analysis.
            </p>
            <p>
              By using our services, you agree to these terms and acknowledge that AI-generated content should be reviewed and edited before final use in professional or personal applications.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Copyright;
