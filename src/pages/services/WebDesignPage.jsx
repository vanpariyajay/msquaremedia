import React, { useState } from 'react';
import {
  Globe,
  Laptop,
  Smartphone,
  Code2,
  Layers,
  Zap,
  ShieldCheck,
  ShoppingBag,
  Search,
  MessageSquare,
  CheckCircle2,
  Check,
  ArrowRight,
  ArrowDownRight,
  Maximize2,
  X,
  Send,
  ChevronDown,
  Sparkles,
  Gauge,
  Layout,
  Cpu,
  Rocket,
  TrendingUp,
  Monitor,
  Lock
} from 'lucide-react';

// ============================================================================
// DATA MODELS — MSQUAREMEDIA WEB DESIGN & DEVELOPMENT PAGE (ZERO PRICING)
// ============================================================================

const WEB_IMPACT_METRICS = [
  {
    value: '<1.6s',
    label: 'Target Mobile Load Speed',
    sub: 'Engineered around Google Core Web Vitals so high-intent visitors never bounce before seeing your offer.',
    iconKey: 'gauge'
  },
  {
    value: '3.2x',
    label: 'Avg. Conversion Rate Lift',
    sub: 'Frictionless UX architecture, persuasive layout hierarchy, and one-tap WhatsApp or UPI checkout flows.',
    iconKey: 'trending'
  },
  {
    value: '100%',
    label: 'SEO & CAPI Ready Code',
    sub: 'Clean semantic markup, schema architecture, and server-side Meta Conversions API wired from day one.',
    iconKey: 'shield'
  }
];

// Created Websites Portfolio Showcase (With Browser Frame Previews & Real Visuals)
const WEBSITE_SHOWCASE = [
  {
    id: 'web-aurelia',
    title: 'Aurelia Botanicals',
    url: 'www.aureliabotanicals.in',
    category: 'E-Commerce / D2C',
    industry: 'FMCG',
    platform: 'Shopify Custom Theme',
    metric: '+240% Storefront CVR',
    loadTime: '1.2s Load',
    lighthouse: '97/100 Performance',
    summary:
      'High-conversion D2C wellness storefront featuring custom bundle builders, prepaid UPI nudges, and seamless mobile drawer checkout.',
    image:
      'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&w=1100&q=85',
    mobileImage:
      'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=700&q=85',
    fallback:
      'https://placehold.co/1000x680/141414/EC5200?text=Aurelia+Botanicals+Shopify+Store',
    highlights: [
      'Custom slide-out cart with tiered upsell progress bar',
      'Prepaid UPI & COD verification reducing RTO by 34%',
      'Server-side Meta CAPI & GA4 e-commerce event tracking'
    ],
    businessCategoryMatch: 'E-Commerce Store (Shopify / WooCommerce)'
  },
  {
    id: 'web-zaveri',
    title: 'Zaveri Heritage Jewels',
    url: 'www.zaveriheritage.com',
    category: 'Luxury & Jewellery',
    industry: 'Jewellery',
    platform: 'Custom React + Headless CMS',
    metric: '3.9x Bridal Appointments',
    loadTime: '1.1s Load',
    lighthouse: '99/100 Performance',
    summary:
      'Editorial luxury jewellery catalog with macro zoom previews, live gold-rate ticker integration, and instant WhatsApp bridal concierge booking.',
    image:
      'https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=1100&q=85',
    mobileImage:
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=700&q=85',
    fallback:
      'https://placehold.co/1000x680/141414/EC5200?text=Zaveri+Heritage+Luxury+Web',
    highlights: [
      'Ultra-high-resolution macro product gallery with zero lag',
      'Pre-filled WhatsApp showroom appointment concierge',
      'Hallmark trust badges & collection lookbook storytelling'
    ],
    businessCategoryMatch: 'Digital Product Catalog + WhatsApp Orders'
  },
  {
    id: 'web-skyline',
    title: 'Skyline Infra & Spaces',
    url: 'www.skylineinfra.co.in',
    category: 'Real Estate',
    industry: 'Real Estate',
    platform: 'Next.js + CRM Lead Engine',
    metric: '3.8x Verified Site Visits',
    loadTime: '1.3s Load',
    lighthouse: '98/100 Performance',
    summary:
      'Architectural residential showcase featuring interactive floor-plan selectors, RERA compliance blocks, drone hero visuals, and instant CRM sync.',
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1100&q=85',
    mobileImage:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=700&q=85',
    fallback:
      'https://placehold.co/1000x680/141414/EC5200?text=Skyline+Real+Estate+Portal',
    highlights: [
      'Interactive 3BHK / 4BHK floor plan & amenity explorer',
      'Instant brochure download wired to WhatsApp & CRM',
      'Hyper-local SEO pages capturing high-intent property buyers'
    ],
    businessCategoryMatch: 'High-Converting Landing Page / Lead Funnel'
  },
  {
    id: 'web-velvet',
    title: 'The Velvet Courtyard',
    url: 'www.velvetcourtyard.in',
    category: 'Hospitality & Healthcare',
    industry: 'Hospitality',
    platform: 'WordPress Custom Build',
    metric: '94% Direct Table Bookings',
    loadTime: '1.4s Load',
    lighthouse: '96/100 Performance',
    summary:
      'Sensory boutique dining & resort web experience engineered to shift guests away from high-commission aggregators to direct reservations.',
    image:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1100&q=85',
    mobileImage:
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=700&q=85',
    fallback:
      'https://placehold.co/1000x680/141414/EC5200?text=Velvet+Courtyard+Hospitality',
    highlights: [
      'Commission-free direct table & banquet inquiry booking flow',
      'Interactive digital menu & ambient photo showcase',
      'Google Maps Local SEO & structured restaurant schema'
    ],
    businessCategoryMatch: 'Booking / Appointment Portal'
  },
  {
    id: 'web-vitalcare',
    title: 'VitalCare Specialty Clinics',
    url: 'www.vitalcarehealth.in',
    category: 'Hospitality & Healthcare',
    industry: 'Healthcare Industries',
    platform: 'WordPress + Booking API',
    metric: '4.1x Online Consultations',
    loadTime: '1.3s Load',
    lighthouse: '98/100 Performance',
    summary:
      'Patient-first medical website featuring doctor specialization directories, rapid slot booking, WhatsApp report support, and clinical SEO architecture.',
    image:
      'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1100&q=85',
    mobileImage:
      'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=700&q=85',
    fallback:
      'https://placehold.co/1000x680/141414/EC5200?text=VitalCare+Healthcare+Portal',
    highlights: [
      'Department & specialist doctor profile filter architecture',
      'One-click appointment scheduling with WhatsApp reminders',
      'Treatment-specific SEO landing pages ranking top 3 locally'
    ],
    businessCategoryMatch: 'Booking / Appointment Portal'
  },
  {
    id: 'web-veda',
    title: 'Veda Sacred Aromas',
    url: 'www.vedasacred.co',
    category: 'E-Commerce / D2C',
    industry: 'Retail Shop / D2C',
    platform: 'WooCommerce + WhatsApp API',
    metric: '4.2x Inquiry-to-Order Rate',
    loadTime: '1.5s Load',
    lighthouse: '95/100 Performance',
    summary:
      'Serene, SEO-engineered digital product storefront paired with custom product creatives and dynamic pre-filled WhatsApp order prompts.',
    image:
      'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1100&q=85',
    mobileImage:
      'https://images.unsplash.com/photo-1602928321679-560bb453f190?auto=format&fit=crop&w=700&q=85',
    fallback:
      'https://placehold.co/1000x680/141414/EC5200?text=Veda+Sacred+Aromas+Catalog',
    highlights: [
      'Custom product-specific pre-filled WhatsApp order buttons',
      'Full on-page SEO metadata & keyword-rich product copy',
      'Mobile-first visual catalog with instant wholesale inquiry'
    ],
    businessCategoryMatch: 'Digital Product Catalog + WhatsApp Orders'
  }
];

