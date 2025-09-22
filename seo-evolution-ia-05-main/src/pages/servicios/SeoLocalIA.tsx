import { Helmet } from "react-helmet";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroLocal } from "@/components/sections/seo-local/HeroLocal";
import { ServiceCards } from "@/components/sections/seo-local/ServiceCards";
import { BenefitsSection } from "@/components/sections/seo-local/BenefitsSection";
import { CaseStudiesSection } from "@/components/sections/seo-local/CaseStudiesSection";
import { ComparisonSection } from "@/components/sections/seo-local/ComparisonSection";
import { MethodologySection } from "@/components/sections/seo-local/MethodologySection";
import { LocalFAQ } from "@/components/sections/seo-local/LocalFAQ";
import { CtaButton } from "@/components/sections/seo-local/CtaButton";

const SeoLocalIA = () => {
  return (
    <>
      <Helmet>
        <title>Local SEO with Tech | Reachmediagroup</title>
        <meta 
          name="description" 
          content="Boost your business’s visibility in your local area with advanced technology-driven SEO strategies. We optimize your website and online presence to target local search results, ensuring that customers nearby find you first. From Google My Business optimization to local citations, our solutions are tailored to enhance your reach and drive foot traffic to your store or services."
        />
        <meta 
          name="keywords" 
          content="local SEO, local positioning, Google My Business, SEO with AI, local visibility, local marketing"
        />
        <meta name="author" content="Reachmediagroup" />
        <meta name="language" content="en" />
        <link rel="canonical" href="https://reachmediagroup.net/services/local-seo-ai" />
      </Helmet>

      <div className="min-h-screen flex flex-col bg-seo-dark text-white">
        <Navbar />
        <main className="flex-grow pt-24">
          <div className="container mx-auto p-4">
            <h1 className="text-4xl font-bold mb-4">Local SEO with Tech</h1>
            <p className="text-lg mb-6">
              Boost your business’s visibility in your local area with advanced technology-driven SEO strategies. We optimize your website and online presence to target local search results, ensuring that customers nearby find you first. From Google My Business optimization to local citations, our solutions are tailored to enhance your reach and drive foot traffic to your store or services.
            </p>
            <h2 className="text-2xl font-semibold mb-3">Services Include:</h2>
            <ul className="list-disc list-inside text-lg">
              <li>Google My Business optimization</li>
              <li>Local citation management</li>
              <li>Review generation and reputation building</li>
              <li>Geo-targeted keyword optimization</li>
            </ul>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default SeoLocalIA;

