
import { LegalPage } from "@/components/layout/LegalPage";
import { Helmet } from "react-helmet";

export default function TermsOfService() {
  return (
    <>
      <Helmet>
        <title>Terms and Conditions | Reachmediagroup</title>
        <meta 
          name="description" 
          content="Terms of service and legal notice of Reachmediagroup"
        />
      </Helmet>

      <LegalPage title="TERMS AND CONDITIONS">
        <div className="space-y-6">
          <p>
            These terms govern your use of our services and website. By accessing or using reachmediagroup.net, you agree to comply with our policies, respect intellectual property rights, and provide accurate information. We reserve the right to modify services and policies as needed.
          </p>
        </div>
      </LegalPage>
    </>
  );
}
