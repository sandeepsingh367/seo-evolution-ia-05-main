
import { LegalPage } from "@/components/layout/LegalPage";
import { Helmet } from "react-helmet";

export default function CookiesPolicy() {
  return (
    <>
      <Helmet>
        <title>Cookies & Terms of Use | Reachmediagroup</title>
        <meta 
          name="description" 
          content="Cookies policy and terms of use of Reachmediagroup"
        />
      </Helmet>

      <LegalPage title="🍪 COOKIES & TERMS OF USE">
        <div className="space-y-6">
          <p>
            We use cookies to enhance your experience on our website. Cookies help us understand user behavior, provide personalized content, and ensure smooth functionality. By continuing to browse, you consent to the use of cookies and agree to our terms of use.
          </p>
          
          <p>
            We use both our own and third-party cookies for analytical purposes and to improve your user experience. Cookies are managed through compliant platforms that allow users to accept or reject their use in accordance with data protection regulations.
          </p>
          
          <p>
            You can modify your consent at any time through the cookie settings panel.
          </p>
        </div>
      </LegalPage>
    </>
  );
}
