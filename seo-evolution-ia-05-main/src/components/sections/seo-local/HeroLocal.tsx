
import React from "react";
import { Button } from "@/components/ui/button";
import { BrainCircuit } from "lucide-react";

export function HeroLocal() {
  return (
    <section className="py-16 md:py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-hero-gradient opacity-80"></div>
      <div className="absolute top-0 left-0 w-full h-full opacity-20 bg-[radial-gradient(circle_at_30%_40%,rgba(2,132,199,0.4)_1px,transparent_1px)] bg-[length:20px_20px]"></div>
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-seo-blue/10 border border-seo-blue/20 mb-4">
            <span className="text-xs font-medium text-seo-bright">LOCAL SEO WITH TECH STRATEGY</span>
          </div>
          
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
            Local SEO with <span className="text-gradient">advanced technology</span> for businesses that want to grow
          </h1>
          
          <p className="text-gray-300 text-lg mb-8">
            Boost your business's visibility in your local area with advanced technology-driven SEO strategies. We optimize your website and online presence to target local search results, ensuring that customers nearby find you first.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button asChild size="lg" className="bg-gradient-to-r from-seo-blue to-seo-cyan hover:opacity-90 transition-opacity">
              <a href="/agenda-consultoria">Free Consultation</a>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-seo-blue/20 hover:bg-seo-blue/10">
              <a href="#servicios">View Services</a>
            </Button>
          </div>

          <div className="mt-12 p-6 rounded-xl bg-seo-card border border-seo-blue/10 animate-fade-in">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-seo-blue/20 flex items-center justify-center flex-shrink-0">
                <BrainCircuit className="w-6 h-6 text-seo-bright" />
              </div>
              <div>
                <h2 className="text-xl md:text-2xl font-bold mb-3">What is Local SEO with Tech and why do you need it?</h2>
                <p className="text-gray-300">
                  Local SEO with advanced technology is a fundamental strategy to improve your business's online visibility. The integration of technology in local positioning allows personalizing the search experience and anticipating user needs. Voice search optimization also plays a crucial role in current local SEO.
                </p>
                <p className="text-gray-300 mt-3">
                  Our intelligent methodology combines human experience and algorithmic precision to achieve real and measurable local results.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
