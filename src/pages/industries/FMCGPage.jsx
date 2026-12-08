import React, { useState } from 'react';
import {
  ShoppingCart,
  Sparkles,
  Megaphone,
  Lightbulb,
  ClipboardCheck,
  TrendingUp,
  Package,
  Store,
  Zap,
  Users,
  Search,
  Video,
  CheckCircle2,
  Check,
  ArrowRight,
  ArrowDownRight,
  Send,
  ChevronDown,
  ShieldCheck,
  Repeat,
  Layers,
  Flame,
  ShoppingBag,
  BarChart3,
  Clock,
  Award,
  Target,
  Globe
} from 'lucide-react';

// ============================================================================
// DATA MODELS — MSQUAREMEDIA FMCG INDUSTRY PAGE (ZERO PRICING)
// ============================================================================

const FMCG_BENCHMARKS = [
  {
    value: '320%+',
    label: 'Online Discovery & Search Lift',
    sub: 'Capturing high-intent household shoppers across Google Search, Instagram Reels, and marketplace queries.',
    iconKey: 'search'
  },
  {
    value: '4.6x',
    label: 'Festive & Launch Reach Velocity',
    sub: 'Coordinated regional creator tastings, topical meme waves, and high-frequency short-form video drops.',
    iconKey: 'flame'
  },
  {
    value: '360°',
    label: 'Shelf-to-Screen Consistency',
    sub: 'Uniting retail packaging architecture, quick-commerce thumbnails, D2C storefronts, and paid acquisition.',
    iconKey: 'package'
  }
];

// Mandatory FMCG Sub-Categories We Scale
const FMCG_SUBCATEGORIES = [
  {
    id: 'packaged-food',
    title: 'Packaged Food & Snacks',
    examples: 'Namkeen, Healthy Munchies, Ready-to-Eat, Biscuits & Staples',
    focus: 'Craving-led macro Reels, impulse-buy quick-commerce visuals & regional meme waves.'
  },
  {
    id: 'beverages-dairy',
    title: 'Beverages, Tea, Coffee & Dairy',
    examples: 'Cold Brews, Functional Drinks, Masala Chai, Ghee & Artisanal Dairy',
    focus: 'Morning ritual storytelling, creator taste-tests & hyper-local city dominance.'
  },
  {
    id: 'personal-care',
    title: 'Personal Care & Wellness',
    examples: 'Skincare, Haircare, Ayurveda, Herbal & Daily Hygiene',
    focus: 'Ingredient authority, dermatologist/creator UGC proof & high-CVR Shopify funnels.'
  },
  {
    id: 'agro-organic',
    title: 'Agro, Spices & Oils',
    examples: 'Cold-Pressed Oils, Pure Spices, Organic Flours & Farm Staples',
    focus: 'Purity-first brand trust, festive kitchen calendars & dealer/distributor credibility.'
  },
  {
    id: 'home-care',
    title: 'Home Care & Household Essentials',
    examples: 'Eco-Cleaners, Detergents, Fragrances & Daily Utility Goods',
    focus: 'Before-after demo Reels, marketplace A+ imagery & subscription retention flows.'
  },
  {
    id: 'confectionery',
    title: 'Confectionery & Festive Gifting',
    examples: 'Artisanal Sweets, Chocolates, Dry Fruits & Festive Hampers',
    focus: 'Seasonal pre-order campaigns, luxury unboxing shoots & corporate gifting leads.'
  }
];

// Integrated Msquaremedia FMCG Services Matrix (Mandatory Sector Execution Pillars)
const FMCG_SERVICES_MATRIX = [
  {
    id: 'packaging-identity',
    num: '01',
    title: 'Packaging & Retail Brand Identity',
    tag: 'Win The 3-Second Shelf Scan',
    iconKey: 'package',
    summary:
      'In both physical supermarket aisles and 10-minute quick-commerce apps, packaging is your #1 salesperson. We design unmistakable pouch, bottle, and carton systems built to pop on shelves and thumbnails alike.',
    deliverables: [
      'Retail-Ready Packaging Design & Structural Dielines',
      'Quick-Commerce Thumbnail Pop & Variant Color Coding',
      'Complete Brand Books & Distributor Pitch Collateral'
    ]
  },
  {
    id: 'influencer-regional',
    num: '02',
    title: 'Influencer & Regional Creator Waves',
    tag: 'Household Trust at Scale',
    iconKey: 'users',
    summary:
      'FMCG purchases rely heavily on everyday peer validation. We orchestrate vetted home-chefs, moms, fitness creators, and regional vernacular influencers to trigger rapid trial and store demand.',
    deliverables: [
      'Vernacular & Pan-India Nano, Micro & Macro Seeding',
      'Recipe Integration, Unboxing & Taste-Test Reels',
      'Paid Ad Whitelisting for Winning Creator Videos'
    ]
  },
  {
    id: 'social-meme',
    num: '03',
    title: 'Social Media, Memes & Festive Drops',
    tag: 'Daily Top-of-Mind Recall',
    iconKey: 'flame',
    summary:
      'Fast-moving goods must stay culturally alive every week. We pair festive campaign calendars with witty moment-marketing memes and relatable snack/lifestyle Reels that audiences forward to group chats.',
    deliverables: [
      'Monthly Festive, Informative & Cultural Content Calendars',
      'Real-Time Moment Marketing & Viral Meme Seeding',
      'Active Community Banter & Consumer Query Care'
    ]
  },
  {
    id: 'shoots-ai-video',
    num: '04',
    title: 'Concept Shoots & AI Product Reels',
    tag: 'Appetite & Sensory Appeal',
    iconKey: 'video',
    summary:
      'Whether capturing slow-motion pours in our studio or generating surreal AI ingredient-splash Reels, we build sensory visual libraries that make consumers crave your product immediately.',
    deliverables: [
      'Macro Tabletop Photography & E-Commerce Packshots',
      'AI-Generated Product Reels & Seasonal Scene Variations',
      'Photorealistic 3D Digital Mockups for New SKUs'
    ]
  },
  {
    id: 'seo-marketplace',
    num: '05',
    title: 'FMCG SEO & Marketplace Dominance',
    tag: 'Search & Quick-Commerce Ready',
    iconKey: 'search',
    summary:
      'Capture buyers actively searching for healthier, purer, or better everyday alternatives across Google, Amazon, Flipkart, Blinkit, Zepto, and Swiggy Instamart.',
    deliverables: [
      'Commercial Category & Ingredient Keyword Architecture',
      'A+ Marketplace Content & Search-Optimized Listings',
      'Local Store Locator & B2B Distributor SEO Pages'
    ]
  },
  {
    id: 'performance-d2c',
    num: '06',
    title: 'Performance Ads & D2C Conversion',
    tag: 'Trial to Repeat Loyalty',
    iconKey: 'trending',
    summary:
      'Drive profitable trial packs, festive combo bundles, and repeat subscriptions via Meta Advantage+, Google Shopping, CRO-tuned storefronts, and WhatsApp reorder reminders.',
    deliverables: [
      'Meta Advantage+, Google PMax & Shopping Campaigns',
      'High-AOV Combo Bundling & Prepaid UPI Nudges',
      'Server-Side CAPI Tracking & WhatsApp Reorder Flows'
    ]
  }
];

