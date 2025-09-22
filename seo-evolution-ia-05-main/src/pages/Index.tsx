import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { ResultsSection } from "@/components/sections/ResultsSection";
import { LinkBuildingSection } from "@/components/sections/LinkBuildingSection";
import { BlogSection } from "@/components/sections/BlogSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Helmet } from "react-helmet";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Reachmediagroup | Digital Marketing Agency with Artificial Intelligence</title>
        <meta 
          name="description" 
          content="We optimize your digital presence with AI-powered marketing strategies. Professional SEO and digital marketing services worldwide."
        />
        <meta 
          name="keywords" 
          content="digital marketing agency, SEO agency, AI marketing, web positioning, digital marketing, SEO consulting"
        />
        <meta name="author" content="Reachmediagroup" />
        <meta name="language" content="en" />
        <link rel="canonical" href="https://reachmediagroup.net" />
      </Helmet>

      <div className="min-h-screen flex flex-col bg-seo-dark text-white">
        <Navbar />
        <main className="flex-grow">
          <HeroSection />
          <ServicesSection />
          <ProcessSection />
          <TestimonialsSection />
          <ResultsSection />
          <LinkBuildingSection />
          <BlogSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
