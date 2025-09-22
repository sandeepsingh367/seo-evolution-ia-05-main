
import { useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { cn } from "@/lib/utils";

type Testimonial = {
  name: string;
  company: string;
  text: string;
  rating: number;
  logo?: string;
  date: string;
};

const testimonials: Testimonial[] = [
  {
    name: "TechStart Solutions",
    company: "Technology Company",
    text: "Thanks to Reachmediagroup we have dramatically improved our online visibility. Their AI-based approach has allowed us to surpass competitors who have been in the market for years. The increase in qualified traffic has been spectacular.",
    rating: 5,
    date: "March 2024"
  },
  {
    name: "Sarah Johnson",
    company: "Digital Entrepreneur",
    text: "I had been struggling with my website's positioning for years until I found Reachmediagroup. Their AI-combined methodology is simply revolutionary. In less than 3 months my organic visits have increased by 215%.",
    rating: 5,
    date: "January 2024"
  },
  {
    name: "David Wilson",
    company: "Marketing Manager",
    text: "What I value most about Reachmediagroup is their approach based on real data and their ability to adapt strategies. The AI they use allows optimizing resources and maximizing results. Totally recommended.",
    rating: 5,
    date: "February 2024"
  },
  {
    name: "Michael Chen",
    company: "E-commerce Manager",
    text: "My online store has experienced exponential growth since we started working with Reachmediagroup. The combination of traditional SEO with AI-powered analysis has been a game changer for our business.",
    rating: 5,
    date: "April 2024"
  },
];

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section id="testimonials" className="py-20 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-seo-gradient opacity-80"></div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-seo-blue/10 border border-seo-blue/20 mb-4">
            <span className="text-xs font-medium text-seo-bright">CLIENT TESTIMONIALS</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Results that speak for <span className="text-gradient">themselves</span>
          </h2>
          
          <p className="text-gray-300">
            Discover what our clients say about our AI-powered marketing methodology
          </p>
        </div>
        
        {/* Testimonials Slider */}
        <div className="relative">
          <div className="overflow-hidden">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            >
              {testimonials.map((testimonial, index) => (
                <div 
                  key={index} 
                  className="w-full flex-shrink-0 px-4 md:px-6"
                >
                  <div className="bg-seo-card rounded-xl p-8 h-full border border-seo-blue/10">
                    <div className="flex justify-between items-start mb-6">
                      <div>
                        <h3 className="text-xl font-bold text-white">{testimonial.name}</h3>
                        <p className="text-gray-400 text-sm">{testimonial.company}</p>
                      </div>
                      {testimonial.logo && (
                        <img src={testimonial.logo} alt={`${testimonial.company} logo`} className="h-10 w-auto" />
                      )}
                    </div>
                    
                    <div className="flex mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={18}
                          className={i < testimonial.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-600"}
                        />
                      ))}
                    </div>
                    
                    <blockquote className="mb-6">
                      <p className="text-gray-300 italic">&ldquo;{testimonial.text}&rdquo;</p>
                    </blockquote>
                    
                    <p className="text-right text-gray-400 text-sm">{testimonial.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Navigation Buttons */}
          <button
            onClick={handlePrev}
            className="absolute top-1/2 left-0 -translate-y-1/2 w-10 h-10 rounded-full bg-seo-card border border-seo-blue/20 flex items-center justify-center text-white hover:bg-seo-blue/20 transition-colors z-10"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={20} />
          </button>
          
          <button
            onClick={handleNext}
            className="absolute top-1/2 right-0 -translate-y-1/2 w-10 h-10 rounded-full bg-seo-card border border-seo-blue/20 flex items-center justify-center text-white hover:bg-seo-blue/20 transition-colors z-10"
            aria-label="Next testimonial"
          >
            <ChevronRight size={20} />
          </button>
        </div>
        
        {/* Dots */}
        <div className="flex justify-center mt-6 space-x-2">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={cn(
                "w-2 h-2 rounded-full transition-colors",
                index === activeIndex ? "bg-seo-bright" : "bg-gray-600"
              )}
              aria-label={`View testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