// FMCG Launch-to-Loyalty 4-Step Execution Framework
const FMCG_MOMENTUM_STEPS = [
  {
    step: '01',
    title: 'Shelf & Thumbnail Readiness',
    desc: 'Auditing your packaging hierarchy, SKU visuals, and marketplace listings so your product wins the split-second glance.'
  },
  {
    step: '02',
    title: 'Cultural & Creator Ignition',
    desc: 'Launching synchronized regional creators, meme drops, and high-retention product Reels to ignite widespread awareness.'
  },
  {
    step: '03',
    title: 'Omnichannel Demand Capture',
    desc: 'Converting buzz into real sales across D2C websites, Amazon/Quick-Commerce apps, WhatsApp orders, and retail stores.'
  },
  {
    step: '04',
    title: 'Retention & Household Habit',
    desc: 'Compounding LTV through festive campaigns, combo bundles, community storytelling, and automated reorder nudges.'
  }
];

const DISTRIBUTION_CHANNELS = [
  'D2C Website (Shopify / Woo)',
  'Quick-Commerce (Blinkit / Zepto / Instamart)',
  'Marketplaces (Amazon / Flipkart)',
  'General Trade & Kirana Retail',
  'Modern Trade & Supermarkets',
  'B2B Distributors & Exports'
];

const FAQ_ITEMS = [
  {
    q: 'Can Msquaremedia help both newly launching FMCG startups and legacy retail brands?',
    a: 'Yes. For emerging FMCG startups, we build foundational packaging design, D2C storefronts, creator trial campaigns, and quick-commerce readiness. For established heritage brands, we modernize digital presence, run festive and meme recall campaigns, and capture younger household buyers.'
  },
  {
    q: 'How does digital marketing help an FMCG brand that primarily sells through offline retail stores?',
    a: 'Offline distribution fails without consumer pull. Hyper-local Instagram Reels, regional vernacular influencers, Google Local SEO, and festive brand campaigns create strong neighborhood familiarity—so when shoppers walk into a supermarket or kirana store, they actively ask for your brand by name.'
  },
  {
    q: 'Do you produce the actual FMCG product photography, packaging visuals, and Reels in-house?',
    a: '100%. Our in-house studio handles packaging design, 3D digital mockups, tabletop concept shoots, AI-generated ingredient Reels, and high-retention video editing—ensuring fast turnaround for seasonal and festive drops.'
  },
  {
    q: 'How do you handle the low margins and high competition typical in FMCG paid advertising?',
    a: 'We focus relentlessly on unit economics: bundling trial kits to lift Average Order Value (AOV), pushing prepaid checkouts to minimize RTO, deploying creator UGC ads for lower CPMs, and pairing paid traffic with compounding SEO and WhatsApp repeat-order flows.'
  }
];

// ============================================================================
// CUSTOM ARCHITECTURAL VISUAL 1 (FOR SCREENSHOT 1 RIGHT PANEL: "#We Love Problems")
// Faithfully recreates the bold obsidian "#We Love Problems" block in M² Theme
// ============================================================================

const WeLoveProblemsHeroBox = ({ onTriggerContact }) => (
  <div className="relative rounded-3xl bg-[#000000] border-2 border-[#EC5200]/55 p-8 sm:p-10 shadow-2xl overflow-hidden flex flex-col justify-between min-h-[340px] sm:min-h-[390px]">
    {/* Subtle Orange Glow & Blueprint Grid */}
    <div className="pointer-events-none absolute -top-20 -right-20 w-64 h-64 rounded-full bg-[#EC5200]/25 blur-3xl" />
    <div
      className="pointer-events-none absolute inset-0 opacity-[0.06]"
      style={{
        backgroundImage:
          'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
        backgroundSize: '32px 32px'
      }}
    />

    {/* Top Studio Tag */}
    <div className="relative z-10 flex items-center justify-between pb-4 border-b border-white/10">
      <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#EC5200]">
        Msquaremedia FMCG Ethos
      </span>
      <span className="px-2.5 py-1 rounded-full bg-white/10 text-white text-[10px] font-bold uppercase tracking-wider">
        Shelf &rarr; Cart
      </span>
    </div>

    {/* Signature "#We Love Problems" Typography Matching Screenshot 1 */}
    <div className="relative z-10 my-8 flex items-center justify-center">
      <div className="inline-flex items-center gap-3 sm:gap-4 select-none">
        <span className="font-display text-7xl sm:text-8xl lg:text-[96px] font-bold text-[#EC5200] leading-none">
          #
        </span>
        <div className="leading-[0.95] text-left">
          <span className="block font-display text-4xl sm:text-5xl lg:text-[54px] font-medium text-white tracking-tight">
            We Love
          </span>
          <span className="block font-display text-4xl sm:text-5xl lg:text-[54px] font-bold text-[#EC5200] tracking-tight mt-1">
            Problems
          </span>
        </div>
      </div>
    </div>

    {/* Bottom FMCG Problems Solved Pills */}
    <div className="relative z-10 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
      <div className="flex flex-wrap gap-1.5">
        <span className="px-2.5 py-1 rounded-full bg-white text-[#0A0A0A] text-[10px] font-bold">
          Low Shelf Recall
        </span>
        <span className="px-2.5 py-1 rounded-full bg-white/10 text-neutral-200 text-[10px] font-bold">
          High Ad CAC
        </span>
        <span className="px-2.5 py-1 rounded-full bg-white/10 text-neutral-200 text-[10px] font-bold">
          Slow Repeat Orders
        </span>
      </div>
      <button
        type="button"
        onClick={onTriggerContact}
        className="text-[11px] font-bold text-[#EC5200] hover:text-white transition-colors"
      >
        Solve Mine &rarr;
      </button>
    </div>
  </div>
);

// ============================================================================
// CUSTOM ARCHITECTURAL VISUAL 2 (FOR SCREENSHOT 2: "CREATIVITY THAT MOVES MARKETS")
// Re-imagines the Cart + Revenue Coin + Megaphone + Idea Bulb + Checklist Cycle in M² Palette
// ============================================================================