// Core Web Design & Development Capabilities (6 Pillars)
const WEB_CAPABILITIES = [
  {
    num: '01',
    title: 'Custom UI/UX & Website Design',
    tag: 'Pixel-Perfect Craft',
    desc: 'Every pixel serves a commercial purpose. We wireframe and design bespoke, mobile-first interfaces anchored in clear visual hierarchy and brand authority.',
    iconKey: 'layout',
    bullets: [
      'Figma Interactive Prototypes Before Coding',
      'Mobile-First & Responsive Across All Breakpoints',
      'Conversion-Focused Hero & Trust Architecture'
    ]
  },
  {
    num: '02',
    title: 'Shopify & E-Commerce Development',
    tag: 'D2C Revenue Engines',
    desc: 'Lightning-fast Shopify and WooCommerce stores built for higher Average Order Value (AOV), seamless UPI/Razorpay checkouts, and lower RTO rates.',
    iconKey: 'shopping',
    bullets: [
      'Custom Storefront & High-AOV Cart Upsells',
      'Razorpay, Cashfree, UPI & Shiprocket Integration',
      'Prepaid Incentive & Abandoned Cart Recovery'
    ]
  },
  {
    num: '03',
    title: 'WordPress & Corporate Websites',
    tag: 'Brand Headquarters',
    desc: 'Clean, easy-to-manage corporate and business showcase websites engineered for credibility, rapid loading speed, and effortless internal content updates.',
    iconKey: 'globe',
    bullets: [
      'Lightweight Custom Builds (Zero Bloated Themes)',
      'Intuitive Admin Dashboard for Team Edits',
      'Enterprise SSL, Firewall & Backup Hardening'
    ]
  },
  {
    num: '04',
    title: 'Landing Pages & CRO Funnels',
    tag: 'Paid-Ad Accelerators',
    desc: 'Dedicated campaign landing pages engineered specifically to convert Meta and Google Ads clicks into qualified leads, demos, or instant purchases.',
    iconKey: 'zap',
    bullets: [
      '3-Second Clarity Above the Fold',
      'A/B Testable Sections & Sticky Mobile CTAs',
      'Direct CRM & Lead-Sheet Auto-Syncing'
    ]
  },
  {
    num: '05',
    title: 'WhatsApp Commerce & CAPI Setup',
    tag: 'Technical Edge',
    desc: 'Turn browsers into live conversations with custom pre-filled WhatsApp order flows while capturing 100% accurate attribution via server-side Meta CAPI.',
    iconKey: 'message',
    bullets: [
      'Product-Specific Pre-Filled WhatsApp Buttons',
      'Server-Side Meta Conversions API (CAPI)',
      'GA4 & Google Tag Manager Event Architecture'
    ]
  },
  {
    num: '06',
    title: 'Technical SEO & Speed Optimization',
    tag: 'Built to Rank',
    desc: 'A beautiful site means nothing if Google cannot crawl it. We ship clean semantic HTML, schema markup, compressed WebP assets, and Core Web Vitals tuning.',
    iconKey: 'search',
    bullets: [
      'On-Page Meta Tags, Sitemaps & Structured Schema',
      'Core Web Vitals & Sub-2-Second Speed Tuning',
      'Ongoing Store Maintenance & Security Audits'
    ]
  }
];

// Tech Stack & Integrations Showcase
const TECH_STACK = [
  { name: 'Shopify / Plus', role: 'D2C E-Commerce' },
  { name: 'WordPress / Woo', role: 'CMS & Catalogs' },
  { name: 'React & Next.js', role: 'Custom Web Apps' },
  { name: 'Figma UI/UX', role: 'Design Systems' },
  { name: 'Tailwind CSS', role: 'Responsive Styling' },
  { name: 'Meta CAPI & GA4', role: 'Clean Attribution' },
  { name: 'WhatsApp API', role: 'Live Commerce' },
  { name: 'Razorpay / UPI', role: 'Instant Payments' }
];

// Mandatory Standards Every Msquaremedia Website Ships With
const MANDATORY_STANDARDS = [
  {
    title: '100% Responsive Mobile-First Layout',
    desc: 'Over 80% of Indian digital traffic browses on smartphones. Every button, menu, and checkout step is thumb-tested.'
  },
  {
    title: 'Full Domain, Code & Hosting Ownership',
    desc: 'Zero agency lock-in. You retain 100% administrative ownership of your domain, hosting credentials, and source assets.'
  },
  {
    title: 'Built-In On-Page Technical SEO',
    desc: 'Proper H1–H3 hierarchy, fast WebP imagery, clean URLs, XML sitemaps, and meta tags configured before launch.'
  },
  {
    title: 'SSL Security & Daily Backup Readiness',
    desc: 'HTTPS encryption, spam-protected inquiry forms, and hardened CMS configurations to keep your digital storefront safe.'
  }
];

// ============================================================================
// PRE-FILLED REQUIREMENTS ENGINE (BY INDUSTRY & BUSINESS CATEGORY)
// ============================================================================

const INDUSTRIES_LIST = [
  { id: 'FMCG', label: 'FMCG', sub: 'Food, Beverages & Daily Essentials' },
  { id: 'Jewellery', label: 'Jewellery', sub: 'Gold, Diamond & Luxury Retail' },
  { id: 'Hospitality', label: 'Hospitality', sub: 'Hotels, Resorts, Cafes & Dining' },
  { id: 'Healthcare Industries', label: 'Healthcare Industries', sub: 'Hospitals, Clinics & Wellness' },
  { id: 'Real Estate', label: 'Real Estate', sub: 'Residential, Commercial & Infra' },
  { id: 'Retail Shop / D2C', label: 'Retail Shop / D2C', sub: 'Apparel, Cosmetics & Local Brands' },
  { id: 'Corporate / B2B', label: 'Corporate / B2B', sub: 'Exports, Manufacturing & Services' }
];

const BUSINESS_CATEGORIES = [
  {
    id: 'E-Commerce Store (Shopify / WooCommerce)',
    short: 'E-Commerce Store',
    desc: 'Full online store with cart, UPI/card checkout & shipping sync'
  },
  {
    id: 'Corporate / Brand Showcase Website',
    short: 'Corporate / Brand Site',
    desc: 'Executive company profile, services & credibility hub'
  },
  {
    id: 'Digital Product Catalog + WhatsApp Orders',
    short: 'Catalog + WhatsApp',
    desc: 'Visual SKU showcase converting directly via pre-filled WhatsApp'
  },
  {
    id: 'High-Converting Landing Page / Lead Funnel',
    short: 'Ad Landing Page',
    desc: 'Focused conversion page built for Meta & Google Ad campaigns'
  },
  {
    id: 'Booking / Appointment Portal',
    short: 'Booking / Slot Portal',
    desc: 'Direct table, room, showroom visit, or clinic slot scheduling'
  },
  {
    id: 'Custom Web Application',
    short: 'Custom React / Next.js',
    desc: 'Tailored interactive web platform, calculator, or portal'
  }
];

const ALL_FEATURE_REQUIREMENTS = [
  'Custom UI/UX Responsive Design (Mobile + Desktop)',
  'On-Page SEO & Google Search Console Setup',
  'WhatsApp Conversational Inquiry / Order Button',
  'Razorpay / UPI / Card Payment Gateway Integration',
  'Shiprocket / Courier Logistics & Order Tracking',
  'Prepaid Discount Nudge & Abandoned Cart Recovery',
  'Server-Side Meta CAPI & GA4 Conversion Tracking',
  'Interactive Product Gallery & Macro Zoom View',
  'Appointment / Table / Showroom Visit Booking Form',
  'Brochure PDF Download & CRM Lead Auto-Sync',
  'Interactive Floor Plan / Menu / Catalog Filter',
  'Persuasive Website Copywriting & Product Creatives',
  'Multi-Language / Regional Currency Support',
  'Speed Optimization (<1.8s Core Web Vitals) & SSL'
];

