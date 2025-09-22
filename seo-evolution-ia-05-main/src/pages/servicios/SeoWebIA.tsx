import React from 'react';
import { Helmet } from "react-helmet";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const SeoWebIA = () => {
  return (
    <>
      <Helmet>
        <title>Web SEO with AI | Reachmediagroup</title>
        <meta 
          name="description" 
          content="Enhance your website’s performance and rankings with artificial intelligence tools that analyze user behavior, search trends, and competitor strategies. Our AI-powered SEO techniques deliver smarter insights and actionable recommendations to increase traffic, engagement, and conversions."
        />
        <meta 
          name="keywords" 
          content="web SEO, AI SEO, on-page SEO, technical SEO, AI-driven keyword research, user experience improvement"
        />
        <meta name="author" content="Reachmediagroup" />
        <meta name="language" content="en" />
        <link rel="canonical" href="https://reachmediagroup.net/services/web-seo-ai" />
      </Helmet>

      <div className="min-h-screen flex flex-col bg-seo-dark text-white">
        <Navbar />
        <main className="flex-grow pt-24">
          <div className="container mx-auto p-4">
            <h1 className="text-4xl font-bold mb-4">Web SEO with AI</h1>
            <p className="text-lg mb-6">
              Enhance your website’s performance and rankings with artificial intelligence tools that analyze user behavior, search trends, and competitor strategies. Our AI-powered SEO techniques deliver smarter insights and actionable recommendations to increase traffic, engagement, and conversions.
            </p>
            <h2 className="text-2xl font-semibold mb-3">Services Include:</h2>
            <ul className="list-disc list-inside text-lg">
              <li>On-page SEO optimization</li>
              <li>Technical SEO audits</li>
              <li>AI-driven keyword research</li>
              <li>User experience improvement</li>
            </ul>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default SeoWebIA;

