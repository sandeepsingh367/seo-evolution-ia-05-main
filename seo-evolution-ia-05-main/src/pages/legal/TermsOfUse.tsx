
import { LegalPage } from "@/components/layout/LegalPage";
import { Helmet } from "react-helmet";
import { FileText } from "lucide-react";

export default function TermsOfUse() {
  return (
    <>
      <Helmet>
        <title>Cookies & Terms of Use | Reachmediagroup</title>
        <meta 
          name="description" 
          content="We use cookies to enhance your experience on our website. Cookies help us understand user behavior, provide personalized content, and ensure smooth functionality. By continuing to browse, you consent to the use of cookies and agree to our terms of use."
        />
        <meta name="author" content="Reachmediagroup" />
        <meta name="language" content="en" />
        <link rel="canonical" href="https://reachmediagroup.net/legal/cookies-terms-of-use" />
      </Helmet>

      <LegalPage title={
        <div className="flex items-center justify-center gap-2">
          <FileText className="text-seo-bright" size={24} />
          <span>CONDICIONES GENERALES DE USO</span>
        </div>
      }>
        <div className="space-y-6">
          <p>
            We use cookies to enhance your experience on our website. Cookies help us understand user behavior, provide personalized content, and ensure smooth functionality. By continuing to browse, you consent to the use of cookies and agree to our terms of use.
          </p>
        </div>
      </LegalPage>
    </>
  );
}
