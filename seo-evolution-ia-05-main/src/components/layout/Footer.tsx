
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="bg-seo-dark border-t border-seo-blue/20 pt-12 pb-6 mt-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Logo & Description */}
          <div className="md:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <Link to="/" className="flex items-center space-x-2">
                <span className="text-2xl font-bold text-gradient">Reachmediagroup</span>
              </Link>
            </div>
            <p className="text-gray-400 text-sm mt-4">
              AI-powered SEO agency that revolutionizes your digital presence with intelligent strategies and measurable results.
            </p>
            <div className="flex space-x-4 mt-6">
              <a href="#" aria-label="Facebook" className="text-gray-400 hover:text-seo-bright transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" aria-label="Twitter" className="text-gray-400 hover:text-seo-bright transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" aria-label="Instagram" className="text-gray-400 hover:text-seo-bright transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" aria-label="LinkedIn" className="text-gray-400 hover:text-seo-bright transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-bold mb-4 text-lg">Services</h3>
            <ul className="space-y-2">
              <li><Link to="/services/local-seo-ai" className="text-gray-400 hover:text-seo-bright transition-colors text-sm">Local SEO with AI</Link></li>
              <li><Link to="/services/web-seo-ai" className="text-gray-400 hover:text-seo-bright transition-colors text-sm">Web SEO with AI</Link></li>
              <li><Link to="/services/ecommerce-seo-ai" className="text-gray-400 hover:text-seo-bright transition-colors text-sm">E-commerce SEO</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-seo-bright transition-colors text-sm">Link Building</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-seo-bright transition-colors text-sm">SEM Advertising</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-white font-bold mb-4 text-lg">Resources</h3>
            <ul className="space-y-2">
              <li><Link to="/blog" className="text-gray-400 hover:text-seo-bright transition-colors text-sm">Blog</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-seo-bright transition-colors text-sm">Success Stories</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-seo-bright transition-colors text-sm">Free Resources</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-seo-bright transition-colors text-sm">Frequently Asked Questions</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold mb-4 text-lg">Contact</h3>
            <ul className="space-y-2">
              <li className="text-gray-400 text-sm">hello@reachmediagroup.net</li>
              <li className="text-gray-400 text-sm">+1 (555) 123-4567</li>
              <li className="text-gray-400 text-sm">🕒 Monday to Friday 9:00 AM to 6:00 PM</li>
              <li className="text-gray-400 text-sm">🌍 We're in the cloud... but grounded in SEO. 100% Online wherever you need us.</li>
              <li className="mt-4">
                <Button asChild className="bg-gradient-to-r from-seo-blue to-seo-cyan hover:opacity-90 transition-opacity w-full">
                  <a href="#contact">Let's Talk</a>
                </Button>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm">© {new Date().getFullYear()} Reachmediagroup. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="/legal/privacy" className="text-gray-500 hover:text-seo-bright transition-colors text-sm">Privacy Policy</Link>
            <Link to="/legal/terms-of-service" className="text-gray-500 hover:text-seo-bright transition-colors text-sm">Terms of Service</Link>
            <Link to="/legal/cookies" className="text-gray-500 hover:text-seo-bright transition-colors text-sm">Cookies</Link>
            <Link to="/legal/terms-of-use" className="text-gray-500 hover:text-seo-bright transition-colors text-sm">Terms of Use</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
