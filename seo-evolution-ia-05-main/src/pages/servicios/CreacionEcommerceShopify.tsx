import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Helmet } from "react-helmet";
import { HeroShopifySection } from "@/components/sections/ecommerce-shopify/HeroShopifySection";
import { WhyShopifySection } from "@/components/sections/ecommerce-shopify/WhyShopifySection";
import { DevelopmentSection } from "@/components/sections/ecommerce-shopify/DevelopmentSection";
import { FeaturesSection } from "@/components/sections/ecommerce-shopify/FeaturesSection";
import { OptimizationSection } from "@/components/sections/ecommerce-shopify/OptimizationSection";
import { StoreTypesSection } from "@/components/sections/ecommerce-shopify/StoreTypesSection";
import { ServiceDetailsSection } from "@/components/sections/ecommerce-shopify/ServiceDetailsSection";
import { SuccessStoriesSection } from "@/components/sections/ecommerce-shopify/SuccessStoriesSection";
import { ContactSection } from "@/components/sections/ContactSection";

const CreacionEcommerceShopify = () => {
  return (
    <>
      <Helmet>
        <title>Shopify eCommerce Management | Reachmediagroup</title>
        <meta 
          name="description" 
          content="Maximize the potential of your Shopify store with tailored management solutions that improve product listings, enhance site structure, and streamline marketing efforts."
        />
        <meta 
          name="keywords" 
          content="Shopify, create online store, ecommerce, web development, virtual store, electronic commerce"
        />
        <meta name="author" content="Reachmediagroup" />
        <meta name="language" content="en" />
        <link rel="canonical" href="https://reachmediagroup.net/services/shopify-ecommerce-creation" />
      </Helmet>

      <div className="min-h-screen flex flex-col bg-seo-dark text-white">
        <Navbar />
        <main className="flex-grow pt-24">
          <div className="container mx-auto p-4">
            <h1 className="text-4xl font-bold mb-4">Shopify eCommerce Management</h1>
            <p className="text-lg mb-6">
              Maximize the potential of your Shopify store with tailored management solutions that improve product listings, enhance site structure, and streamline marketing efforts. We ensure that your Shopify site is optimized for SEO, user experience, and customer engagement.
            </p>
            <h2 className="text-2xl font-semibold mb-3">Services Include:</h2>
            <ul className="list-disc list-inside text-lg">
              <li>Store design and optimization</li>
              <li>SEO-friendly product descriptions</li>
              <li>Integration with marketing tools</li>
              <li>Analytics tracking</li>
            </ul>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default CreacionEcommerceShopify;
