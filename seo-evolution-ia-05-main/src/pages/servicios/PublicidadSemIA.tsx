import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ContactSection } from "@/components/sections/ContactSection";
import { Helmet } from "react-helmet";
import { 
  HeroSemSection,
  WhyAiSection,
  BenefitsSection,
  ServicesSection,
  SuccessCasesSection,
  MethodologySection,
  TechnologiesSection,
  FaqSection
} from "@/components/sections/publicidad-sem";
import { CtaSection } from "@/components/servicios/gestion-resenas";

const PublicidadSemIA = () => {
  return (
    <>
      <Helmet>
        <title>AI-Powered SEM Advertising | Reachmediagroup</title>
        <meta 
          name="description" 
          content="Optimize your paid advertising campaigns with AI-driven tools that enhance targeting, budget allocation, and ad copy effectiveness. We leverage data science to ensure your ads perform better, drive more traffic, and maximize ROI."
        />
        <meta 
          name="keywords" 
          content="AI SEM, Google Ads, PPC, AI advertising, automated bidding, audience segmentation"
        />
        <meta name="author" content="Reachmediagroup" />
        <meta name="language" content="en" />
        <link rel="canonical" href="https://reachmediagroup.net/services/ai-powered-sem-advertising" />
      </Helmet>

      <div className="min-h-screen flex flex-col bg-seo-dark text-white">
        <Navbar />
        <main className="flex-grow pt-24">
          <div className="container mx-auto p-4">
            <h1 className="text-4xl font-bold mb-4">AI-Powered SEM Advertising</h1>
            <p className="text-lg mb-6">
              Optimize your paid advertising campaigns with AI-driven tools that enhance targeting, budget allocation, and ad copy effectiveness. We leverage data science to ensure your ads perform better, drive more traffic, and maximize ROI.
            </p>
            <h2 className="text-2xl font-semibold mb-3">Services Include:</h2>
            <ul className="list-disc list-inside text-lg">
              <li>Automated bidding strategies</li>
              <li>Audience segmentation</li>
              <li>Keyword performance tracking</li>
              <li>Conversion optimization</li>
            </ul>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default PublicidadSemIA;

