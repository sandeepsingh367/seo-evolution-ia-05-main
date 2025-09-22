
import { CounterCard } from "@/components/ui/counter-card";

export function ResultsSection() {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-seo-gradient opacity-80"></div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-seo-blue/10 border border-seo-blue/20 mb-4">
              <span className="text-xs font-medium text-seo-bright">PROVEN RESULTS</span>
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Data that demonstrates <span className="text-gradient">our effectiveness</span>
            </h2>
            
            <p className="text-gray-300 mb-8">
              Our data-driven and AI-powered approach allows us to achieve superior and measurable results. The metrics speak for themselves:
            </p>
            
            <div className="grid grid-cols-2 gap-4">
              <CounterCard 
                value={1400} 
                label="Keywords analyzed with AI" 
                prefix="+" 
              />
              
              <CounterCard 
                value={100} 
                label="Clients with improved visibility" 
                suffix="%" 
              />
              
              <CounterCard 
                value={18000} 
                label="Products optimized with SEO" 
                prefix="+" 
              />
              
              <CounterCard 
                value={99} 
                label="Client satisfaction" 
                suffix="%" 
              />
            </div>
          </div>
          
          <div className="flex justify-center">
            <img 
              src="https://cmrznpsgpgduvmxsmfwa.supabase.co/storage/v1/object/public/imagenes-evoluciona//evoluciona-seo-robot.webp" 
              alt="Robot with SEO analysis dashboard" 
              className="rounded-xl max-w-full shadow-2xl border border-seo-blue/20 hover-scale hover-glow transition-all duration-500" 
            />
          </div>
        </div>
      </div>
    </section>
  );
}
