
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { HeroSection } from "@/components/sections/seo-ecommerce/HeroSection";
import { ChallengesSection } from "@/components/sections/seo-ecommerce/ChallengesSection";
import { ServicesSection } from "@/components/sections/seo-ecommerce/ServicesSection";
import { RoiSection } from "@/components/sections/seo-ecommerce/RoiSection";
import { CaseStudiesSection } from "@/components/sections/seo-ecommerce/CaseStudiesSection";
import { ComparisonSection } from "@/components/sections/seo-ecommerce/ComparisonSection";
import { FaqSection } from "@/components/sections/seo-ecommerce/FaqSection";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";

const SeoEcommerceIA = () => {
  return (
    <>
      <Helmet>
        <title>eCommerce SEO with AI | Reachmediagroup</title>
        <meta 
          name="description" 
          content="Transform your online store’s presence with AI-powered SEO strategies designed to attract targeted customers and boost sales. We use machine learning algorithms to understand buying patterns, optimize product pages, and ensure your eCommerce platform stands out in search results."
        />
        <meta 
          name="keywords" 
          content="eCommerce SEO, AI for online stores, product page optimization, schema markup, conversion rate optimization"
        />
        <meta name="author" content="Reachmediagroup" />
        <meta name="language" content="en" />
        <link rel="canonical" href="https://reachmediagroup.net/services/ecommerce-seo-ai" />
      </Helmet>

      <div className="min-h-screen flex flex-col bg-seo-dark text-white">
        <Navbar />
        <main className="flex-grow pt-24">
          <div className="container mx-auto p-4">
            <h1 className="text-4xl font-bold mb-4">eCommerce SEO with AI</h1>
            <p className="text-lg mb-6">
              Transform your online store’s presence with AI-powered SEO strategies designed to attract targeted customers and boost sales. We use machine learning algorithms to understand buying patterns, optimize product pages, and ensure your eCommerce platform stands out in search results.
            </p>
            <h2 className="text-2xl font-semibold mb-3">Services Include:</h2>
            <ul className="list-disc list-inside text-lg">
              <li>Product page optimization</li>
              <li>Schema markup for products</li>
              <li>AI-assisted content recommendations</li>
              <li>Conversion rate optimization</li>
            </ul>
          </div>
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </>
  );
};

export default SeoEcommerceIA;