// Smart Mapping: Automatically pre-fills the ideal technical checklist based on Industry + Business Category
function getPrefilledFeatures(industry, category) {
  const base = [
    'Custom UI/UX Responsive Design (Mobile + Desktop)',
    'On-Page SEO & Google Search Console Setup',
    'WhatsApp Conversational Inquiry / Order Button',
    'Speed Optimization (<1.8s Core Web Vitals) & SSL'
  ];

  const byCategory = {
    'E-Commerce Store (Shopify / WooCommerce)': [
      'Razorpay / UPI / Card Payment Gateway Integration',
      'Shiprocket / Courier Logistics & Order Tracking',
      'Prepaid Discount Nudge & Abandoned Cart Recovery',
      'Server-Side Meta CAPI & GA4 Conversion Tracking'
    ],
    'Corporate / Brand Showcase Website': [
      'Persuasive Website Copywriting & Product Creatives',
      'Brochure PDF Download & CRM Lead Auto-Sync'
    ],
    'Digital Product Catalog + WhatsApp Orders': [
      'Interactive Product Gallery & Macro Zoom View',
      'Interactive Floor Plan / Menu / Catalog Filter',
      'Persuasive Website Copywriting & Product Creatives'
    ],
    'High-Converting Landing Page / Lead Funnel': [
      'Server-Side Meta CAPI & GA4 Conversion Tracking',
      'Brochure PDF Download & CRM Lead Auto-Sync',
      'Persuasive Website Copywriting & Product Creatives'
    ],
    'Booking / Appointment Portal': [
      'Appointment / Table / Showroom Visit Booking Form',
      'Server-Side Meta CAPI & GA4 Conversion Tracking'
    ],
    'Custom Web Application': [
      'Interactive Floor Plan / Menu / Catalog Filter',
      'Server-Side Meta CAPI & GA4 Conversion Tracking',
      'Brochure PDF Download & CRM Lead Auto-Sync'
    ]
  };

  const byIndustry = {
    FMCG: [
      'Interactive Floor Plan / Menu / Catalog Filter',
      'Persuasive Website Copywriting & Product Creatives'
    ],
    Jewellery: [
      'Interactive Product Gallery & Macro Zoom View',
      'Appointment / Table / Showroom Visit Booking Form'
    ],
    Hospitality: [
      'Appointment / Table / Showroom Visit Booking Form',
      'Interactive Floor Plan / Menu / Catalog Filter'
    ],
    'Healthcare Industries': [
      'Appointment / Table / Showroom Visit Booking Form',
      'Persuasive Website Copywriting & Product Creatives'
    ],
    'Real Estate': [
      'Interactive Floor Plan / Menu / Catalog Filter',
      'Brochure PDF Download & CRM Lead Auto-Sync'
    ],
    'Retail Shop / D2C': [
      'Razorpay / UPI / Card Payment Gateway Integration',
      'Prepaid Discount Nudge & Abandoned Cart Recovery'
    ],
    'Corporate / B2B': [
      'Brochure PDF Download & CRM Lead Auto-Sync',
      'Multi-Language / Regional Currency Support'
    ]
  };

  return Array.from(
    new Set([...base, ...(byCategory[category] || []), ...(byIndustry[industry] || [])])
  );
}

const DEV_WORKFLOW = [
  {
    step: '01',
    title: 'Discovery & Architecture',
    desc: 'We audit your competitors, define buyer journeys, map your sitemap, and lock conversion goals before sketching.'
  },
  {
    step: '02',
    title: 'UI/UX Wireframe & Design',
    desc: 'Our designers craft interactive desktop and mobile mockups aligned with your brand identity for upfront approval.'
  },
  {
    step: '03',
    title: 'Full-Stack Development',
    desc: 'Clean, modular coding on Shopify, WordPress, or React—integrating payments, WhatsApp commerce, and CRM flows.'
  },
  {
    step: '04',
    title: 'Speed, SEO & CAPI QA',
    desc: 'Cross-device testing across iOS, Android, and desktop alongside Core Web Vitals, SEO schema, and pixel/CAPI audits.'
  },
  {
    step: '05',
    title: 'Launch & Conversion Scale',
    desc: 'Zero-downtime deployment to your live domain, team handover walkthrough, and optional ongoing CRO optimization.'
  }
];

const FAQ_ITEMS = [
  {
    q: 'How do you decide between Shopify, WordPress, or Custom React for our website?',
    a: 'We recommend the platform strictly based on your commercial goals—not convenience. D2C brands scaling daily orders thrive on Shopify; service, corporate, hospitality, and catalog brands excel on lightweight WordPress; and custom interactive portals or high-speed real estate/brand sites shine on React / Next.js.'
  },
  {
    q: 'Will my website be fully mobile-friendly and ready for Google SEO?',
    a: 'Yes. Every Msquaremedia build is engineered mobile-first and ships with clean heading hierarchy, compressed WebP visuals, fast load times, XML sitemaps, structured schema, and optimized meta tags so search engines index your pages immediately.'
  },
  {
    q: 'Can you also handle website copywriting and product creatives if we do not have them ready?',
    a: 'Absolutely. Because Msquaremedia is a full-stack creative and growth agency, our in-house copywriters, branding designers, and AI/concept shoot studio can produce all banners, product visuals, and persuasive website copy alongside development.'
  },
  {
    q: 'Do we get full ownership and training to update our website after launch?',
    a: '100%. You own your domain, hosting, and store accounts completely. Upon launch, we walk your team through how to add products, edit text, or track inquiries effortlessly—plus we offer optional ongoing technical maintenance.'
  }
];

// ============================================================================
// MAIN APPLICATION — MSQUAREMEDIA WEB DESIGN & DEVELOPMENT PAGE
// ============================================================================

