import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { LinkBuildingHeroSection } from "@/components/sections/link-building/LinkBuildingHeroSection";
import { LinkBuildingExplanationSection } from "@/components/sections/link-building/LinkBuildingExplanationSection";
import { LinkBuildingApproachSection } from "@/components/sections/link-building/LinkBuildingApproachSection";
import { LinkBuildingBenefitsSection } from "@/components/sections/link-building/LinkBuildingBenefitsSection";
import { LinkBuildingServicesSection } from "@/components/sections/link-building/LinkBuildingServicesSection";
import { LinkBuildingTargetSection } from "@/components/sections/link-building/LinkBuildingTargetSection";
import { LinkBuildingSuccessSection } from "@/components/sections/link-building/LinkBuildingSuccessSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Helmet } from "react-helmet";

const LinkBuildingInteligente = () => {
  return (
    <>
      <Helmet>
        <title>Intelligent Link Building | Reachmediagroup</title>
        <meta 
          name="description" 
          content="Build high-quality backlinks that strengthen your domain authority and improve search rankings. Our approach combines manual outreach with AI tools to identify relevant opportunities, craft compelling content, and secure authoritative links that boost your site’s credibility."
        />
        <meta 
          name="keywords" 
          content="intelligent link building, quality backlinks, domain authority, SEO off-page, content-driven outreach"
        />
        <meta name="author" content="Reachmediagroup" />
        <meta name="language" content="en" />
        <link rel="canonical" href="https://reachmediagroup.net/services/intelligent-link-building" />
      </Helmet>

      <div className="min-h-screen flex flex-col bg-seo-dark text-white">
        <Navbar />
        <main className="flex-grow pt-24">
          <div className="container mx-auto p-4">
            <h1 className="text-4xl font-bold mb-4">Intelligent Link Building</h1>
            <p className="text-lg mb-6">
              Build high-quality backlinks that strengthen your domain authority and improve search rankings. Our approach combines manual outreach with AI tools to identify relevant opportunities, craft compelling content, and secure authoritative links that boost your site’s credibility.
            </p>
            <h2 className="text-2xl font-semibold mb-3">Services Include:</h2>
            <ul className="list-disc list-inside text-lg">
              <li>Competitor backlink analysis</li>
              <li>Content-driven link outreach</li>
              <li>Niche-specific link building</li>
              <li>Monitoring and reporting</li>
            </ul>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default LinkBuildingInteligente;


