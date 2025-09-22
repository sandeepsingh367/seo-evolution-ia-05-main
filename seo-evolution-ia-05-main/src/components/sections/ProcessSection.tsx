import { Check, LineChart, Search, Target, Users } from "lucide-react";
import { cn } from "@/lib/utils";

type ProcessCardProps = {
  title: string;
  description: string;
  icon: React.ReactNode;
  index: number;
};

const ProcessCard = ({ title, description, icon, index }: ProcessCardProps) => {
  return (
    <div className="bg-seo-card rounded-xl p-6 hover-scale transition-all duration-300">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-lg flex items-center justify-center bg-seo-blue/10 text-seo-bright">
          {icon}
        </div>
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="flex items-center justify-center w-6 h-6 rounded-full bg-seo-blue/20 text-xs font-medium text-seo-bright">
              {index}
            </div>
            <h3 className="text-xl font-bold text-white">{title}</h3>
          </div>
          <p className="text-gray-300 text-sm">{description}</p>
        </div>
      </div>
    </div>
  );
};

type AIFeatureCardProps = {
  title: string;
  description: string;
  icon: React.ReactNode;
  className?: string;
};

const AIFeatureCard = ({ title, description, icon, className }: AIFeatureCardProps) => {
  return (
    <div className={cn("bg-seo-card rounded-xl p-6 hover-scale transition-all duration-300", className)}>
      <div className="w-12 h-12 rounded-lg flex items-center justify-center bg-seo-blue/10 text-seo-bright mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
      <p className="text-gray-300 text-sm">{description}</p>
    </div>
  );
};

export function ProcessSection() {
  return (
    <section id="processes" className="py-20 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-seo-gradient opacity-80"></div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-seo-blue/10 border border-seo-blue/20 mb-4">
            <span className="text-xs font-medium text-seo-bright">AI-POWERED PROCESSES</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Our processes, powered by <span className="text-gradient">AI</span>
          </h2>
          
          <p className="text-gray-300">
            We use cutting-edge technology to optimize every aspect of your digital marketing strategy
          </p>
        </div>
        
        {/* AI Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-16">
          <AIFeatureCard
            title="AI-Powered Marketing Audits"
            description="Complete analysis of your digital presence to identify improvement opportunities and technical issues using advanced AI algorithms."
            icon={<Search size={24} />}
          />
          
          <AIFeatureCard
            title="On-Page and Off-Page Optimization"
            description="Comprehensive optimization of all factors that affect your ranking, both within and outside your website."
            icon={<Check size={24} />}
            className="md:translate-y-4"
          />
          
          <AIFeatureCard
            title="AI Content Optimization"
            description="Creation and optimization of content using AI tools to maximize relevance, readability and ranking potential."
            icon={<LineChart size={24} />}
          />
        </div>
        
        {/* Work Process Steps */}
        <div className="my-20">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Our Work Process
            </h2>
            
            <p className="text-gray-300">
              A systematic approach to take your digital marketing strategy to the next level
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            <ProcessCard
              index={1}
              title="Intelligent Diagnosis"
              description="We analyze your current situation, competition and opportunities in depth using AI algorithms to establish an accurate baseline."
              icon={<Search size={24} />}
            />
            
            <ProcessCard
              index={2}
              title="Personalized Strategy"
              description="We design a customized marketing strategy based on collected data, aligned with your business objectives and optimized by AI."
              icon={<Target size={24} />}
            />
            
            <ProcessCard
              index={3}
              title="Optimization and Execution"
              description="We implement the technical, content and authority improvements necessary to boost your organic positioning."
              icon={<Check size={24} />}
            />
            
            <ProcessCard
              index={4}
              title="Monitoring and Evolution"
              description="We constantly monitor results, adjusting the strategy in real time to maximize marketing performance."
              icon={<LineChart size={24} />}
            />
          </div>
        </div>
        
        {/* Brand Promise */}
        <div className="bg-seo-card rounded-xl p-8 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-seo-blue/10 border border-seo-blue/20 mb-4">
                <span className="text-xs font-medium text-seo-bright">WHY CHOOSE US?</span>
              </div>
              
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                Automated and effective marketing with <span className="text-gradient">artificial intelligence</span>
              </h2>
              
              <p className="text-gray-300 mb-6">
                Artificial Intelligence has completely transformed digital marketing. Today, SEO is not just keywords: it's deep data analysis, content personalization and decisions based on real user behavior.
              </p>
              
              <ul className="space-y-3">
                {[
                  "We analyze data in real time",
                  "We optimize content intelligently",
                  "We improve user experience",
                  "We increase organic traffic without manual effort"
                ].map((item, i) => (
                  <li key={i} className="flex items-start">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-seo-bright mr-2 mt-1 flex-shrink-0">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                      <polyline points="22 4 12 14.01 9 11.01"></polyline>
                    </svg>
                    <span className="text-gray-400">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="flex justify-center">
              <img 
                src="https://cmrznpsgpgduvmxsmfwa.supabase.co/storage/v1/object/public/imagenes-evoluciona//robot-evoluciona-seo.webp" 
                alt="AI Robot with marketing analytics dashboard"
                className="rounded-xl max-w-full shadow-lg border border-seo-blue/20" 
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
