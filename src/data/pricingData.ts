/**
 * Centralized Configuration for Website Development Plans, Pricing, and Inquiries.
 * Update prices, contact details, and package specifications here.
 */

export interface PricingPlan {
  id: 'starter' | 'professional' | 'premium' | 'custom';
  name: string;
  badge?: string;
  price: string;
  priceSuffix: string;
  headline: string;
  idealFor: string;
  pages: string;
  timeline: string;
  isPopular?: boolean;
  features: string[];
  limitations?: string[];
}

export interface ComparisonCategory {
  category: string;
  features: {
    name: string;
    starter: string | boolean;
    professional: string | boolean;
    premium: string | boolean;
  }[];
}

export interface PricingFAQ {
  question: string;
  answer: string;
}

// Centralized contact configuration — Easily edit contact information here
export const CONTACT_CONFIG = {
  email: 'sononeabhay6@gmail.com',
  // WhatsApp number formatted with country code (e.g., 91 for India), no symbols or spaces
  whatsappNumber: '917387191957',
  whatsappDisplay: '+91 73871 91957',
  currency: 'INR',
  currencySymbol: '₹',
};

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Starter Website',
    badge: 'ESSENTIAL',
    price: '₹2,999',
    priceSuffix: 'onwards',
    headline: 'Clean, mobile-first web presence tailored for individual portfolios and small businesses.',
    idealFor: 'Personal portfolios, creators, resumes & local small businesses',
    pages: '1–3 Pages',
    timeline: '3–5 Business Days',
    isPopular: false,
    features: [
      '1–3 Responsive mobile-friendly pages',
      'Clean modern UI tailored to your brand identity',
      'Basic functional contact form',
      'Basic SEO setup (meta tags, title & description)',
      'Social media links & profile integration',
      'Fast loading performance & optimized assets',
      'Domain & DNS connection guidance',
    ],
    limitations: [
      'Static frontend (no dynamic database or custom CMS)',
      'Hosting & third-party domain costs billed separately',
    ],
  },
  {
    id: 'professional',
    name: 'Professional Website',
    badge: 'MOST POPULAR',
    price: '₹6,999',
    priceSuffix: 'onwards',
    headline: 'Custom designed digital experience with smooth interactions, WhatsApp integration, and lead capture.',
    idealFor: 'Businesses, creators, service providers & growing agencies',
    pages: 'Up to 7 Pages',
    timeline: '1–2 Weeks',
    isPopular: true,
    features: [
      'Up to 7 Custom designed responsive pages',
      'Tailored UI/UX architecture & aesthetic styling',
      'Contact form & direct WhatsApp chat integration',
      'Basic SEO optimization & Open Graph social cards',
      'Animations, hover micro-interactions & transitions',
      'Google Analytics & Search Console setup guidance',
      'Deployment assistance to cloud hosting (Vercel / Netlify / Cloud Run)',
      '14 Days post-launch bug fixing & handover assistance',
    ],
    limitations: [
      'Backend/database available as agreed add-on',
      'Hosting & third-party domain costs billed separately',
    ],
  },
  {
    id: 'premium',
    name: 'Premium Website',
    badge: 'ADVANCED ARCHITECTURE',
    price: '₹12,999',
    priceSuffix: 'onwards',
    headline: 'Enterprise-grade custom web application with dynamic data, animations, and admin capabilities.',
    idealFor: 'Growing businesses, scalable platforms & advanced web projects',
    pages: 'Up to 12 Pages',
    timeline: '2–4 Weeks',
    isPopular: false,
    features: [
      'Up to 12 Pages with bespoke visual design & layout math',
      'Advanced motion design, interactive filters & state workflows',
      'Dynamic content & backend/database integration (when included in scope)',
      'Admin dashboard for content management where applicable',
      'SEO fundamentals, structured data (JSON-LD) & XML sitemap',
      'Production deployment architecture & environment setup',
      '30 Days post-launch technical assistance & handover walkthrough',
    ],
    limitations: [
      'Hosting, database cloud tier & domain costs billed separately',
    ],
  },
];

