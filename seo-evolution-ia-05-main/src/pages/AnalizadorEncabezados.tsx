import React from 'react';
import { Helmet } from "react-helmet";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const AnalizadorEncabezados = () => {
  return (
    <>
      <Helmet>
        <title>Headline Analyzer | Reachmediagroup</title>
        <meta 
          name="description" 
          content="Create headlines that captivate and convert. Our tool analyzes your headlines for readability, SEO performance, emotional impact, and keyword optimization, helping you craft headlines that drive clicks and engagement."
        />
        <meta 
          name="keywords" 
          content="headline analyzer, SEO headlines, content optimization, emotional impact, keyword optimization"
        />
        <meta name="author" content="Reachmediagroup" />
        <meta name="language" content="en" />
        <link rel="canonical" href="https://reachmediagroup.net/tools/headline-analyzer" />
      </Helmet>

      <div className="min-h-screen flex flex-col bg-seo-dark text-white">
        <Navbar />
        <main className="flex-grow pt-24">
          <div className="container mx-auto p-4">
            <h1 className="text-4xl font-bold mb-4">Headline Analyzer</h1>
            <p className="text-lg mb-6">
              Create headlines that captivate and convert. Our tool analyzes your headlines for readability, SEO performance, emotional impact, and keyword optimization, helping you craft headlines that drive clicks and engagement.
            </p>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default AnalizadorEncabezados;

