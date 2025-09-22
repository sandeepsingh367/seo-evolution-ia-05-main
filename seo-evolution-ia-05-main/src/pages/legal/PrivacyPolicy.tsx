
import { LegalPage } from "@/components/layout/LegalPage";
import { Helmet } from "react-helmet";
import { Shield } from "lucide-react";

export default function PrivacyPolicy() {
  return (
    <>
      <Helmet>
        <title>Privacy Policy | Reachmediagroup</title>
        <meta 
          name="description" 
          content="Privacy policy of Reachmediagroup"
        />
      </Helmet>

      <LegalPage title={
        <div className="flex items-center justify-center gap-2">
          <Shield className="text-seo-bright" size={24} />
          <span>PRIVACY POLICY</span>
        </div>
      }>
        <div className="space-y-6">
          <p>
            We value your privacy and are committed to protecting your personal information. This policy outlines how we collect, use, and safeguard your data when you interact with Reach Media Group. We only gather information necessary to improve your experience and never share it with third parties without your consent.
          </p>
        </div>
      </LegalPage>
    </>
  );
}