export const FEATURE_COMPARISON: ComparisonCategory[] = [
  {
    category: 'Scope & Structure',
    features: [
      { name: 'Included Page Count', starter: '1–3 Pages', professional: 'Up to 7 Pages', premium: 'Up to 12 Pages' },
      { name: 'Mobile, Tablet & Desktop Responsive', starter: true, professional: true, premium: true },
      { name: 'Custom UI/UX Architecture', starter: 'Standard Modern', professional: 'Bespoke Custom', premium: 'Bespoke Premium' },
      { name: 'Estimated Turnaround', starter: '3–5 Days', professional: '1–2 Weeks', premium: '2–4 Weeks' },
    ],
  },
  {
    category: 'Interactions & Features',
    features: [
      { name: 'Contact Form', starter: 'Basic Form', professional: 'Validated with Alerts', premium: 'Custom Multi-Step' },
      { name: 'WhatsApp Direct Chat Integration', starter: false, professional: true, premium: true },
      { name: 'Motion Design & Transitions', starter: 'Subtle', professional: 'Advanced Interactive', premium: 'Comprehensive Polish' },
      { name: 'Social Media & Profile Links', starter: true, professional: true, premium: true },
      { name: 'Backend & Database Integration', starter: false, professional: 'Available as Add-on', premium: 'Included in Agreed Scope' },
      { name: 'Protected Admin Dashboard', starter: false, professional: false, premium: 'Where Applicable' },
    ],
  },
  {
    category: 'SEO & Deployment',
    features: [
      { name: 'Basic Meta Tags (Title & Description)', starter: true, professional: true, premium: true },
      { name: 'Social Share Cards (Open Graph / Twitter)', starter: false, professional: true, premium: true },
      { name: 'XML Sitemap & Search Console Setup', starter: false, professional: true, premium: true },
      { name: 'Cloud Deployment Assistance', starter: 'DNS Guidance', professional: 'Full Deployment', premium: 'Architecture & CI/CD' },
      { name: 'Post-Launch Support Period', starter: '7 Days', professional: '14 Days', premium: '30 Days' },
    ],
  },
];

export const PRICING_FAQS: PricingFAQ[] = [
  {
    question: 'How long does a website take to build and launch?',
    answer:
      'Turnaround depends on project scope and content readiness. A Starter Website typically takes 3–5 business days, a Professional Website takes 1–2 weeks, and a Premium Website takes 2–4 weeks. A concrete schedule is agreed upon before development begins.',
  },
  {
    question: 'How do revisions and feedback cycles work?',
    answer:
      'Every plan includes structured review milestones (wireframe/layout approval, visual polish review, and pre-launch final check). We make iterative refinements based on your feedback to ensure the final result matches your vision before deployment.',
  },
  {
    question: 'Are domain names and hosting subscriptions included in the price?',
    answer:
      'Starting estimates cover design, custom frontend development, coding, and deployment setup. Third-party recurring expenses—such as domain registration (~₹800–₹1,200/yr) and cloud hosting (often free on Vercel/Netlify for starters, or low-cost cloud tiers)—are owned directly by you for full transparency.',
  },
  {
    question: 'What are the payment milestones and terms?',
    answer:
      'To ensure trust on both sides, projects are typically divided into two milestone payments: 50% advance to initiate architectural design and development, and the remaining 50% upon final staging approval right before live deployment.',
  },
  {
    question: 'Do you offer ongoing post-launch maintenance?',
    answer:
      'Every package comes with post-launch support (7 to 30 days depending on the tier) for bug fixes and launch stabilization. If you need ongoing monthly maintenance, content updates, or new feature sprints, we can arrange an affordable retainer.',
  },
  {
    question: 'What if my project requires custom functionality not listed here?',
    answer:
      'If you need a custom web application, e-commerce platform with payment gateway integration, headless CMS, or bespoke backend database, click "Need Something Custom?" to request a personalized, itemized quotation tailored to your exact roadmap.',
  },
];