const FmcgMarketEngineVisual = () => (
  <div className="rounded-3xl bg-white text-[#0A0A0A] border-2 border-neutral-200 p-6 sm:p-8 shadow-2xl relative overflow-hidden">
    {/* Subtle Orange Corner Accent */}
    <div className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-[#EC5200]/10 blur-2xl" />

    <div className="relative z-10 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-neutral-200">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#EC5200]">
            M² FMCG Velocity Loop
          </p>
          <p className="font-display text-base font-bold text-[#0A0A0A] mt-0.5">
            Idea &rarr; Buzz &rarr; Full Shopping Carts
          </p>
        </div>
        <span className="w-10 h-10 rounded-xl bg-[#EC5200] text-white flex items-center justify-center shadow-md shadow-[#EC5200]/25">
          <ShoppingCart className="w-5 h-5" />
        </span>
      </div>

      {/* 4-Node Visual Cycle Echoing Screenshot 2 Icons */}
      <div className="grid grid-cols-2 gap-3.5">
        <div className="rounded-2xl bg-neutral-50 border border-neutral-200 p-4 space-y-2">
          <div className="w-9 h-9 rounded-xl bg-orange-50 text-[#EC5200] flex items-center justify-center">
            <Lightbulb className="w-5 h-5" />
          </div>
          <p className="font-display text-sm font-bold text-[#0A0A0A]">Breakthrough Ideas</p>
          <p className="text-[11px] text-neutral-600 leading-snug">
            Packaging, festive hooks &amp; cultural storytelling built for shelf pop.
          </p>
        </div>

        <div className="rounded-2xl bg-neutral-50 border border-neutral-200 p-4 space-y-2">
          <div className="w-9 h-9 rounded-xl bg-[#EC5200] text-white flex items-center justify-center">
            <Megaphone className="w-5 h-5" />
          </div>
          <p className="font-display text-sm font-bold text-[#0A0A0A]">Creator &amp; Ad Reach</p>
          <p className="text-[11px] text-neutral-600 leading-snug">
            Influencer waves, meme seeding &amp; precision Meta/Google campaigns.
          </p>
        </div>

        <div className="rounded-2xl bg-neutral-50 border border-neutral-200 p-4 space-y-2">
          <div className="w-9 h-9 rounded-xl bg-[#0A0A0A] text-white flex items-center justify-center">
            <ClipboardCheck className="w-5 h-5" />
          </div>
          <p className="font-display text-sm font-bold text-[#0A0A0A]">Data-Backed SEO</p>
          <p className="text-[11px] text-neutral-600 leading-snug">
            Ranking top for high-intent consumer &amp; distributor searches.
          </p>
        </div>

        <div className="rounded-2xl bg-[#0A0A0A] text-white border-2 border-[#EC5200] p-4 space-y-2 shadow-lg">
          <div className="w-9 h-9 rounded-xl bg-[#EC5200] text-white flex items-center justify-center">
            <ShoppingBag className="w-5 h-5" />
          </div>
          <p className="font-display text-sm font-bold text-white">Consistent Carts</p>
          <p className="text-[11px] text-neutral-300 leading-snug">
            Turning transient awareness into repeat household purchases.
          </p>
        </div>
      </div>

      {/* Bottom Momentum Bar */}
      <div className="rounded-2xl bg-orange-50 border border-[#EC5200]/35 px-4 py-3.5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <Clock className="w-4 h-4 text-[#EC5200] shrink-0" />
          <span className="text-xs font-bold text-[#0A0A0A]">
            Built for Fast-Moving Agility &amp; Long-Term Loyalty
          </span>
        </div>
        <span className="text-[10px] font-bold uppercase tracking-wider text-[#EC5200] shrink-0">
          M² FMCG
        </span>
      </div>
    </div>
  </div>
);

// ============================================================================
// CUSTOM ARCHITECTURAL VISUAL 3 (FOR SCREENSHOT 4: "WHAT DRIVES OUR FMCG GROWTH STRATEGY?")
// Re-imagines the Rising Growth Arrow + Shopping Bags + Digital Storefront in M² Palette
// ============================================================================

const FmcgGrowthTrajectoryVisual = () => (
  <div className="rounded-3xl bg-white text-[#0A0A0A] border-2 border-neutral-200 p-6 sm:p-8 shadow-2xl relative overflow-hidden">
    <div className="space-y-5">
      {/* Top Bar */}
      <div className="flex items-center justify-between pb-3.5 border-b border-neutral-200">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#EC5200]">
            FMCG Marketplace Scale
          </span>
          <p className="font-display text-base font-bold text-[#0A0A0A] mt-0.5">
            Visibility &rarr; Trial &rarr; Category Leadership
          </p>
        </div>
        <span className="px-3 py-1 rounded-full bg-[#EC5200] text-white text-[10px] font-bold uppercase tracking-wider">
          +320% Lift
        </span>
      </div>

      {/* Rising Growth Arrow Graph Inside Clean Dark Frame */}
      <div className="rounded-2xl bg-[#0A0A0A] p-5 text-white relative overflow-hidden">
        <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider mb-3">
          <span className="text-neutral-400">Consumer Demand Velocity</span>
          <span className="text-[#EC5200]">D2C + Retail + Quick-Com</span>
        </div>

        <svg className="w-full h-36" viewBox="0 0 360 120" fill="none">
          <line x1="0" y1="30" x2="360" y2="30" stroke="rgba(255,255,255,0.08)" strokeDasharray="4 4" />
          <line x1="0" y1="70" x2="360" y2="70" stroke="rgba(255,255,255,0.08)" strokeDasharray="4 4" />
          <line x1="0" y1="108" x2="360" y2="108" stroke="rgba(255,255,255,0.08)" strokeDasharray="4 4" />

          {/* Area Fill */}
          <path
            d="M16 104 L95 72 L162 84 L242 42 L336 16 L336 114 L16 114 Z"
            fill="url(#fmcgOrangeArea)"
          />

          {/* Bold Brand Orange Rising Arrow Path */}
          <path
            d="M16 104 L95 72 L162 84 L242 42 L336 16"
            stroke="#EC5200"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polygon points="344,12 325,11 335,28" fill="#EC5200" />

          {/* Stage Dots */}
          <circle cx="95" cy="72" r="4.5" fill="#FFFFFF" stroke="#EC5200" strokeWidth="2.5" />
          <circle cx="162" cy="84" r="4.5" fill="#FFFFFF" stroke="#EC5200" strokeWidth="2.5" />
          <circle cx="242" cy="42" r="4.5" fill="#FFFFFF" stroke="#EC5200" strokeWidth="2.5" />

          <defs>
            <linearGradient id="fmcgOrangeArea" x1="180" y1="16" x2="180" y2="114" gradientUnits="userSpaceOnUse">
              <stop stopColor="#EC5200" stopOpacity="0.42" />
              <stop offset="1" stopColor="#EC5200" stopOpacity="0.02" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Bottom 3 FMCG Conversion Drivers */}
      <div className="grid grid-cols-3 gap-2.5">
        <div className="rounded-xl bg-neutral-50 border border-neutral-200 p-3 text-center">
          <ShoppingBag className="w-4 h-4 text-[#EC5200] mx-auto mb-1" />
          <p className="font-display text-xs font-bold text-[#0A0A0A]">High-Intent SEO</p>
          <p className="text-[10px] text-neutral-500">Organic Pull</p>
        </div>
        <div className="rounded-xl bg-neutral-50 border border-neutral-200 p-3 text-center">
          <Store className="w-4 h-4 text-[#EC5200] mx-auto mb-1" />
          <p className="font-display text-xs font-bold text-[#0A0A0A]">Marketplace</p>
          <p className="text-[10px] text-neutral-500">Shelf Pop</p>
        </div>
        <div className="rounded-xl bg-orange-50 border border-[#EC5200]/35 p-3 text-center">
          <Repeat className="w-4 h-4 text-[#EC5200] mx-auto mb-1" />
          <p className="font-display text-xs font-bold text-[#0A0A0A]">Repeat Buyers</p>
          <p className="text-[10px] text-[#EC5200] font-bold">Habit Loop</p>
        </div>
      </div>
    </div>
  </div>
);

// ============================================================================
// MAIN APPLICATION — MSQUAREMEDIA FMCG INDUSTRY PAGE
// ============================================================================

export default function FMCGPage() {
  // Interactive FMCG Service Spotlight State
  const [activeServiceId, setActiveServiceId] = useState('packaging-identity');

  // Interactive FMCG Consultation Form State
  const [selectedSubcategory, setSelectedSubcategory] = useState('Packaged Food & Snacks');
  const [selectedChannels, setSelectedChannels] = useState([
    'D2C Website (Shopify / Woo)',
    'Quick-Commerce (Blinkit / Zepto / Instamart)'
  ]);
  const [selectedServices, setSelectedServices] = useState([
    'Packaging & Retail Brand Identity',
    'Influencer & Regional Creator Waves',
    'Performance Ads & D2C Conversion'
  ]);
  const [formState, setFormState] = useState({
    fullName: '',
    brandName: '',
    email: '',
    phone: '',
    skuRange: '5 – 20 SKUs (Growing Range)',
    goal: 'Scale Consumer Demand & Repeat Orders',
    notes: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  // FAQ State
  const [openFaqIdx, setOpenFaqIdx] = useState(0);

  // Smooth scroll helper
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Toggle distribution channel
  const toggleChannel = (ch) => {
    setSelectedChannels((prev) =>
      prev.includes(ch) ? prev.filter((item) => item !== ch) : [...prev, ch]
    );
  };

  // Toggle FMCG service in form
  const toggleFormService = (title) => {
    setSelectedServices((prev) =>
      prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title]
    );
  };

  // Prefill & jump to FMCG brief form
  const jumpToFmcgBrief = (serviceTitle = '', subcat = '') => {
    if (serviceTitle && !selectedServices.includes(serviceTitle)) {
      setSelectedServices((prev) => [...prev, serviceTitle]);
    }
    if (subcat) {
      setSelectedSubcategory(subcat);
    }
    setFormSubmitted(false);
    scrollToSection('fmcg-consultation-form');
  };

  // Submit handler
  const handleFormSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  const activeServiceObj =
    FMCG_SERVICES_MATRIX.find((s) => s.id === activeServiceId) || FMCG_SERVICES_MATRIX[0];

  // Icon helper
  const renderIcon = (key, cls = 'w-5 h-5') => {
    switch (key) {
      case 'search':
        return <Search className={cls} />;
      case 'flame':
        return <Flame className={cls} />;
      case 'package':
        return <Package className={cls} />;
      case 'users':
        return <Users className={cls} />;
      case 'video':
        return <Video className={cls} />;
      case 'trending':
        return <TrendingUp className={cls} />;
      default:
        return <Sparkles className={cls} />;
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
        @keyframes m2Marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .m2-marquee {
          display: flex;
          width: max-content;
          animation: m2Marquee 32s linear infinite;
        }
        .m2-marquee:hover {
          animation-play-state: paused;
        }
        /* Signature Layered Offset CTA Button Matching Reference Screenshots in M² Palette */
        .m2-layered-btn {
          box-shadow: 5px 5px 0px #0A0A0A, 9px 9px 0px rgba(236, 82, 0, 0.35);
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .m2-layered-btn:hover {
          transform: translate(-2px, -2px);
          box-shadow: 7px 7px 0px #0A0A0A, 11px 11px 0px rgba(236, 82, 0, 0.5);
        }
        .m2-layered-btn-dark {
          box-shadow: 5px 5px 0px #FFFFFF, 9px 9px 0px rgba(255, 255, 255, 0.22);
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .m2-layered-btn-dark:hover {
          transform: translate(-2px, -2px);
          box-shadow: 7px 7px 0px #FFFFFF, 11px 11px 0px rgba(255, 255, 255, 0.35);
        }
      `}</style>

      {/* =====================================================================
          SECTION 1: UPPER EXECUTIVE HERO — "WHERE CONSUMER DEMAND MEETS DIGITAL STRATEGY"
          Directly mirrors Screenshot 1 (image_d5faa0.png) in Msquaremedia's Upper Theme:
          Obsidian #0A0A0A + Brand Orange #EC5200 Glow + "#We Love Problems" Right Box
      ===================================================================== */}
      <section className="relative overflow-hidden bg-[#0A0A0A] border-b border-neutral-800">
        <div className="pointer-events-none absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#EC5200] via-orange-400 to-[#EC5200]" />
        <div className="pointer-events-none absolute -top-24 right-0 w-[560px] h-[560px] rounded-full bg-[#EC5200]/25 blur-[130px]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Exact Copy Flow from Screenshot 1 (Adapted for Msquaremedia) */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#EC5200]/45 bg-[#EC5200]/15 text-[#EC5200] text-[11px] font-bold uppercase tracking-[0.18em]">
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Industries We Scale &bull; FMCG Sector</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.06]">
                Where Consumer Demand Meets{' '}
                <span className="text-[#EC5200]">Digital Strategy</span>
              </h1>

              <p className="text-base sm:text-lg text-neutral-300 max-w-2xl leading-relaxed">
                At <strong className="text-white">Msquaremedia</strong>, we blend strategic thinking with digital expertise to turn visibility into lasting consumer connection. The fast-paced FMCG sector demands agility, creativity, and measurable results—and that&rsquo;s exactly what we deliver. Whether working with emerging startups or established household brands, we help you capture market share and accelerate growth.
              </p>

              {/* Exact "CONTACT US" Layered CTA + Quick Scroll */}
              <div className="flex flex-wrap items-center gap-4 pt-3">
                <button
                  type="button"
                  onClick={() => scrollToSection('fmcg-consultation-form')}
                  className="m2-layered-btn-dark inline-flex items-center gap-2.5 px-9 py-4 rounded-xl bg-[#EC5200] hover:bg-[#FF620F] text-white font-display text-xs sm:text-sm font-bold uppercase tracking-[0.16em]"
                >
                  <span>CONTACT US</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('fmcg-services-ecosystem')}
                  className="inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-white hover:bg-neutral-100 text-[#0A0A0A] text-xs sm:text-sm font-bold tracking-wide transition-all"
                >
                  <span>Explore FMCG Services</span>
                  <ArrowDownRight className="w-4 h-4 text-[#EC5200]" />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-5 border-t border-white/10 text-xs font-semibold text-neutral-300">
                <span className="inline-flex items-center gap-1.5">
                  <Package className="w-4 h-4 text-[#EC5200]" />
                  Packaging to Quick-Commerce
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-[#EC5200]" />
                  Regional Creator Seeding
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <TrendingUp className="w-4 h-4 text-[#EC5200]" />
                  D2C + Retail Pull Marketing
                </span>
              </div>
            </div>

            {/* Right "#We Love Problems" Bold Visual Box Matching Screenshot 1 */}
            <div className="lg:col-span-5">
              <WeLoveProblemsHeroBox
                onTriggerContact={() => scrollToSection('fmcg-consultation-form')}
              />
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SIGNATURE BRAND ORANGE MARQUEE TICKER (FMCG FOCUS)
      ===================================================================== */}
      <div className="bg-[#EC5200] text-white py-3.5 overflow-hidden border-y border-orange-500/40">
        <div className="m2-marquee flex items-center gap-8 text-xs font-bold uppercase tracking-[0.2em]">
          <span>FMCG Brand Strategy</span>
          <span>&bull;</span>
          <span>Packaging &amp; Shelf Pop</span>
          <span>&bull;</span>
          <span>Quick-Commerce Growth</span>
          <span>&bull;</span>
          <span>Regional Influencer Waves</span>
          <span>&bull;</span>
          <span>Festive &amp; Meme Campaigns</span>
          <span>&bull;</span>
          <span>FMCG SEO &amp; Performance Ads</span>
          <span>&bull;</span>
          <span>FMCG Brand Strategy</span>
          <span>&bull;</span>
          <span>Packaging &amp; Shelf Pop</span>
          <span>&bull;</span>
          <span>Quick-Commerce Growth</span>
          <span>&bull;</span>
          <span>Regional Influencer Waves</span>
          <span>&bull;</span>
          <span>Festive &amp; Meme Campaigns</span>
          <span>&bull;</span>
          <span>FMCG SEO &amp; Performance Ads</span>
          <span>&bull;</span>
        </div>
      </div>

      {/* =====================================================================
          SECTION 2: FMCG IMPACT BENCHMARKS STRIP (PURE WHITE)
      ===================================================================== */}
      <section className="py-16 sm:py-20 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FMCG_BENCHMARKS.map((item) => (
              <div
                key={item.label}
                className="rounded-3xl bg-white border border-neutral-200 border-t-4 border-t-[#EC5200] p-7 shadow-md hover:shadow-lg transition-all space-y-4"
              >
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-2xl bg-orange-50 border border-[#EC5200]/25 flex items-center justify-center text-[#EC5200]">
                    {renderIcon(item.iconKey, 'w-5 h-5')}
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400">
                    M² FMCG Impact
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
          SECTION 3: "CREATIVITY THAT MOVES MARKETS, STRATEGIES THAT DELIVER GROWTH"
          Directly mirrors Screenshot 2 (image_d5fac6.jpg) — Visual Left, Narrative & CTA Right
      ===================================================================== */}
      <section className="py-20 sm:py-28 bg-neutral-50 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left Pure White FMCG Engine Visual (Echoing Screenshot 2 Visual) */}
            <div className="lg:col-span-5">
              <FmcgMarketEngineVisual />
            </div>

            {/* Right Exact Narrative Flow from Screenshot 2 (Rebranded to Msquaremedia) */}
            <div className="lg:col-span-7 space-y-6">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.22em] text-[#EC5200]">
                Built for Fast-Moving Brands
              </span>

              <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#0A0A0A] leading-[1.08]">
                Creativity That Moves Markets, Strategies That Deliver Growth
              </h2>

              <div className="h-0.5 w-full bg-gradient-to-r from-[#EC5200] via-neutral-300 to-transparent" />

              <div className="space-y-4 text-sm sm:text-base text-neutral-600 leading-relaxed">
                <p>
                  At <strong className="text-[#0A0A0A]">Msquaremedia</strong>, we understand that breakthrough creativity must be backed by strategic precision and measurable outcomes to truly transform your FMCG brand. As a results-focused FMCG marketing agency, our approach seamlessly blends innovative thinking with data-driven execution, ensuring every campaign creates meaningful impact in today&rsquo;s competitive marketplace.
                </p>
                <p>
                  Choosing <strong className="text-[#0A0A0A]">Msquaremedia</strong> means partnering with an agency that develops strategies with clear intent—transforming concepts into campaigns that authentically connect, deeply engage, and consistently convert. We don&rsquo;t just create temporary buzz; we build sustainable momentum for your brand&rsquo;s long-term growth. Whether you need dynamic influencer partnerships, targeted digital campaigns, or comprehensive SEO optimisation, we deliver integrated marketing solutions that drive real results and accelerate your path to market leadership.
                </p>
                <p className="font-semibold text-[#0A0A0A]">
                  Work with an agency that blends creativity with measurable growth—Msquaremedia is your go-to partner.
                </p>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => scrollToSection('fmcg-consultation-form')}
                  className="m2-layered-btn inline-flex items-center gap-2.5 px-9 py-4 rounded-xl bg-[#EC5200] hover:bg-[#FF620F] text-white font-display text-xs sm:text-sm font-bold uppercase tracking-[0.16em]"
                >
                  <span>CONTACT US</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 4: "YOU BRING THE PRODUCT, WE BRING THE MOMENTUM" BANNER
          Directly mirrors Screenshot 3 (image_d5fae5.png) in M² Brand Orange
      ===================================================================== */}
      <section className="py-16 sm:py-20 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl bg-gradient-to-br from-[#EC5200] via-[#DF4B00] to-[#B83B00] p-10 sm:p-16 text-center space-y-5 shadow-2xl overflow-hidden">
            <div className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-white/10 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-black/20 blur-3xl" />

            <div className="relative z-10 space-y-5 max-w-3xl mx-auto">
              <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight">
                You Bring the Product, We Bring the Momentum
              </h2>
              <p className="text-base sm:text-xl text-white/95 font-medium leading-relaxed">
                From launch to loyalty, we power FMCG brands with creativity, agility, and measurable results.
              </p>
              <div className="pt-3">
                <button
                  type="button"
                  onClick={() => scrollToSection('fmcg-consultation-form')}
                  className="m2-layered-btn inline-flex items-center gap-2.5 px-10 py-4 rounded-xl bg-white hover:bg-neutral-100 text-[#0A0A0A] font-display text-xs sm:text-sm font-bold uppercase tracking-[0.18em]"
                >
                  <span>CONTACT US</span>
                  <ArrowRight className="w-4 h-4 text-[#EC5200]" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 5: "WHAT DRIVES OUR FMCG GROWTH STRATEGY?"
          Directly mirrors Screenshot 4 (image_d5fd8f.jpg) — Visual Left, Narrative & CTA Right
      ===================================================================== */}
      <section className="py-20 sm:py-28 bg-[#0A0A0A] text-white border-b border-neutral-800 relative overflow-hidden">
        <div className="pointer-events-none absolute -bottom-24 right-0 w-[480px] h-[480px] rounded-full bg-[#EC5200]/20 blur-[130px]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left Crisp Pure White Rising Growth Visual (Echoing Screenshot 4 Left Visual) */}
            <div className="lg:col-span-5">
              <FmcgGrowthTrajectoryVisual />
            </div>

            {/* Right Exact Narrative Flow from Screenshot 4 */}
            <div className="lg:col-span-7 space-y-6">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.22em] text-[#EC5200]">
                Deep Consumer Insights &amp; Agile Execution
              </span>

              <h2 className="font-display text-3xl sm:text-5xl font-bold text-white leading-[1.08]">
                What Drives Our FMCG Growth Strategy?
              </h2>

              <div className="h-0.5 w-full bg-gradient-to-r from-[#EC5200] via-white/20 to-transparent" />

              <div className="space-y-4 text-sm sm:text-base text-neutral-300 leading-relaxed">
                <p>
                  The FMCG industry demands speed, precision, and impact. As a trusted FMCG marketing agency, we create tailored strategies that go beyond surface-level campaigns. Our work is rooted in deep consumer insights, creative storytelling, and agile execution—designed to help brands stand out in crowded marketplaces and build lasting connections with their audiences.
                </p>
                <p>
                  We are not just an SEO or advertising agency; we&rsquo;re your growth partner in the FMCG space. From increasing your brand&rsquo;s online visibility to driving real, measurable conversions, our SEO, creative production, and digital marketing solutions are tailored for fast-moving consumer goods brands ready to lead. Whether you&rsquo;re launching a new SKU or scaling into new regional markets, we help you not just show up, but stand out.
                </p>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => scrollToSection('fmcg-consultation-form')}
                  className="m2-layered-btn-dark inline-flex items-center gap-2.5 px-9 py-4 rounded-xl bg-[#EC5200] hover:bg-[#FF620F] text-white font-display text-xs sm:text-sm font-bold uppercase tracking-[0.16em]"
                >
                  <span>CONTACT US</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 6: MANDATORY FMCG ECOSYSTEM — 6 INTEGRATED SERVICES FOR FMCG BRANDS
          Pure White Canvas + Interactive Service Selector + Pure White Detail Card
      ===================================================================== */}
      <section
        id="fmcg-services-ecosystem"
        className="py-20 sm:py-28 bg-white border-b border-neutral-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#EC5200]">
                Full-Funnel FMCG Capabilities
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0A0A0A] mt-2 leading-tight">
                How We Scale Fast-Moving Consumer Brands
              </h2>
            </div>
            <p className="text-sm sm:text-base text-neutral-600 max-w-md leading-relaxed">
              Click any of our six specialized FMCG verticals below to explore how we turn shelf-ready products into household habits.
            </p>
          </div>

          {/* 6 Interactive FMCG Service Tiles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
            {FMCG_SERVICES_MATRIX.map((svc) => {
              const isSelected = activeServiceId === svc.id;
              return (
                <button
                  type="button"
                  key={svc.id}
                  onClick={() => setActiveServiceId(svc.id)}
                  className={`group text-left rounded-2xl p-5 transition-all border-2 flex items-center justify-between gap-3 ${
                    isSelected
                      ? 'bg-[#EC5200] text-white border-[#EC5200] shadow-xl shadow-[#EC5200]/25'
                      : 'bg-neutral-50 text-[#0A0A0A] border-neutral-200 hover:border-[#EC5200] hover:bg-orange-50/50'
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                        isSelected
                          ? 'bg-white/20 text-white'
                          : 'bg-white border border-neutral-200 text-[#EC5200] group-hover:bg-[#EC5200] group-hover:text-white'
                      }`}
                    >
                      {renderIcon(svc.iconKey, 'w-5 h-5')}
                    </div>
                    <div className="min-w-0">
                      <span
                        className={`block text-[10px] font-bold uppercase tracking-widest ${
                          isSelected ? 'text-white/80' : 'text-[#EC5200]'
                        }`}
                      >
                        {svc.num} // {svc.tag}
                      </span>
                      <span className="font-display text-sm sm:text-base font-bold leading-snug block truncate">
                        {svc.title}
                      </span>
                    </div>
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 shrink-0 ${
                      isSelected ? 'text-white' : 'text-neutral-400 group-hover:text-[#EC5200]'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Crisp Pure White Active Service Deep-Dive Card */}
          <div className="rounded-3xl bg-neutral-50 border-2 border-[#EC5200]/45 p-7 sm:p-10 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-block px-3 py-1 rounded-full bg-[#EC5200] text-white text-[10px] font-bold uppercase tracking-wider">
                FMCG Pillar {activeServiceObj.num} &bull; {activeServiceObj.tag}
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0A0A0A]">
                {activeServiceObj.title}
              </h3>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                {activeServiceObj.summary}
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => jumpToFmcgBrief(activeServiceObj.title)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0A0A0A] hover:bg-[#EC5200] text-white text-xs sm:text-sm font-bold transition-colors"
                >
                  <span>Include {activeServiceObj.title} in My FMCG Plan</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-white border border-neutral-200 border-l-4 border-l-[#EC5200] p-6 shadow-sm space-y-3">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#EC5200]">
                  Key FMCG Deliverables
                </p>
                <ul className="space-y-2.5">
                  {activeServiceObj.deliverables.map((d) => (
                    <li
                      key={d}
                      className="flex items-start gap-2.5 text-xs sm:text-sm font-semibold text-[#0A0A0A]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#EC5200] shrink-0 mt-0.5" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 7: MANDATORY FMCG SUB-CATEGORIES WE SERVE (LIGHT + WHITE CARDS)
      ===================================================================== */}
      <section className="py-20 bg-neutral-50 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#EC5200]">
                FMCG Category Mastery
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0A0A0A] mt-2 leading-tight">
                Specialized Playbooks Across Every FMCG Aisle
              </h2>
            </div>
            <p className="text-sm text-neutral-600 max-w-md leading-relaxed">
              Every consumer category triggers different purchase habits. Click your product category to pre-fill a tailored growth consultation.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {FMCG_SUBCATEGORIES.map((cat, idx) => (
              <div
                key={cat.id}
                className="group rounded-3xl bg-white border border-neutral-200 hover:border-[#EC5200] p-6 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between space-y-4"
              >
                <div>
                  <span className="font-display text-xs font-bold text-[#EC5200]">
                    CATEGORY 0{idx + 1}
                  </span>
                  <h3 className="font-display text-xl font-bold text-[#0A0A0A] mt-1 group-hover:text-[#EC5200] transition-colors">
                    {cat.title}
                  </h3>
                  <p className="text-[11px] font-semibold text-neutral-500 mt-1">{cat.examples}</p>
                  <p className="text-xs sm:text-sm text-neutral-600 mt-3 leading-relaxed">
                    {cat.focus}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => jumpToFmcgBrief('', cat.title)}
                  className="text-left text-xs font-bold text-[#0A0A0A] group-hover:text-[#EC5200] inline-flex items-center gap-1 pt-2 border-t border-neutral-100"
                >
                  <span>Plan Strategy for {cat.title.split('&')[0].trim()}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 8: LAUNCH-TO-LOYALTY 4-STEP PROCESS (OBSIDIAN + PURE WHITE CARDS)
      ===================================================================== */}
      <section className="py-20 bg-[#0A0A0A] text-white border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#EC5200]">
              From Launch to Household Loyalty
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2">
              How We Turn New FMCG Products Into Everyday Habits
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FMCG_MOMENTUM_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl bg-white text-[#0A0A0A] border border-neutral-200 border-t-4 border-t-[#EC5200] p-6 shadow-lg"
              >
                <span className="font-display text-xs font-bold text-[#EC5200]">
                  STAGE {item.step}
                </span>
                <h3 className="font-display text-lg font-bold text-[#0A0A0A] mt-2">{item.title}</h3>
                <p className="text-xs sm:text-sm text-neutral-600 mt-2 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 9: "STILL UNSURE? WE'LL HELP YOU UNLOCK THE RIGHT CHANNELS AND TACTICS."
          Directly mirrors Screenshot 5 (image_d5fdc6.png) — Asymmetric 2-Col Bold Split Banner
          Styled cleanly in Msquaremedia's Brand Orange + Obsidian + Pure White System
      ===================================================================== */}
      <section className="py-16 sm:py-20 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-[#EC5200] text-white p-8 sm:p-14 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative overflow-hidden">
            <div className="pointer-events-none absolute -right-24 -bottom-24 w-72 h-72 rounded-full bg-black/20 blur-3xl" />

            {/* Left Bold Stacked Headline matching Screenshot 5 */}
            <div className="lg:col-span-7 relative z-10">
              <p className="font-display text-3xl sm:text-5xl font-bold text-[#0A0A0A] leading-tight">
                Still Unsure?
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold text-white leading-[1.1] mt-1">
                We&rsquo;ll help you unlock the right channels and tactics.
              </h2>
            </div>

            {/* Right Supporting Line + Bold Black/White CTA matching Screenshot 5 */}
            <div className="lg:col-span-5 relative z-10 space-y-5 lg:pl-6">
              <p className="text-sm sm:text-lg text-white/95 font-medium leading-relaxed">
                From SEO to social media, we build what fast-moving brands need.
              </p>
              <button
                type="button"
                onClick={() => scrollToSection('fmcg-consultation-form')}
                className="inline-flex items-center gap-2.5 px-9 py-4 rounded-xl bg-[#0A0A0A] hover:bg-white text-white hover:text-[#0A0A0A] font-display text-xs sm:text-sm font-bold uppercase tracking-[0.18em] transition-all shadow-xl"
              >
                <span>CONTACT US</span>
                <ArrowRight className="w-4 h-4 text-[#EC5200]" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 10: INTERACTIVE FMCG GROWTH BRIEF & CHANNEL SELECTOR (LIGHT + WHITE)
      ===================================================================== */}
      <section
        id="fmcg-consultation-form"
        className="py-20 sm:py-28 bg-neutral-50 border-b border-neutral-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Pure White FMCG Growth Desk Summary */}
            <div className="lg:col-span-4 rounded-3xl bg-white border border-neutral-200 border-t-4 border-t-[#EC5200] p-7 shadow-lg space-y-6 lg:sticky lg:top-8">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#EC5200]">
                  M² FMCG Strategy Desk
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0A0A0A] mt-1 leading-tight">
                  Build Your FMCG Growth Roadmap
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 mt-2 leading-relaxed">
                  Share your FMCG category, active sales channels, and growth priorities. Our strategists will craft an actionable launch or scale blueprint.
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-neutral-200">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                    Selected FMCG Category
                  </p>
                  <span className="inline-block mt-1.5 px-3 py-1 rounded-full bg-[#EC5200] text-white text-xs font-bold">
                    {selectedSubcategory}
                  </span>
                </div>

                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                    Active Sales Channels ({selectedChannels.length})
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {selectedChannels.length > 0 ? (
                      selectedChannels.map((c) => (
                        <span
                          key={c}
                          className="px-2.5 py-1 rounded-full bg-[#0A0A0A] text-white text-[10px] font-bold"
                        >
                          {c}
                        </span>
                      ))
                    ) : (
                      <span className="text-xs text-neutral-400 italic">None selected yet</span>
                    )}
                  </div>
                </div>

                <div className="rounded-2xl bg-neutral-50 border border-neutral-200 p-4 space-y-2 text-xs text-neutral-700">
                  <div className="flex items-center gap-2 font-bold text-[#0A0A0A]">
                    <Award className="w-4 h-4 text-[#EC5200] shrink-0" />
                    <span>Startup Launch &amp; Legacy Brand Ready</span>
                  </div>
                  <div className="flex items-center gap-2 font-bold text-[#0A0A0A]">
                    <Globe className="w-4 h-4 text-[#EC5200] shrink-0" />
                    <span>Ahmedabad HQ &bull; Pan-India FMCG Scale</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Pure White FMCG Requirement Form */}
            <div className="lg:col-span-8 rounded-3xl bg-white border border-neutral-200 shadow-xl p-6 sm:p-10">
              {formSubmitted ? (
                <div className="rounded-2xl bg-neutral-50 border border-neutral-200 border-l-4 border-l-[#EC5200] p-7 space-y-4">
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#EC5200]">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>FMCG Consultation Brief Logged</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#0A0A0A]">
                    Our FMCG Strategists Are Preparing Your Channel Plan!
                  </h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">
                    Thank you, <strong>{formState.fullName || 'Partner'}</strong>. We have received your brief for{' '}
                    <strong>{formState.brandName || 'your FMCG brand'}</strong> in{' '}
                    <strong>{selectedSubcategory}</strong> covering{' '}
                    <strong>{selectedServices.join(', ')}</strong>. Our team will connect shortly via WhatsApp or Email.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setFormSubmitted(false);
                      setFormState({
                        fullName: '',
                        brandName: '',
                        email: '',
                        phone: '',
                        skuRange: '5 – 20 SKUs (Growing Range)',
                        goal: 'Scale Consumer Demand & Repeat Orders',
                        notes: ''
                      });
                    }}
                    className="px-6 py-2.5 rounded-full bg-[#EC5200] hover:bg-[#FF620F] text-white text-xs font-bold"
                  >
                    Submit Another FMCG Brief
                  </button>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-7">
                  {/* Step 1: FMCG Category */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-[0.16em] text-[#0A0A0A] mb-3">
                      1. Select Your FMCG Product Category
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                      {FMCG_SUBCATEGORIES.map((cat) => {
                        const active = selectedSubcategory === cat.title;
                        return (
                          <button
                            type="button"
                            key={cat.id}
                            onClick={() => setSelectedSubcategory(cat.title)}
                            className={`text-left px-3.5 py-3 rounded-xl border-2 transition-all text-xs font-bold ${
                              active
                                ? 'bg-orange-50/80 border-[#EC5200] text-[#EC5200]'
                                : 'bg-neutral-50 border-neutral-200 text-[#0A0A0A] hover:border-[#EC5200]/50'
                            }`}
                          >
                            {cat.title}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Step 2: Distribution Channels */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-[0.16em] text-[#0A0A0A] mb-3">
                      2. Where Do You Sell (or Plan to Sell)?
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {DISTRIBUTION_CHANNELS.map((ch) => {
                        const active = selectedChannels.includes(ch);
                        return (
                          <button
                            type="button"
                            key={ch}
                            onClick={() => toggleChannel(ch)}
                            className={`px-3.5 py-2 rounded-full text-xs font-bold border transition-all ${
                              active
                                ? 'bg-[#0A0A0A] text-white border-[#EC5200]'
                                : 'bg-neutral-50 text-neutral-700 border-neutral-200 hover:border-[#EC5200]'
                            }`}
                          >
                            {ch}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Step 3: Required FMCG Marketing Pillars */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-[0.16em] text-[#0A0A0A] mb-3">
                      3. Select Services You Want to Activate
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {FMCG_SERVICES_MATRIX.map((svc) => {
                        const checked = selectedServices.includes(svc.title);
                        return (
                          <button
                            type="button"
                            key={svc.id}
                            onClick={() => toggleFormService(svc.title)}
                            className={`text-left px-3.5 py-3 rounded-xl border transition-all flex items-center gap-2.5 ${
                              checked
                                ? 'bg-orange-50/75 border-[#EC5200] text-[#0A0A0A]'
                                : 'bg-neutral-50 border-neutral-200 text-neutral-600 hover:border-neutral-300'
                            }`}
                          >
                            <span
                              className={`w-4 h-4 rounded flex items-center justify-center shrink-0 border ${
                                checked
                                  ? 'bg-[#EC5200] border-[#EC5200] text-white'
                                  : 'bg-white border-neutral-300'
                              }`}
                            >
                              {checked && <Check className="w-3 h-3" />}
                            </span>
                            <span className="text-xs font-bold">{svc.title}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Step 4: Brand & Contact Info */}
                  <div className="pt-4 border-t border-neutral-200 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formState.fullName}
                          onChange={(e) =>
                            setFormState({ ...formState, fullName: e.target.value })
                          }
                          placeholder="Your full name"
                          className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm focus:outline-none focus:border-[#EC5200]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                          FMCG Brand / Company Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formState.brandName}
                          onChange={(e) =>
                            setFormState({ ...formState, brandName: e.target.value })
                          }
                          placeholder="Your brand name"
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
                          value={formState.email}
                          onChange={(e) => setFormState({ ...formState, email: e.target.value })}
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
                          value={formState.phone}
                          onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                          placeholder="+91 00000 00000"
                          className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm focus:outline-none focus:border-[#EC5200]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                          Active SKU Count
                        </label>
                        <select
                          value={formState.skuRange}
                          onChange={(e) =>
                            setFormState({ ...formState, skuRange: e.target.value })
                          }
                          className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm focus:outline-none focus:border-[#EC5200]"
                        >
                          <option value="1 – 5 Hero SKUs (New Launch)">
                            1 – 5 Hero SKUs (New Launch)
                          </option>
                          <option value="5 – 20 SKUs (Growing Range)">
                            5 – 20 SKUs (Growing Range)
                          </option>
                          <option value="20+ Full FMCG Product Portfolio">
                            20+ Full FMCG Product Portfolio
                          </option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                          Primary Business Goal
                        </label>
                        <select
                          value={formState.goal}
                          onChange={(e) => setFormState({ ...formState, goal: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm focus:outline-none focus:border-[#EC5200]"
                        >
                          <option value="Launch New FMCG Brand / SKU">
                            Launch New FMCG Brand / SKU
                          </option>
                          <option value="Scale Consumer Demand & Repeat Orders">
                            Scale Consumer Demand &amp; Repeat Orders
                          </option>
                          <option value="Boost Quick-Commerce & Marketplace Sales">
                            Boost Quick-Commerce &amp; Marketplace Sales
                          </option>
                          <option value="Drive Regional Retail Pull & Distributor Inquiries">
                            Drive Regional Retail Pull &amp; Distributor Inquiries
                          </option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                        Target Geography, Launch Dates &amp; Notes
                      </label>
                      <textarea
                        rows={3}
                        value={formState.notes}
                        onChange={(e) => setFormState({ ...formState, notes: e.target.value })}
                        placeholder="Tell us about your products, target states/cities, and biggest growth bottleneck..."
                        className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm focus:outline-none focus:border-[#EC5200]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 py-4 rounded-full bg-[#EC5200] hover:bg-[#FF620F] text-white text-sm font-bold tracking-wide transition-all shadow-lg shadow-[#EC5200]/25"
                    >
                      <Send className="w-4 h-4" />
                      <span>Send FMCG Growth Requirement</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 11: FAQ ACCORDION (PURE WHITE)
      ===================================================================== */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#EC5200]">
              FMCG Sector Clarity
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
                  className="rounded-2xl border border-neutral-200 bg-neutral-50 overflow-hidden shadow-sm"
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
                    <div className="px-5 sm:px-6 pb-5 sm:pb-6 text-sm text-neutral-600 leading-relaxed border-t border-neutral-200/80 pt-4 bg-white">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}