export default function WebDesignPage() {
  // Website Showcase Filter & Preview Mode State
  const [showcaseFilter, setShowcaseFilter] = useState('All');
  const [previewDevice, setPreviewDevice] = useState('desktop'); // 'desktop' | 'mobile'
  const [lightboxSite, setLightboxSite] = useState(null);

  // Pre-Filled Website Requirement Builder State
  const [selectedIndustry, setSelectedIndustry] = useState('Retail Shop / D2C');
  const [selectedCategory, setSelectedCategory] = useState(
    'E-Commerce Store (Shopify / WooCommerce)'
  );
  const [selectedFeatures, setSelectedFeatures] = useState(() =>
    getPrefilledFeatures('Retail Shop / D2C', 'E-Commerce Store (Shopify / WooCommerce)')
  );
  const [reqForm, setReqForm] = useState({
    fullName: '',
    brandName: '',
    email: '',
    phone: '',
    currentUrl: '',
    pageScale: '5 – 12 Pages (Standard Business / Store)',
    timeline: 'Launch within 2 – 4 Weeks',
    notes: ''
  });
  const [reqSubmitted, setReqSubmitted] = useState(false);
  const [reqError, setReqError] = useState('');

  // FAQ State
  const [openFaqIdx, setOpenFaqIdx] = useState(0);

  // Smooth scroll utility
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Update Industry & Auto-Pre-Fill Recommended Requirements
  const handleSelectIndustry = (indId) => {
    setSelectedIndustry(indId);
    setSelectedFeatures(getPrefilledFeatures(indId, selectedCategory));
    setReqError('');
  };

  // Update Business Category & Auto-Pre-Fill Recommended Requirements
  const handleSelectCategory = (catId) => {
    setSelectedCategory(catId);
    setSelectedFeatures(getPrefilledFeatures(selectedIndustry, catId));
    setReqError('');
  };

  // Toggle Individual Requirement Checkbox
  const toggleFeature = (feat) => {
    setReqError('');
    setSelectedFeatures((prev) =>
      prev.includes(feat) ? prev.filter((item) => item !== feat) : [...prev, feat]
    );
  };

  // Jump from a Created Website Card directly into Pre-Filled Form
  const handleBuildSimilar = (site) => {
    const matchedInd = site.industry;
    const matchedCat = site.businessCategoryMatch;
    setSelectedIndustry(matchedInd);
    setSelectedCategory(matchedCat);
    setSelectedFeatures(getPrefilledFeatures(matchedInd, matchedCat));
    setReqForm((prev) => ({
      ...prev,
      notes: `Requesting a website inspired by ${site.title} (${site.platform}) tailored for our ${matchedInd} business.`
    }));
    setReqSubmitted(false);
    setLightboxSite(null);
    scrollToSection('web-requirement-form');
  };

  // Handle Requirement Submission
  const handleRequirementSubmit = (e) => {
    e.preventDefault();
    if (selectedFeatures.length === 0) {
      setReqError('Please select at least one website requirement feature.');
      return;
    }
    setReqError('');
    setReqSubmitted(true);
  };

  // Filtered Website Portfolio
  const filteredSites =
    showcaseFilter === 'All'
      ? WEBSITE_SHOWCASE
      : WEBSITE_SHOWCASE.filter((s) => s.category === showcaseFilter);

  // Icon helper for capabilities & metrics
  const renderIcon = (key, cls = 'w-5 h-5') => {
    switch (key) {
      case 'gauge':
        return <Gauge className={cls} />;
      case 'trending':
        return <TrendingUp className={cls} />;
      case 'shield':
        return <ShieldCheck className={cls} />;
      case 'layout':
        return <Layout className={cls} />;
      case 'shopping':
        return <ShoppingBag className={cls} />;
      case 'globe':
        return <Globe className={cls} />;
      case 'zap':
        return <Zap className={cls} />;
      case 'message':
        return <MessageSquare className={cls} />;
      case 'search':
        return <Search className={cls} />;
      default:
        return <Code2 className={cls} />;
    }
  };

  return (
    <div
      className="min-h-screen bg-white text-[#0A0A0A] antialiased selection:bg-[#EC5200] selection:text-white overflow-x-hidden"
      style={{ fontFamily: "'Inter', system-ui, -apple-system, sans-serif" }}
    >
      {/* Inline Typography & Animations Matching Msquaremedia Upper Theme */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Playfair+Display:ital,wght@0,600;0,700;1,600&family=Space+Grotesk:wght@500;600;700&display=swap');
        .font-display { font-family: 'Space Grotesk', sans-serif; }
        .font-editorial { font-family: 'Playfair Display', serif; }
        @keyframes m2SpinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes m2Marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .m2-spin-slow {
          animation: m2SpinSlow 24s linear infinite;
        }
        .m2-marquee {
          display: flex;
          width: max-content;
          animation: m2Marquee 32s linear infinite;
        }
        .m2-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>

      {/* =====================================================================
          SECTION 1: UPPER EXECUTIVE HERO (EXACT MSQUAREMEDIA UPPER THEME)
          Obsidian #0A0A0A + Brand Orange #EC5200 Glow + Crisp Pure White Right Card
      ===================================================================== */}
      <section className="relative overflow-hidden bg-[#0A0A0A] border-b border-neutral-800">
        <div className="pointer-events-none absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#EC5200] via-orange-400 to-[#EC5200]" />
        <div className="pointer-events-none absolute -top-24 right-0 w-[560px] h-[560px] rounded-full bg-[#EC5200]/25 blur-[130px]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Executive Copy */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#EC5200]/45 bg-[#EC5200]/15 text-[#EC5200] text-[11px] font-bold uppercase tracking-[0.18em]">
                <Code2 className="w-3.5 h-3.5" />
                <span>Msquaremedia Digital Architecture &bull; Web Design &amp; Development</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.06]">
                Digital Real Estate Engineered to <span className="text-[#EC5200]">Convert.</span>
              </h1>

              <p className="text-base sm:text-lg text-neutral-300 max-w-2xl leading-relaxed">
                Traffic means nothing if your destination creates hesitation. Msquaremedia designs and engineers lightning-fast{' '}
                <strong className="text-white">Shopify Stores</strong>,{' '}
                <strong className="text-white">WordPress Corporate Sites</strong>, and{' '}
                <strong className="text-white">Custom Web Applications</strong> where every pixel serves speed, authority, and measurable revenue.
              </p>

              <div className="flex flex-wrap gap-3.5 pt-2">
                <button
                  onClick={() => scrollToSection('website-showcase')}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#EC5200] hover:bg-[#FF620F] text-white text-xs sm:text-sm font-bold tracking-wide transition-all shadow-lg shadow-[#EC5200]/30"
                >
                  <span>Inspect Websites We Built</span>
                  <ArrowDownRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => scrollToSection('web-requirement-form')}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white hover:bg-neutral-100 text-[#0A0A0A] text-xs sm:text-sm font-bold tracking-wide transition-all"
                >
                  <span>Configure Your Requirement</span>
                  <ArrowRight className="w-4 h-4 text-[#EC5200]" />
                </button>
              </div>

              {/* Technical Trust Strip */}
              <div className="flex flex-wrap items-center gap-4 pt-5 border-t border-white/10 text-xs font-semibold text-neutral-300">
                <span className="inline-flex items-center gap-1.5">
                  <Smartphone className="w-4 h-4 text-[#EC5200]" />
                  Mobile-First Responsive
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Zap className="w-4 h-4 text-[#EC5200]" />
                  Core Web Vitals Optimized
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#EC5200]" />
                  SEO + Meta CAPI Built-In
                </span>
              </div>
            </div>

            {/* Right Crisp Pure White Engineering Overview Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-white text-[#0A0A0A] border border-neutral-200 p-6 sm:p-8 shadow-2xl space-y-5">
                <div className="flex items-center justify-between pb-4 border-b border-neutral-200">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[#EC5200] font-bold">
                      M² Web Engineering Stack
                    </p>
                    <h2 className="font-display text-xl font-bold text-[#0A0A0A] mt-0.5">
                      Aesthetics Meets Analytics
                    </h2>
                  </div>
                  <div className="relative w-12 h-12 flex items-center justify-center shrink-0">
                    <svg className="w-12 h-12 m2-spin-slow text-[#EC5200]" viewBox="0 0 100 100">
                      <circle
                        cx="50"
                        cy="50"
                        r="44"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeDasharray="6 6"
                      />
                    </svg>
                    <span className="absolute font-display text-xs font-bold text-[#0A0A0A]">
                      M<sup className="text-[#EC5200]">2</sup>
                    </span>
                  </div>
                </div>

                {/* Live Lighthouse Style Performance Readout */}
                <div className="grid grid-cols-3 gap-2.5 text-center">
                  <div className="rounded-2xl bg-neutral-50 border border-neutral-200 p-3.5">
                    <p className="font-display text-xl sm:text-2xl font-bold text-[#EC5200]">98</p>
                    <p className="text-[10px] font-bold uppercase text-neutral-600 mt-0.5">
                      Speed Score
                    </p>
                  </div>
                  <div className="rounded-2xl bg-neutral-50 border border-neutral-200 p-3.5">
                    <p className="font-display text-xl sm:text-2xl font-bold text-[#0A0A0A]">100</p>
                    <p className="text-[10px] font-bold uppercase text-neutral-600 mt-0.5">
                      SEO Ready
                    </p>
                  </div>
                  <div className="rounded-2xl bg-orange-50 border border-[#EC5200]/40 p-3.5">
                    <p className="font-display text-xl sm:text-2xl font-bold text-[#EC5200]">CRO</p>
                    <p className="text-[10px] font-bold uppercase text-neutral-700 mt-0.5">
                      Conversion UX
                    </p>
                  </div>
                </div>

                {/* Quick Navigation Shortcuts */}
                <div className="space-y-2.5">
                  <button
                    onClick={() => scrollToSection('website-showcase')}
                    className="w-full flex items-center justify-between p-3.5 rounded-2xl bg-neutral-50 hover:bg-orange-50 border border-neutral-200 hover:border-[#EC5200]/60 transition-all text-left"
                  >
                    <div>
                      <span className="text-[10px] uppercase tracking-widest text-[#EC5200] font-bold block">
                        01 // Live Portfolio Showcase
                      </span>
                      <span className="text-xs sm:text-sm font-bold text-[#0A0A0A]">
                        Explore Websites Crafted Across 6 Industries
                      </span>
                    </div>
                    <ArrowDownRight className="w-4 h-4 text-[#EC5200] shrink-0" />
                  </button>

                  <button
                    onClick={() => scrollToSection('web-requirement-form')}
                    className="w-full flex items-center justify-between p-3.5 rounded-2xl bg-neutral-50 hover:bg-orange-50 border border-neutral-200 hover:border-[#EC5200]/60 transition-all text-left"
                  >
                    <div>
                      <span className="text-[10px] uppercase tracking-widest text-[#EC5200] font-bold block">
                        02 // Smart Requirement Builder
                      </span>
                      <span className="text-xs sm:text-sm font-bold text-[#0A0A0A]">
                        Pre-Filled Scope by Industry &amp; Business Category
                      </span>
                    </div>
                    <ArrowDownRight className="w-4 h-4 text-[#EC5200] shrink-0" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SIGNATURE BRAND ORANGE MARQUEE TICKER
      ===================================================================== */}
      <div className="bg-[#EC5200] text-white py-3.5 overflow-hidden border-y border-orange-500/40">
        <div className="m2-marquee flex items-center gap-8 text-xs font-bold uppercase tracking-[0.2em]">
          <span>Custom UI/UX Design</span>
          <span>&bull;</span>
          <span>Shopify E-Commerce</span>
          <span>&bull;</span>
          <span>WordPress Architecture</span>
          <span>&bull;</span>
          <span>React &amp; Next.js Builds</span>
          <span>&bull;</span>
          <span>Conversion Rate Optimization</span>
          <span>&bull;</span>
          <span>WhatsApp Commerce</span>
          <span>&bull;</span>
          <span>Technical SEO &amp; CAPI</span>
          <span>&bull;</span>
          <span>Custom UI/UX Design</span>
          <span>&bull;</span>
          <span>Shopify E-Commerce</span>
          <span>&bull;</span>
          <span>WordPress Architecture</span>
          <span>&bull;</span>
          <span>React &amp; Next.js Builds</span>
          <span>&bull;</span>
          <span>Conversion Rate Optimization</span>
          <span>&bull;</span>
          <span>WhatsApp Commerce</span>
          <span>&bull;</span>
          <span>Technical SEO &amp; CAPI</span>
          <span>&bull;</span>
        </div>
      </div>

      {/* =====================================================================
          SECTION 2: PERFORMANCE BENCHMARKS STRIP (PURE WHITE)
      ===================================================================== */}
      <section className="py-16 sm:py-20 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {WEB_IMPACT_METRICS.map((item) => (
              <div
                key={item.label}
                className="rounded-3xl bg-white border border-neutral-200 border-t-4 border-t-[#EC5200] p-7 shadow-md hover:shadow-lg transition-all space-y-4"
              >
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-2xl bg-orange-50 border border-[#EC5200]/25 flex items-center justify-center text-[#EC5200]">
                    {renderIcon(item.iconKey, 'w-5 h-5')}
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400">
                    M² Web Benchmark
                  </span>
                </div>
                <div>
                  <p className="font-display text-4xl sm:text-5xl font-bold text-[#EC5200]">
                    {item.value}
                  </p>
                  <h3 className="font-display text-lg font-bold text-[#0A0A0A] mt-2">
                    {item.label}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 mt-1.5 leading-relaxed">
                    {item.sub}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 3: CREATED WEBSITES VISUAL SHOWCASE (OBSIDIAN DARK + WHITE BROWSER MOCKUPS)
          Includes Industry/Type Filter + Desktop / Mobile View Switcher + Lightbox Inspector
      ===================================================================== */}
      <section
        id="website-showcase"
        className="py-20 sm:py-28 bg-[#0A0A0A] text-white border-b border-neutral-800 relative overflow-hidden"
      >
        <div className="pointer-events-none absolute -top-24 left-1/3 w-[520px] h-[360px] rounded-full bg-[#EC5200]/20 blur-[130px]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Header Row */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.22em] text-[#EC5200]">
                <Monitor className="w-4 h-4" />
                <span>Websites Created by Msquaremedia</span>
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-bold mt-2 leading-tight">
                Crafted Storefronts &amp; <span className="text-[#EC5200]">Digital Flagships.</span>
              </h2>
              <p className="text-sm sm:text-base text-[#A3A3A3] mt-3 leading-relaxed">
                Explore real website layouts built across D2C, Luxury Jewellery, Real Estate, Hospitality, and Healthcare. Toggle Desktop or Mobile framing and click any project to inspect its conversion architecture.
              </p>
            </div>

            {/* Desktop vs Mobile Preview Toggle */}
            <div className="inline-flex items-center gap-1 p-1.5 rounded-full bg-white/10 border border-white/15 self-start lg:self-auto">
              <button
                type="button"
                onClick={() => setPreviewDevice('desktop')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-all ${
                  previewDevice === 'desktop'
                    ? 'bg-[#EC5200] text-white shadow'
                    : 'text-neutral-300 hover:text-white'
                }`}
              >
                <Laptop className="w-3.5 h-3.5" />
                <span>Desktop View</span>
              </button>
              <button
                type="button"
                onClick={() => setPreviewDevice('mobile')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-all ${
                  previewDevice === 'mobile'
                    ? 'bg-[#EC5200] text-white shadow'
                    : 'text-neutral-300 hover:text-white'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span>Mobile View</span>
              </button>
            </div>
          </div>

          {/* Category Filter Bar */}
          <div className="flex flex-wrap gap-2 mb-10">
            {[
              'All',
              'E-Commerce / D2C',
              'Luxury & Jewellery',
              'Real Estate',
              'Hospitality & Healthcare'
            ].map((cat) => (
              <button
                key={cat}
                onClick={() => setShowcaseFilter(cat)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                  showcaseFilter === cat
                    ? 'bg-[#EC5200] text-white shadow-md shadow-[#EC5200]/25'
                    : 'bg-white/10 text-neutral-300 hover:bg-white hover:text-[#0A0A0A]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Website Showcase Grid — Pure White Browser Mockup Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredSites.map((site) => (
              <div
                key={site.id}
                className="group rounded-3xl bg-white text-[#0A0A0A] border border-neutral-200 hover:border-[#EC5200] p-4 shadow-xl transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Browser / Phone Mockup Viewport */}
                  <div
                    onClick={() => setLightboxSite(site)}
                    className="cursor-pointer rounded-2xl overflow-hidden border border-neutral-200 bg-neutral-100"
                  >
                    {/* Browser Chrome Top Bar */}
                    <div className="px-3.5 py-2.5 bg-neutral-100 border-b border-neutral-200 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 shrink-0">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#EC5200]" />
                        <span className="w-2.5 h-2.5 rounded-full bg-neutral-300" />
                        <span className="w-2.5 h-2.5 rounded-full bg-neutral-300" />
                      </div>
                      <div className="flex-1 mx-2 px-2.5 py-1 rounded-md bg-white border border-neutral-200 text-[10px] text-neutral-500 font-mono truncate flex items-center gap-1">
                        <Lock className="w-2.5 h-2.5 text-[#EC5200] shrink-0" />
                        <span className="truncate">{site.url}</span>
                      </div>
                      <Maximize2 className="w-3.5 h-3.5 text-neutral-400 group-hover:text-[#EC5200] shrink-0" />
                    </div>

                    {/* Screenshot Area (Adapts cleanly between Desktop and Mobile Preview) */}
                    <div
                      className={`relative bg-[#0A0A0A] overflow-hidden flex items-center justify-center ${
                        previewDevice === 'mobile' ? 'h-64 py-4 bg-neutral-900' : 'h-56'
                      }`}
                    >
                      {previewDevice === 'desktop' ? (
                        <img
                          src={site.image}
                          onError={(e) => {
                            e.currentTarget.src = site.fallback;
                          }}
                          alt={`${site.title} Website Design`}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-32 h-full rounded-2xl border-4 border-neutral-700 overflow-hidden shadow-2xl relative bg-black">
                          <div className="w-10 h-1 bg-neutral-700 rounded-full mx-auto my-1" />
                          <img
                            src={site.mobileImage}
                            onError={(e) => {
                              e.currentTarget.src = site.fallback;
                            }}
                            alt={`${site.title} Mobile Website Preview`}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}

                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent pointer-events-none" />

                      {/* Bottom Floating Result Badge */}
                      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                        <span className="px-2.5 py-1 rounded-full bg-[#EC5200] text-white text-[10px] font-bold shadow">
                          {site.metric}
                        </span>
                        <span className="px-2.5 py-1 rounded-full bg-white/95 text-[#0A0A0A] text-[10px] font-bold shadow">
                          {site.loadTime}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Site Info Body */}
                  <div className="pt-4 px-1 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#EC5200]">
                        {site.industry}
                      </span>
                      <span className="text-[10px] font-semibold text-neutral-500 bg-neutral-100 px-2 py-0.5 rounded">
                        {site.platform}
                      </span>
                    </div>
                    <h3
                      onClick={() => setLightboxSite(site)}
                      className="cursor-pointer font-display text-xl font-bold text-[#0A0A0A] group-hover:text-[#EC5200] transition-colors"
                    >
                      {site.title}
                    </h3>
                    <p className="text-xs text-neutral-600 leading-relaxed">{site.summary}</p>
                  </div>
                </div>

                {/* Card Footer Actions */}
                <div className="pt-4 mt-4 border-t border-neutral-100 flex items-center justify-between gap-2 px-1">
                  <button
                    onClick={() => setLightboxSite(site)}
                    className="text-xs font-bold text-[#0A0A0A] hover:text-[#EC5200] transition-colors"
                  >
                    Inspect Build &rarr;
                  </button>
                  <button
                    onClick={() => handleBuildSimilar(site)}
                    className="px-3.5 py-2 rounded-full bg-neutral-100 hover:bg-[#EC5200] text-[#0A0A0A] hover:text-white text-[11px] font-bold transition-colors"
                  >
                    Build Similar
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 4: 6 CORE WEB DESIGN & DEVELOPMENT CAPABILITIES (LIGHT + WHITE CARDS)
      ===================================================================== */}
      <section className="py-20 sm:py-24 bg-neutral-50 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#EC5200]">
                Full-Stack Web Capabilities
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0A0A0A] mt-2 leading-tight">
                Everything Needed to Build, Launch &amp; Scale Your Online Storefront.
              </h2>
            </div>
            <p className="text-sm sm:text-base text-neutral-600 max-w-md leading-relaxed">
              We merge refined UI/UX design with conversion engineering so your website works 24/7 as your highest-performing salesperson.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WEB_CAPABILITIES.map((cap) => (
              <div
                key={cap.num}
                className="rounded-3xl bg-white border border-neutral-200 hover:border-[#EC5200]/60 p-7 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between space-y-5"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-2xl bg-[#EC5200] text-white flex items-center justify-center shadow-md shadow-[#EC5200]/25">
                      {renderIcon(cap.iconKey, 'w-5 h-5')}
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#EC5200] bg-orange-50 px-3 py-1 rounded-full">
                      {cap.num} // {cap.tag}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#0A0A0A]">{cap.title}</h3>
                    <p className="text-xs sm:text-sm text-neutral-600 mt-2 leading-relaxed">
                      {cap.desc}
                    </p>
                  </div>
                </div>

                <ul className="space-y-2 pt-4 border-t border-neutral-100">
                  {cap.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2 text-xs font-semibold text-neutral-800"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#EC5200] shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 5: MANDATORY TECH STACK & ENGINEERING STANDARDS (PURE WHITE)
      ===================================================================== */}
      <section className="py-20 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Platforms & Tech Strip */}
          <div>
            <div className="text-center max-w-2xl mx-auto mb-8">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#EC5200]">
                Technology &amp; Integrations
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0A0A0A] mt-1.5">
                Powered by Modern, Battle-Tested Platforms
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              {TECH_STACK.map((tech) => (
                <div
                  key={tech.name}
                  className="rounded-2xl bg-neutral-50 border border-neutral-200 hover:border-[#EC5200]/50 p-4 text-center transition-all"
                >
                  <p className="font-display text-sm sm:text-base font-bold text-[#0A0A0A]">
                    {tech.name}
                  </p>
                  <p className="text-[11px] font-semibold text-[#EC5200] mt-0.5">{tech.role}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Mandatory Engineering Standards Box */}
          <div className="rounded-3xl bg-neutral-50 border border-neutral-200 p-7 sm:p-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#EC5200]">
                  Non-Negotiable Quality Standards
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0A0A0A] mt-1.5">
                  Mandatory Details Included in Every M² Website
                </h3>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-[#EC5200]/40 text-xs font-bold text-[#0A0A0A] self-start md:self-auto">
                <ShieldCheck className="w-4 h-4 text-[#EC5200]" />
                Zero Hidden Lock-In
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {MANDATORY_STANDARDS.map((std, i) => (
                <div
                  key={std.title}
                  className="rounded-2xl bg-white border border-neutral-200 border-l-4 border-l-[#EC5200] p-5 shadow-sm"
                >
                  <span className="font-display text-xs font-bold text-[#EC5200]">0{i + 1}</span>
                  <h4 className="font-display text-sm sm:text-base font-bold text-[#0A0A0A] mt-1">
                    {std.title}
                  </h4>
                  <p className="text-xs text-neutral-600 mt-2 leading-relaxed">{std.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 6: SMART PRE-FILLED REQUIREMENTS BUILDER (BY INDUSTRY & BUSINESS CATEGORY)
          + "SEND YOUR REQUIREMENT" FORM
      ===================================================================== */}
      <section
        id="web-requirement-form"
        className="py-20 sm:py-28 bg-neutral-50 border-b border-neutral-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-orange-50 border border-[#EC5200]/40 text-[#EC5200] text-[11px] font-bold uppercase tracking-[0.2em]">
              <Cpu className="w-3.5 h-3.5" />
              <span>Smart Website Requirement Configurator</span>
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#0A0A0A] leading-tight">
              Pre-Filled Requirements for Your <span className="text-[#EC5200]">Industry &amp; Business.</span>
            </h2>
            <p className="text-sm sm:text-base text-neutral-600">
              Select your Industry and Business Category below—we automatically pre-fill the recommended technical features for your sector. Customize any item and send your requirement directly to our web architects.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Live Blueprint Summary Card (Pure White with Orange Top Border) */}
            <div className="lg:col-span-4 rounded-3xl bg-white border border-neutral-200 border-t-4 border-t-[#EC5200] p-7 shadow-lg space-y-6 lg:sticky lg:top-8">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#EC5200]">
                  Live Technical Scope
                </span>
                <h3 className="font-display text-2xl font-bold text-[#0A0A0A] mt-1">
                  Your Website Blueprint
                </h3>
                <p className="text-xs text-neutral-500 mt-1">
                  Auto-calibrated when you change Industry or Business Category.
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-neutral-200">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                    Selected Industry
                  </p>
                  <span className="inline-block mt-1.5 px-3 py-1 rounded-full bg-[#EC5200] text-white text-xs font-bold">
                    {selectedIndustry}
                  </span>
                </div>

                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                    Business Category / Build Type
                  </p>
                  <span className="inline-block mt-1.5 px-3 py-1.5 rounded-xl bg-[#0A0A0A] text-white text-xs font-bold">
                    {selectedCategory}
                  </span>
                </div>

                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                    Pre-Filled Technical Features ({selectedFeatures.length})
                  </p>
                  <ul className="mt-2 space-y-1.5 max-h-48 overflow-y-auto pr-1">
                    {selectedFeatures.length > 0 ? (
                      selectedFeatures.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2 text-xs font-semibold text-neutral-700"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#EC5200] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))
                    ) : (
                      <li className="text-xs text-neutral-400 italic">No features selected yet</li>
                    )}
                  </ul>
                </div>

                <div className="rounded-2xl bg-neutral-50 border border-neutral-200 p-4 space-y-1.5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#EC5200]">
                    Next Step After Submitting
                  </p>
                  <p className="text-xs text-neutral-600 leading-relaxed">
                    Our Solutions Architect reviews your scope and shares a custom sitemap, platform recommendation, and launch timeline within 24 hours.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Interactive Configurator & Contact Form (Pure White Card) */}
            <div className="lg:col-span-8 rounded-3xl bg-white border border-neutral-200 shadow-xl p-6 sm:p-10">
              {reqSubmitted ? (
                <div className="rounded-2xl bg-neutral-50 border border-neutral-200 border-l-4 border-l-[#EC5200] p-7 space-y-4">
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#EC5200]">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Website Requirement Sent Successfully</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#0A0A0A]">
                    Our Web Architects Have Received Your Blueprint!
                  </h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">
                    Thank you, <strong>{reqForm.fullName || 'Partner'}</strong>. We have logged your{' '}
                    <strong>{selectedCategory}</strong> requirement for the{' '}
                    <strong>{selectedIndustry}</strong> sector with{' '}
                    <strong>{selectedFeatures.length} technical features</strong>. Our team will reach out shortly via WhatsApp or Email.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setReqSubmitted(false);
                      setReqForm({
                        fullName: '',
                        brandName: '',
                        email: '',
                        phone: '',
                        currentUrl: '',
                        pageScale: '5 – 12 Pages (Standard Business / Store)',
                        timeline: 'Launch within 2 – 4 Weeks',
                        notes: ''
                      });
                    }}
                    className="px-6 py-2.5 rounded-full bg-[#EC5200] hover:bg-[#FF620F] text-white text-xs font-bold"
                  >
                    Configure Another Website Requirement
                  </button>
                </div>
              ) : (
                <form onSubmit={handleRequirementSubmit} className="space-y-8">
                  {/* STEP 1: SELECT INDUSTRY */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-[0.16em] text-[#0A0A0A] mb-3">
                      1. Select Your Industry *
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                      {INDUSTRIES_LIST.map((ind) => {
                        const active = selectedIndustry === ind.id;
                        return (
                          <button
                            type="button"
                            key={ind.id}
                            onClick={() => handleSelectIndustry(ind.id)}
                            className={`text-left px-4 py-3 rounded-2xl border-2 transition-all flex items-start justify-between gap-2 ${
                              active
                                ? 'bg-orange-50/80 border-[#EC5200] shadow-sm'
                                : 'bg-neutral-50 border-neutral-200 hover:border-[#EC5200]/50'
                            }`}
                          >
                            <div>
                              <p
                                className={`text-xs sm:text-sm font-bold ${
                                  active ? 'text-[#EC5200]' : 'text-[#0A0A0A]'
                                }`}
                              >
                                {ind.label}
                              </p>
                              <p className="text-[10px] text-neutral-500 mt-0.5">{ind.sub}</p>
                            </div>
                            <span
                              className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                                active
                                  ? 'bg-[#EC5200] text-white'
                                  : 'border border-neutral-300 bg-white'
                              }`}
                            >
                              {active && <Check className="w-2.5 h-2.5" />}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* STEP 2: SELECT BUSINESS CATEGORY / WEBSITE TYPE */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-[0.16em] text-[#0A0A0A] mb-3">
                      2. Select Your Business Category / Website Type *
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {BUSINESS_CATEGORIES.map((cat) => {
                        const active = selectedCategory === cat.id;
                        return (
                          <button
                            type="button"
                            key={cat.id}
                            onClick={() => handleSelectCategory(cat.id)}
                            className={`text-left p-4 rounded-2xl border-2 transition-all flex items-start justify-between gap-3 ${
                              active
                                ? 'bg-[#0A0A0A] text-white border-[#EC5200] shadow-md'
                                : 'bg-neutral-50 text-[#0A0A0A] border-neutral-200 hover:border-[#EC5200]/50'
                            }`}
                          >
                            <div>
                              <p className="font-display text-sm font-bold">{cat.short}</p>
                              <p
                                className={`text-[11px] mt-1 leading-snug ${
                                  active ? 'text-neutral-300' : 'text-neutral-500'
                                }`}
                              >
                                {cat.desc}
                              </p>
                            </div>
                            <span
                              className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                                active ? 'bg-[#EC5200] text-white' : 'border border-neutral-300 bg-white'
                              }`}
                            >
                              {active && <Check className="w-3 h-3" />}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* STEP 3: PRE-FILLED REQUIREMENTS CHECKLIST (EDITABLE BY CLIENT) */}
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <label className="text-xs font-bold uppercase tracking-[0.16em] text-[#0A0A0A]">
                        3. Pre-Filled Requirements for {selectedIndustry} *
                      </label>
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#EC5200] bg-orange-50 px-2.5 py-1 rounded-full">
                        <Sparkles className="w-3 h-3" />
                        Auto-Suggested &bull; Click to Customize
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {ALL_FEATURE_REQUIREMENTS.map((feat) => {
                        const checked = selectedFeatures.includes(feat);
                        return (
                          <button
                            type="button"
                            key={feat}
                            onClick={() => toggleFeature(feat)}
                            className={`text-left px-3.5 py-3 rounded-xl border transition-all flex items-start gap-2.5 ${
                              checked
                                ? 'bg-orange-50/70 border-[#EC5200] text-[#0A0A0A]'
                                : 'bg-neutral-50 border-neutral-200 text-neutral-600 hover:border-neutral-300'
                            }`}
                          >
                            <span
                              className={`w-4 h-4 rounded flex items-center justify-center shrink-0 mt-0.5 border ${
                                checked
                                  ? 'bg-[#EC5200] border-[#EC5200] text-white'
                                  : 'bg-white border-neutral-300'
                              }`}
                            >
                              {checked && <Check className="w-3 h-3" />}
                            </span>
                            <span className="text-xs font-semibold leading-snug">{feat}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* STEP 4: CLIENT CONTACT & PROJECT SCOPE */}
                  <div className="pt-5 border-t border-neutral-200 space-y-4">
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0A0A0A]">
                      4. Contact &amp; Launch Details
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={reqForm.fullName}
                          onChange={(e) => setReqForm({ ...reqForm, fullName: e.target.value })}
                          placeholder="Your full name"
                          className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm focus:outline-none focus:border-[#EC5200]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                          Brand / Business Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={reqForm.brandName}
                          onChange={(e) => setReqForm({ ...reqForm, brandName: e.target.value })}
                          placeholder="Company or store name"
                          className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm focus:outline-none focus:border-[#EC5200]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                          Work Email *
                        </label>
                        <input
                          type="email"
                          required
                          value={reqForm.email}
                          onChange={(e) => setReqForm({ ...reqForm, email: e.target.value })}
                          placeholder="you@brand.com"
                          className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm focus:outline-none focus:border-[#EC5200]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                          Phone / WhatsApp *
                        </label>
                        <input
                          type="tel"
                          required
                          value={reqForm.phone}
                          onChange={(e) => setReqForm({ ...reqForm, phone: e.target.value })}
                          placeholder="+91 00000 00000"
                          className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm focus:outline-none focus:border-[#EC5200]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                          Existing URL (Optional)
                        </label>
                        <input
                          type="text"
                          value={reqForm.currentUrl}
                          onChange={(e) => setReqForm({ ...reqForm, currentUrl: e.target.value })}
                          placeholder="www.yourbrand.com"
                          className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm focus:outline-none focus:border-[#EC5200]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                          Estimated Site Scale
                        </label>
                        <select
                          value={reqForm.pageScale}
                          onChange={(e) => setReqForm({ ...reqForm, pageScale: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm focus:outline-none focus:border-[#EC5200]"
                        >
                          <option value="Single High-Converting Landing Page">
                            Single High-Converting Landing Page
                          </option>
                          <option value="5 – 12 Pages (Standard Business / Store)">
                            5 – 12 Pages (Standard Business / Store)
                          </option>
                          <option value="12+ Pages / Large SKU Catalog">
                            12+ Pages / Large SKU Catalog
                          </option>
                          <option value="Full Custom Enterprise Build">
                            Full Custom Enterprise Build
                          </option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                          Target Launch Window
                        </label>
                        <select
                          value={reqForm.timeline}
                          onChange={(e) => setReqForm({ ...reqForm, timeline: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm focus:outline-none focus:border-[#EC5200]"
                        >
                          <option value="Urgent (1 – 2 Weeks)">Urgent (1 – 2 Weeks)</option>
                          <option value="Launch within 2 – 4 Weeks">Launch within 2 – 4 Weeks</option>
                          <option value="1 – 2 Months (Custom Build)">
                            1 – 2 Months (Custom Build)
                          </option>
                          <option value="Exploring & Planning">Exploring &amp; Planning</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                        Additional Vision, Reference Sites or Notes
                      </label>
                      <textarea
                        rows={3}
                        value={reqForm.notes}
                        onChange={(e) => setReqForm({ ...reqForm, notes: e.target.value })}
                        placeholder="Share reference websites you admire, SKU count, or specific integrations needed..."
                        className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm focus:outline-none focus:border-[#EC5200]"
                      />
                    </div>

                    {reqError && (
                      <div className="rounded-xl bg-orange-50 border border-[#EC5200] px-4 py-3 text-xs font-bold text-[#EC5200]">
                        {reqError}
                      </div>
                    )}

                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 py-4 rounded-full bg-[#EC5200] hover:bg-[#FF620F] text-white text-sm font-bold tracking-wide transition-all shadow-lg shadow-[#EC5200]/25"
                    >
                      <Send className="w-4 h-4" />
                      <span>Send Your Requirement</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 7: 5-STEP WEB ENGINEERING WORKFLOW (OBSIDIAN + CRISP WHITE CARDS)
      ===================================================================== */}
      <section className="py-20 bg-[#0A0A0A] text-white border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#EC5200]">
              Structured Engineering Process
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2">
              From First Wireframe to High-Velocity Live Launch
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {DEV_WORKFLOW.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl bg-white text-[#0A0A0A] border border-neutral-200 border-t-4 border-t-[#EC5200] p-6 shadow-lg flex flex-col justify-between"
              >
                <div>
                  <span className="font-display text-xs font-bold text-[#EC5200]">
                    STEP {item.step}
                  </span>
                  <h3 className="font-display text-base font-bold text-[#0A0A0A] mt-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-neutral-600 mt-2 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 8: FAQ ACCORDION (LIGHT CANVAS + PURE WHITE CARDS)
      ===================================================================== */}
      <section className="py-20 bg-neutral-50 border-b border-neutral-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#EC5200]">
              Technical Clarity
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0A0A0A] mt-2">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-2xl border border-neutral-200 bg-white overflow-hidden shadow-sm"
                >
                  <button
                    onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left font-display font-bold text-sm sm:text-base text-[#0A0A0A] hover:text-[#EC5200] transition-colors"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#EC5200] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-5 sm:pb-6 text-sm text-neutral-600 leading-relaxed border-t border-neutral-100 pt-4">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 9: CLOSING BRAND ORANGE CTA BANNER (PURE WHITE SURROUND)
      ===================================================================== */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-br from-[#EC5200] to-orange-700 p-8 sm:p-14 text-center space-y-5 shadow-2xl">
            <span className="inline-block px-3.5 py-1 rounded-full bg-white/15 text-white text-[11px] font-bold uppercase tracking-[0.22em]">
              Msquaremedia Web Architecture
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-white max-w-3xl mx-auto leading-tight">
              Ready to Turn Your Website Into Your Highest-Converting Asset?
            </h2>
            <p className="text-sm sm:text-base text-white/90 max-w-xl mx-auto leading-relaxed">
              Select your industry and business category above to receive a tailored sitemap, platform blueprint, and execution timeline from our engineering desk.
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-3">
              <button
                onClick={() => scrollToSection('web-requirement-form')}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white hover:bg-neutral-100 text-[#0A0A0A] text-xs sm:text-sm font-bold tracking-wide transition-all shadow-xl"
              >
                <Rocket className="w-4 h-4 text-[#EC5200]" />
                <span>Send Your Requirement</span>
              </button>
              <button
                onClick={() => scrollToSection('website-showcase')}
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-white/15 hover:bg-white/25 text-white text-xs sm:text-sm font-bold tracking-wide transition-all"
              >
                <Layers className="w-4 h-4" />
                <span>View Website Showcase</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          WEBSITE PORTFOLIO INSPECTION LIGHTBOX MODAL (PURE WHITE)
      ===================================================================== */}
      {lightboxSite && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxSite(null)}
        >
          <div
            className="bg-white text-[#0A0A0A] rounded-3xl max-w-3xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-neutral-200 p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-[#EC5200] text-white text-[10px] font-bold uppercase tracking-wider">
                    {lightboxSite.industry}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-neutral-100 text-neutral-700 text-[10px] font-bold uppercase tracking-wider">
                    {lightboxSite.platform}
                  </span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0A0A0A] mt-2">
                  {lightboxSite.title}
                </h3>
                <p className="text-xs font-mono text-neutral-500 mt-0.5">
                  {lightboxSite.url} &bull; {lightboxSite.lighthouse}
                </p>
              </div>
              <button
                onClick={() => setLightboxSite(null)}
                className="w-9 h-9 rounded-full bg-neutral-100 hover:bg-neutral-200 text-[#0A0A0A] flex items-center justify-center shrink-0"
                aria-label="Close Website Preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Browser Framed Preview Image */}
            <div className="rounded-2xl overflow-hidden border border-neutral-200 mb-6">
              <div className="px-4 py-2.5 bg-neutral-100 border-b border-neutral-200 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#EC5200]" />
                <span className="w-2.5 h-2.5 rounded-full bg-neutral-300" />
                <span className="w-2.5 h-2.5 rounded-full bg-neutral-300" />
                <span className="ml-2 text-[11px] font-mono text-neutral-500">
                  https://{lightboxSite.url}
                </span>
              </div>
              <img
                src={lightboxSite.image}
                onError={(e) => {
                  e.currentTarget.src = lightboxSite.fallback;
                }}
                alt={lightboxSite.title}
                className="w-full h-64 sm:h-80 object-cover"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
              <div className="rounded-2xl bg-orange-50 border border-[#EC5200]/30 p-4 text-center">
                <p className="font-display text-lg font-bold text-[#EC5200]">
                  {lightboxSite.metric}
                </p>
                <p className="text-[10px] uppercase font-bold text-neutral-600 mt-0.5">
                  Commercial Lift
                </p>
              </div>
              <div className="rounded-2xl bg-neutral-50 border border-neutral-200 p-4 text-center">
                <p className="font-display text-lg font-bold text-[#0A0A0A]">
                  {lightboxSite.loadTime}
                </p>
                <p className="text-[10px] uppercase font-bold text-neutral-600 mt-0.5">
                  Mobile Speed
                </p>
              </div>
              <div className="rounded-2xl bg-neutral-50 border border-neutral-200 p-4 text-center">
                <p className="font-display text-lg font-bold text-[#0A0A0A]">
                  {lightboxSite.lighthouse.split(' ')[0]}
                </p>
                <p className="text-[10px] uppercase font-bold text-neutral-600 mt-0.5">
                  Lighthouse Score
                </p>
              </div>
            </div>

            <p className="text-sm text-neutral-700 leading-relaxed mb-5">{lightboxSite.summary}</p>

            <div className="rounded-2xl bg-neutral-50 border border-neutral-200 border-l-4 border-l-[#EC5200] p-5 mb-6">
              <p className="text-xs font-bold uppercase tracking-wider text-[#EC5200] mb-2.5">
                Key Engineering &amp; Conversion Highlights
              </p>
              <ul className="space-y-2">
                {lightboxSite.highlights.map((hl) => (
                  <li
                    key={hl}
                    className="flex items-start gap-2 text-xs sm:text-sm font-semibold text-[#0A0A0A]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#EC5200] shrink-0 mt-0.5" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap justify-end gap-3 pt-4 border-t border-neutral-200">
              <button
                onClick={() => setLightboxSite(null)}
                className="px-5 py-2.5 rounded-full border border-neutral-300 text-xs font-bold text-[#0A0A0A]"
              >
                Close Preview
              </button>
              <button
                onClick={() => handleBuildSimilar(lightboxSite)}
                className="px-6 py-2.5 rounded-full bg-[#EC5200] hover:bg-[#FF620F] text-white text-xs font-bold shadow-md shadow-[#EC5200]/25"
              >
                Build a Similar Website &rarr;
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}