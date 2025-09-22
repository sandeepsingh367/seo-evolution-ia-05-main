
export interface ServiceItem {
  title: string;
  path: string;
}

export interface ServiceGroup {
  title: string;
  services: ServiceItem[];
}

export const navigationConfig = {
  seoServices: {
    title: "AI-Powered SEO Services",
    services: [
      { title: "Local SEO with AI Technology", path: "/services/local-seo-ai" },
      { title: "Web SEO with AI", path: "/services/web-seo-ai" },
      { title: "Ecommerce SEO with AI", path: "/services/ecommerce-seo-ai" },
    ],
  },
  otherServices: {
    title: "More Services",
    services: [
      { title: "React Web Development", path: "/services/react-web-development" },
      { title: "Shopify Ecommerce Creation", path: "/services/shopify-ecommerce-creation" },
      { title: "AI Review Management", path: "/services/ai-review-management" },
      { title: "Intelligent Link Building", path: "/services/intelligent-link-building" },
      { title: "AI-Powered SEM Advertising", path: "/services/ai-sem-advertising" },
    ],
  },
  seoTools: {
    title: "SEO Tools",
    services: [
      { title: "Heading Analyzer", path: "/heading-analyzer-seo" },
      { title: "Local SEO Audit", path: "/local-seo-audit" },
      { title: "Exclusive Zones", path: "/exclusive-zones" },
    ],
  },
};
