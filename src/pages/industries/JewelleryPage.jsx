import React, { useState } from 'react';
import {
  Gem,
  Sparkles,
  Crown,
  Camera,
  Video,
  Globe,
  Users,
  TrendingUp,
  Search,
  CheckCircle2,
  Check,
  ArrowRight,
  ArrowDownRight,
  Send,
  ChevronDown,
  ShieldCheck,
  Store,
  Award,
  Layers,
  Heart,
  Calendar,
  MapPin,
  Smartphone,
  Star,
  MessageSquare,
  Target,
  Clock,
  Eye,
  Compass
} from 'lucide-react';

// ============================================================================
// DATA MODELS — MSQUAREMEDIA JEWELLERY INDUSTRY PAGE (ZERO PRICING)
// ============================================================================

const JEWELLERY_BENCHMARKS = [
  {
    value: '3.9x',
    label: 'Showroom & Bridal Walk-In Lift',
    sub: 'Converting digital aspiration into verified private showroom viewings, video-call consultations, and bridal bookings.',
    iconKey: 'store'
  },
  {
    value: '2.5M+',
    label: 'High-Intent Bridal & Festive Reach',
    sub: 'Targeted regional dominance across Gujarat, metro hubs, and NRI luxury audiences during peak wedding and festive calendars.',
    iconKey: 'eye'
  },
  {
    value: '100%',
    label: 'True-to-Karat Visual Fidelity',
    sub: 'Macro focus-stacked photography, accurate 22K gold tones, and editorial retouching that preserve every facet and filigree detail.',
    iconKey: 'gem'
  }
];

// Mandatory Jewellery Sub-Categories We Scale
const JEWELLERY_SUBCATEGORIES = [
  {
    id: 'fine-gold-bridal',
    title: 'Fine Gold & Heritage Bridal',
    examples: '22K Bridal Sets, Temple Jewellery, Mangalsutras & Family Showrooms',
    focus: 'Heritage prestige storytelling, hyper-local wedding season campaigns & VIP showroom walk-in funnels.'
  },
  {
    id: 'natural-diamonds',
    title: 'Natural Diamonds & Solitaires',
    examples: 'IGI/GIA Solitaires, Cocktail Rings, Tennis Bracelets & High Luxury',
    focus: 'Editorial luxury branding, trust-first certification storytelling & high-net-worth Meta/Google lead capture.'
  },
  {
    id: 'lab-grown-diamonds',
    title: 'Lab-Grown Diamond Startups',
    examples: 'Modern Sustainable Diamonds, Custom Engagement Rings & D2C Labels',
    focus: 'Zero-to-one brand creation, myth-busting educational Reels, creator try-ons & high-CVR Shopify storefronts.'
  },
  {
    id: 'polki-jadau',
    title: 'Polki, Kundan & Jadau Couture',
    examples: 'Uncut Diamond Chokers, Royal Trousseau & Designer Couture Houses',
    focus: 'Magazine-grade bridal model shoots, luxury lookbooks & private appointment WhatsApp concierge flows.'
  },
  {
    id: 'silver-demifine',
    title: 'Silver, Demi-Fine & Everyday Wear',
    examples: '925 Sterling Silver, Minimalist Office Wear & Gifting Collections',
    focus: 'High-velocity UGC creator waves, impulse-buy D2C e-commerce bundles & festive gifting campaigns.'
  },
  {
    id: 'b2b-to-b2c',
    title: 'B2B Manufacturers Going B2C',
    examples: 'Legacy Wholesalers & Karigar Houses Launching Direct Retail Brands',
    focus: 'Complete retail brand positioning, signature box packaging, digital catalogs & direct consumer acquisition.'
  }
];

// Integrated Msquaremedia Jewellery Services Matrix (6 Core Sector Pillars)
const JEWELLERY_SERVICES_MATRIX = [
  {
    id: 'luxury-branding-packaging',
    num: '01',
    title: 'Luxury Brand Identity & Packaging',
    tag: 'Command High-Ticket Trust',
    iconKey: 'crown',
    summary:
      'Jewellery is bought on trust and prestige before price. We craft timeless monograms, royal color palettes, velvet box packaging, certificate folders, and showroom branding that make your label feel iconic from day one.',
    deliverables: [
      'Signature Logo Emblem, Monogram & Luxury Brand Book',
      'Rigid Velvet Box, Carry Bag & Certificate Folder Design',
      'Showroom Hoardings, Invites & Exhibition Collateral'
    ]
  },
  {
    id: 'macro-model-shoots',
    num: '02',
    title: 'Macro Product & Bridal Concept Shoots',
    tag: 'True-to-Facet Brilliance',
    iconKey: 'camera',
    summary:
      'Blurry phone photos destroy luxury perception instantly. Our studio produces focus-stacked macro gemstone photography, heritage bridal model lookbooks, and cinema-grade campaign films that showcase pure craftsmanship.',
    deliverables: [
      'Focus-Stacked Macro Gold, Polki & Diamond Photography',
      'Curated Jewellery Model Casting, Styling & Bridal Shoots',
      'Slow-Motion Brilliance Reels & Heritage Brand Films'
    ]
  },
  {
    id: 'jewellery-web-catalog',
    num: '03',
    title: 'Jewellery Website & WhatsApp Concierge',
    tag: '24/7 Digital Showroom',
    iconKey: 'globe',
    summary:
      'Give brides, families, and NRI shoppers a seamless digital showroom. We engineer fast, luxury websites featuring macro zoom galleries, purity certification badges, and pre-filled WhatsApp appointment & video-call buttons.',
    deliverables: [
      'Luxury E-Commerce (Shopify / Custom) or Digital Catalog Site',
      'Pre-Filled WhatsApp Video-Call & Private Viewing Flows',
      'BIS Hallmark, IGI/GIA Trust Blocks & Collection Filters'
    ]
  },
  {
    id: 'social-festive-reels',
    num: '04',
    title: 'Social Media Grids, Reels & Festive Drops',
    tag: 'Aspirational Daily Presence',
    iconKey: 'sparkles',
    summary:
      'Your Instagram grid is your modern storefront window. We curate refined editorial feeds, styling Reels, behind-the-karigar craftsmanship stories, and synchronized launches for Diwali, Dhanteras, Akshaya Tritiya, and Wedding Seasons.',
    deliverables: [
      'Luxury 9-Grid Visual Architecture & Monthly Calendars',
      'High-Retention Styling, Try-On & Craftsmanship Reels',
      'Festive, Bridal & Seasonal Collection Launch Campaigns'
    ]
  },
  {
    id: 'bridal-influencers-models',
    num: '05',
    title: 'Bridal Influencers & Jewellery Models',
    tag: 'Authentic Luxury Advocacy',
    iconKey: 'users',
    summary:
      'Modern brides discover jewellery through fashion creators, wedding stylists, and relatable try-ons. We connect your showroom with vetted regional bridal influencers and dedicated jewellery models with full paid-ad usage rights.',
    deliverables: [
      'Curated Fashion, Bridal & Regional Lifestyle Creators',
      'Dedicated Jewellery, Magazine & Brand Face Model Casting',
      'Meta Partnership Ad Whitelisting for Top Creator Reels'
    ]
  },
  {
    id: 'showroom-ads-seo',
    num: '06',
    title: 'Showroom Footfall Ads & Local SEO',
    tag: 'Capture High-Intent Buyers',
    iconKey: 'trending',
    summary:
      'Own your city when families search for bridal gold or certified solitaires. We pair hyper-local Google SEO and Google Maps dominance with precision Meta and Google Search ads engineered to fill your showroom calendar.',
    deliverables: [
      'Hyper-Local Google Maps (GMB) & Jewellery Category SEO',
      'Pin-Code Targeted Meta Showroom & Bridal Lead Campaigns',
      'Server-Side CAPI Tracking & CRM Appointment Auto-Sync'
    ]
  }
];

// MANDATORY START-FROM-SCRATCH JEWELLERY BRAND LAUNCH BLUEPRINT (Specifically Requested)
const JEWELLERY_STARTUP_REQUIREMENTS = [
  {
    phase: 'PHASE 01',
    tag: 'Brand Foundation',
    title: 'Identity, Positioning & Unboxing Prestige',
    whyMandatory:
      'Before spending a single rupee on ads, a new jewellery brand must look trustworthy enough to justify high-ticket purchases.',
    requiredServices: [
      'Signature Brand Name, Luxury Monogram & Identity System',
      'Packaging Architecture (Velvet Boxes, Ribbons, Hallmark Cards)',
      'Clear Niche Positioning (Heritage Gold, Lab-Grown, Polki, or Everyday)'
    ]
  },
  {
    phase: 'PHASE 02',
    tag: 'Visual Assets',
    title: 'Macro Catalog, Bridal Model Shoots & Reels',
    whyMandatory:
      'Buyers judge jewellery purity and finish with their eyes first—editorial visuals instantly bridge the online-to-offline trust gap.',
    requiredServices: [
      'Clean White & Editorial Macro SKU Photography (True Gold/Gem Color)',
      'Jewellery Model Lookbook Shoot (Ear, Neck & Hand Scale Shots)',
      '10–15 High-Retention Styling & Unboxing Launch Reels'
    ]
  },
  {
    phase: 'PHASE 03',
    tag: 'Digital Showroom',
    title: 'Website, Trust Signals & WhatsApp Concierge',
    whyMandatory:
      'High-value shoppers rarely buy without asking questions—your website must showcase craftsmanship and convert via instant personal consultation.',
    requiredServices: [
      'Mobile-First Luxury Website or Digital Lookbook Catalog',
      'BIS Hallmark, IGI/GIA Certification & Exchange Policy Trust Blocks',
      'One-Tap WhatsApp Video-Call Shopping & Showroom Booking Integration'
    ]
  },
  {
    phase: 'PHASE 04',
    tag: 'Market Launch',
    title: 'Social Authority, Creators & Local Footfall Ads',
    whyMandatory:
      'A stunning collection hidden from your target brides cannot grow. Coordinated launch buzz builds immediate city-wide and D2C demand.',
    requiredServices: [
      'Curated Instagram Launch Grid + Bridal Influencer Try-On Wave',
      'Google Business Profile & Local Jewellery SEO ("Best Jeweller Near Me")',
      'Pin-Code Targeted Meta & Google Search Showroom Visit Campaigns'
    ]
  }
];

// Jewellery Launch-to-Legacy 4-Step Execution Framework
const JEWELLERY_MOMENTUM_STEPS = [
  {
    step: '01',
    title: 'Prestige & Brand Audit',
    desc: 'Defining your luxury positioning, packaging polish, trust credentials, and target bridal or D2C buyer persona.'
  },
  {
    step: '02',
    title: 'Macro & Editorial Production',
    desc: 'Producing macro gemstone photography, curated jewellery model lookbooks, and cinema-grade campaign Reels.'
  },
  {
    step: '03',
    title: 'Omnichannel Showroom Funnel',
    desc: 'Launching your digital catalog website, WhatsApp video-call concierge, Local SEO, and high-intent search capture.'
  },
  {
    step: '04',
    title: 'Seasonal & Bridal Dominance',
    desc: 'Scaling peak campaigns across Wedding Seasons, Akshaya Tritiya, Pushya Nakshatra, and Diwali with creator advocacy.'
  }
];

// Business Stages for Auto-Pre-Filling Required Jewellery Services in Form
const JEWELLERY_BUSINESS_STAGES = [
  {
    id: 'starting-new',
    label: 'Starting a New Jewellery Brand',
    sub: 'Need complete launch foundation from scratch',
    recommended: [
      'Luxury Brand Identity & Packaging',
      'Macro Product & Bridal Concept Shoots',
      'Jewellery Website & WhatsApp Concierge',
      'Social Media Grids, Reels & Festive Drops',
      'Bridal Influencers & Jewellery Models'
    ]
  },
  {
    id: 'b2b-to-b2c',
    label: 'B2B Wholesaler Shifting to B2C',
    sub: 'Transitioning legacy craft into a direct retail label',
    recommended: [
      'Luxury Brand Identity & Packaging',
      'Macro Product & Bridal Concept Shoots',
      'Jewellery Website & WhatsApp Concierge',
      'Showroom Footfall Ads & Local SEO'
    ]
  },
  {
    id: 'legacy-showroom',
    label: 'Established Showroom Going Digital',
    sub: 'Modernizing presence & driving bridal footfall',
    recommended: [
      'Macro Product & Bridal Concept Shoots',
      'Social Media Grids, Reels & Festive Drops',
      'Bridal Influencers & Jewellery Models',
      'Showroom Footfall Ads & Local SEO'
    ]
  },
  {
    id: 'scaling-d2c',
    label: 'Scaling D2C / Multi-City Chain',
    sub: 'Aggressive Pan-India, NRI & seasonal growth',
    recommended: [
      'Jewellery Website & WhatsApp Concierge',
      'Social Media Grids, Reels & Festive Drops',
      'Bridal Influencers & Jewellery Models',
      'Showroom Footfall Ads & Local SEO'
    ]
  }
];

const JEWELLERY_SALES_CHANNELS = [
  'Flagship Retail Showroom Footfall',
  'D2C E-Commerce Website (Pan-India)',
  'WhatsApp Video-Call Shopping & Concierge',
  'Instagram DM & Private Bridal Appointments',
  'NRI & International Luxury Orders',
  'Exhibitions & Festive Pop-Up Events'
];

const FAQ_ITEMS = [
  {
    q: 'We are launching a brand new jewellery brand from scratch—what exact services should we start with?',
    a: 'Every successful jewellery launch starts with four mandatory foundations: (1) Luxury Brand Identity & Packaging so your unboxing commands trust, (2) Macro Product & Jewellery Model Shoots to capture true gold/diamond brilliance, (3) a clean Website or Digital Catalog with WhatsApp Concierge and certification badges, and (4) an Instagram launch grid paired with bridal creators and hyper-local showroom/D2C ads.'
  },
  {
    q: 'How do you handle high-value jewellery security and safety during studio concept shoots?',
    a: 'We take physical asset security with utmost seriousness. Shoots can be conducted either on-location inside your secured showroom premises with our mobile studio lighting rig, or inside our private, closed-set Ahmedabad studio with your authorized representative present throughout the session.'
  },
  {
    q: 'Can digital marketing actually drive high-ticket bridal buyers into a physical jewellery showroom?',
    a: 'Yes. Modern brides and their families research designs on Instagram and Google weeks before visiting a store. By combining bridal try-on Reels, pin-code targeted Meta showroom ads, Google Maps Local SEO, and instant WhatsApp appointment booking, we guide high-intent families directly to your showroom counter.'
  },
  {
    q: 'Do you also provide experienced Jewellery Models and Bridal Influencers for our collection launches?',
    a: '100%. Msquaremedia maintains a vetted roster of dedicated Jewellery Models (for ethnic, bridal, and macro hand/neck shoots), Magazine Editorial talent, and regional bridal influencers across Gujarat and India—plus we secure ad-whitelisting rights so winning videos can scale via paid ads.'
  }
];

// ============================================================================
// CUSTOM ARCHITECTURAL VISUAL 1 (RIGHT HERO PANEL — MATCHING FMCG UPPER FORMAT)
// Bold Obsidian "#We Love Problems" Box Calibrated for Jewellery Sector Bottlenecks
// ============================================================================

const JewelleryProblemsHeroBox = ({ onTriggerContact }) => (
  <div className="relative rounded-3xl bg-[#000000] border-2 border-[#EC5200]/55 p-8 sm:p-10 shadow-2xl overflow-hidden flex flex-col justify-between min-h-[340px] sm:min-h-[390px]">
    {/* Ambient Brand Orange Glow & Architectural Grid */}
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
        Msquaremedia Luxury Ethos
      </span>
      <span className="px-2.5 py-1 rounded-full bg-white/10 text-white text-[10px] font-bold uppercase tracking-wider">
        Craft &rarr; Desire
      </span>
    </div>

    {/* Signature Bold Typography Matching Upper Industry Format */}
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

    {/* Bottom Jewellery Problems Solved Pills */}
    <div className="relative z-10 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
      <div className="flex flex-wrap gap-1.5">
        <span className="px-2.5 py-1 rounded-full bg-white text-[#0A0A0A] text-[10px] font-bold">
          Low Bridal Footfall
        </span>
        <span className="px-2.5 py-1 rounded-full bg-white/10 text-neutral-200 text-[10px] font-bold">
          B2B &rarr; B2C Shift
        </span>
        <span className="px-2.5 py-1 rounded-full bg-white/10 text-neutral-200 text-[10px] font-bold">
          Weak Online Trust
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
// CUSTOM ARCHITECTURAL VISUAL 2 (LEFT PANEL FOR NARRATIVE SECTION 1)
// M² Jewellery Desire Loop — Pure White 4-Node Card Matching FMCG Visual Style
// ============================================================================

const JewelleryDesireLoopVisual = () => (
  <div className="rounded-3xl bg-white text-[#0A0A0A] border-2 border-neutral-200 p-6 sm:p-8 shadow-2xl relative overflow-hidden">
    <div className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-[#EC5200]/10 blur-2xl" />

    <div className="relative z-10 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-neutral-200">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#EC5200]">
            M² Luxury Desire Loop
          </p>
          <p className="font-display text-base font-bold text-[#0A0A0A] mt-0.5">
            Prestige &rarr; Aspiration &rarr; Showroom Visits
          </p>
        </div>
        <span className="w-10 h-10 rounded-xl bg-[#EC5200] text-white flex items-center justify-center shadow-md shadow-[#EC5200]/25">
          <Gem className="w-5 h-5" />
        </span>
      </div>

      {/* 4-Node Luxury Ecosystem Grid */}
      <div className="grid grid-cols-2 gap-3.5">
        <div className="rounded-2xl bg-neutral-50 border border-neutral-200 p-4 space-y-2">
          <div className="w-9 h-9 rounded-xl bg-orange-50 text-[#EC5200] flex items-center justify-center">
            <Crown className="w-5 h-5" />
          </div>
          <p className="font-display text-sm font-bold text-[#0A0A0A]">Luxury Identity</p>
          <p className="text-[11px] text-neutral-600 leading-snug">
            Regal monograms, velvet packaging &amp; unmistakable brand positioning.
          </p>
        </div>

        <div className="rounded-2xl bg-neutral-50 border border-neutral-200 p-4 space-y-2">
          <div className="w-9 h-9 rounded-xl bg-[#EC5200] text-white flex items-center justify-center">
            <Camera className="w-5 h-5" />
          </div>
          <p className="font-display text-sm font-bold text-[#0A0A0A]">Macro &amp; Bridal Shoots</p>
          <p className="text-[11px] text-neutral-600 leading-snug">
            True-to-karat macro stills, model lookbooks &amp; cinema Reels.
          </p>
        </div>

        <div className="rounded-2xl bg-neutral-50 border border-neutral-200 p-4 space-y-2">
          <div className="w-9 h-9 rounded-xl bg-[#0A0A0A] text-white flex items-center justify-center">
            <Users className="w-5 h-5" />
          </div>
          <p className="font-display text-sm font-bold text-[#0A0A0A]">Bridal Social Proof</p>
          <p className="text-[11px] text-neutral-600 leading-snug">
            Fashion creators &amp; stylists inspiring real wedding desire.
          </p>
        </div>

        <div className="rounded-2xl bg-[#0A0A0A] text-white border-2 border-[#EC5200] p-4 space-y-2 shadow-lg">
          <div className="w-9 h-9 rounded-xl bg-[#EC5200] text-white flex items-center justify-center">
            <Store className="w-5 h-5" />
          </div>
          <p className="font-display text-sm font-bold text-white">Verified Bookings</p>
          <p className="text-[11px] text-neutral-300 leading-snug">
            Showroom walk-ins, WhatsApp video-calls &amp; D2C checkouts.
          </p>
        </div>
      </div>

      {/* Bottom Trust Strip */}
      <div className="rounded-2xl bg-orange-50 border border-[#EC5200]/35 px-4 py-3.5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <ShieldCheck className="w-4 h-4 text-[#EC5200] shrink-0" />
          <span className="text-xs font-bold text-[#0A0A0A]">
            Engineered for High-Ticket Trust &amp; Seasonal Peaks
          </span>
        </div>
        <span className="text-[10px] font-bold uppercase tracking-wider text-[#EC5200] shrink-0">
          M² LUXURY
        </span>
      </div>
    </div>
  </div>
);

// ============================================================================
// CUSTOM ARCHITECTURAL VISUAL 3 (LEFT PANEL FOR NARRATIVE SECTION 2)
// Pure White Jewellery Demand & Seasonal Trajectory Card Matching FMCG Style
// ============================================================================

const JewelleryGrowthTrajectoryVisual = () => (
  <div className="rounded-3xl bg-white text-[#0A0A0A] border-2 border-neutral-200 p-6 sm:p-8 shadow-2xl relative overflow-hidden">
    <div className="space-y-5">
      {/* Top Bar */}
      <div className="flex items-center justify-between pb-3.5 border-b border-neutral-200">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#EC5200]">
            Year-Round + Festive Scale
          </span>
          <p className="font-display text-base font-bold text-[#0A0A0A] mt-0.5">
            Discovery &rarr; Desire &rarr; Showroom Dominance
          </p>
        </div>
        <span className="px-3 py-1 rounded-full bg-[#EC5200] text-white text-[10px] font-bold uppercase tracking-wider">
          3.9x Footfall
        </span>
      </div>

      {/* Rising Seasonal Demand Curve inside Obsidian Frame */}
      <div className="rounded-2xl bg-[#0A0A0A] p-5 text-white relative overflow-hidden">
        <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider mb-3">
          <span className="text-neutral-400">Bridal &amp; Festive Demand Curve</span>
          <span className="text-[#EC5200]">Showroom + D2C + NRI</span>
        </div>

        <svg className="w-full h-36" viewBox="0 0 360 120" fill="none">
          <line x1="0" y1="30" x2="360" y2="30" stroke="rgba(255,255,255,0.08)" strokeDasharray="4 4" />
          <line x1="0" y1="70" x2="360" y2="70" stroke="rgba(255,255,255,0.08)" strokeDasharray="4 4" />
          <line x1="0" y1="108" x2="360" y2="108" stroke="rgba(255,255,255,0.08)" strokeDasharray="4 4" />

          {/* Area Fill */}
          <path
            d="M16 104 L95 76 L165 56 L238 66 L336 16 L336 114 L16 114 Z"
            fill="url(#jewelOrangeArea)"
          />

          {/* Bold Brand Orange Rising Curve */}
          <path
            d="M16 104 L95 76 L165 56 L238 66 L336 16"
            stroke="#EC5200"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polygon points="344,12 325,11 335,28" fill="#EC5200" />

          {/* Seasonal Nodes */}
          <circle cx="95" cy="76" r="4.5" fill="#FFFFFF" stroke="#EC5200" strokeWidth="2.5" />
          <circle cx="165" cy="56" r="4.5" fill="#FFFFFF" stroke="#EC5200" strokeWidth="2.5" />
          <circle cx="238" cy="66" r="4.5" fill="#FFFFFF" stroke="#EC5200" strokeWidth="2.5" />

          <defs>
            <linearGradient id="jewelOrangeArea" x1="180" y1="16" x2="180" y2="114" gradientUnits="userSpaceOnUse">
              <stop stopColor="#EC5200" stopOpacity="0.42" />
              <stop offset="1" stopColor="#EC5200" stopOpacity="0.02" />
            </linearGradient>
          </defs>
        </svg>

        <div className="flex items-center justify-between text-[9px] font-bold uppercase tracking-wider text-neutral-400 mt-1">
          <span>Brand Launch</span>
          <span>Akshaya Tritiya</span>
          <span>Wedding Season</span>
          <span className="text-[#EC5200]">Diwali / Dhanteras</span>
        </div>
      </div>

      {/* Bottom 3 Jewellery Conversion Drivers */}
      <div className="grid grid-cols-3 gap-2.5">
        <div className="rounded-xl bg-neutral-50 border border-neutral-200 p-3 text-center">
          <MapPin className="w-4 h-4 text-[#EC5200] mx-auto mb-1" />
          <p className="font-display text-xs font-bold text-[#0A0A0A]">Local SEO</p>
          <p className="text-[10px] text-neutral-500">City Top-3</p>
        </div>
        <div className="rounded-xl bg-neutral-50 border border-neutral-200 p-3 text-center">
          <MessageSquare className="w-4 h-4 text-[#EC5200] mx-auto mb-1" />
          <p className="font-display text-xs font-bold text-[#0A0A0A]">WhatsApp</p>
          <p className="text-[10px] text-neutral-500">VIP Concierge</p>
        </div>
        <div className="rounded-xl bg-orange-50 border border-[#EC5200]/35 p-3 text-center">
          <Calendar className="w-4 h-4 text-[#EC5200] mx-auto mb-1" />
          <p className="font-display text-xs font-bold text-[#0A0A0A]">Showroom</p>
          <p className="text-[10px] text-[#EC5200] font-bold">Bridal Slots</p>
        </div>
      </div>
    </div>
  </div>
);

// ============================================================================
// MAIN APPLICATION — MSQUAREMEDIA JEWELLERY INDUSTRY PAGE
// ============================================================================

export default function JewelleryPage() {
  // Interactive Jewellery Service Spotlight State
  const [activeServiceId, setActiveServiceId] = useState('luxury-branding-packaging');

  // Interactive Jewellery Brand Launch & Growth Form State
  const [selectedStageId, setSelectedStageId] = useState('starting-new');
  const [selectedSubcategory, setSelectedSubcategory] = useState('Fine Gold & Heritage Bridal');
  const [selectedChannels, setSelectedChannels] = useState([
    'Flagship Retail Showroom Footfall',
    'WhatsApp Video-Call Shopping & Concierge'
  ]);
  const [selectedServices, setSelectedServices] = useState(
    JEWELLERY_BUSINESS_STAGES[0].recommended
  );
  const [formState, setFormState] = useState({
    fullName: '',
    brandName: '',
    email: '',
    phone: '',
    city: '',
    collectionScale: '15 – 50 Hero Pieces / Bridal Launch',
    goal: 'Launch New Jewellery Brand From Scratch',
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

  // Switch Jewellery Business Stage & Smartly Pre-Fill Required Services
  const handleSelectBusinessStage = (stageObj) => {
    setSelectedStageId(stageObj.id);
    setSelectedServices(stageObj.recommended);
  };

  // Select All Launch Foundation Requirements from the Start-From-Scratch Blueprint
  const handleActivateLaunchKit = () => {
    const starterStage = JEWELLERY_BUSINESS_STAGES[0];
    setSelectedStageId(starterStage.id);
    setSelectedServices(JEWELLERY_SERVICES_MATRIX.map((s) => s.title));
    setFormState((prev) => ({
      ...prev,
      goal: 'Launch New Jewellery Brand From Scratch',
      notes:
        'Interested in the complete Start-From-Scratch Jewellery Brand Launch Blueprint (Identity, Packaging, Macro & Model Shoots, Digital Catalog & Launch Marketing).'
    }));
    setFormSubmitted(false);
    scrollToSection('jewellery-consultation-form');
  };

  // Toggle sales channel
  const toggleChannel = (ch) => {
    setSelectedChannels((prev) =>
      prev.includes(ch) ? prev.filter((item) => item !== ch) : [...prev, ch]
    );
  };

  // Toggle service in form
  const toggleFormService = (title) => {
    setSelectedServices((prev) =>
      prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title]
    );
  };

  // Prefill & jump to Jewellery brief form
  const jumpToJewelleryBrief = (serviceTitle = '', subcat = '') => {
    if (serviceTitle && !selectedServices.includes(serviceTitle)) {
      setSelectedServices((prev) => [...prev, serviceTitle]);
    }
    if (subcat) {
      setSelectedSubcategory(subcat);
    }
    setFormSubmitted(false);
    scrollToSection('jewellery-consultation-form');
  };

  // Submit handler
  const handleFormSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  const activeServiceObj =
    JEWELLERY_SERVICES_MATRIX.find((s) => s.id === activeServiceId) ||
    JEWELLERY_SERVICES_MATRIX[0];

  const activeStageObj =
    JEWELLERY_BUSINESS_STAGES.find((st) => st.id === selectedStageId) ||
    JEWELLERY_BUSINESS_STAGES[0];

  // Icon helper
  const renderIcon = (key, cls = 'w-5 h-5') => {
    switch (key) {
      case 'store':
        return <Store className={cls} />;
      case 'eye':
        return <Eye className={cls} />;
      case 'gem':
        return <Gem className={cls} />;
      case 'crown':
        return <Crown className={cls} />;
      case 'camera':
        return <Camera className={cls} />;
      case 'globe':
        return <Globe className={cls} />;
      case 'sparkles':
        return <Sparkles className={cls} />;
      case 'users':
        return <Users className={cls} />;
      case 'trending':
        return <TrendingUp className={cls} />;
      default:
        return <Gem className={cls} />;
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
        /* Signature Layered Offset CTA Button Matching Upper Industry Format in M² Palette */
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
          SECTION 1: UPPER EXECUTIVE HERO — "WHERE HERITAGE MEETS DIGITAL STORYTELLING"
          Mirrors Exact Upper Industry Design Format: Obsidian #0A0A0A + #EC5200 Glow
          + Right Bold "#We Love Problems" Jewellery Box
      ===================================================================== */}
      <section className="relative overflow-hidden bg-[#0A0A0A] border-b border-neutral-800">
        <div className="pointer-events-none absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#EC5200] via-orange-400 to-[#EC5200]" />
        <div className="pointer-events-none absolute -top-24 right-0 w-[560px] h-[560px] rounded-full bg-[#EC5200]/25 blur-[130px]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Copy Flow */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#EC5200]/45 bg-[#EC5200]/15 text-[#EC5200] text-[11px] font-bold uppercase tracking-[0.18em]">
                <Gem className="w-3.5 h-3.5" />
                <span>Industries We Scale &bull; Jewellery Sector</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.06]">
                Where Heritage Meets{' '}
                <span className="text-[#EC5200]">Digital Storytelling</span>
              </h1>

              <p className="text-base sm:text-lg text-neutral-300 max-w-2xl leading-relaxed">
                At <strong className="text-white">Msquaremedia</strong>, we blend luxury editorial craft with performance strategy to turn jewellery craftsmanship into lasting buyer desire. Whether launching a brand-new lab-grown diamond label, shifting from B2B wholesale to B2C retail, or scaling a heritage showroom&rsquo;s bridal footfall—we engineer every visual, story, and funnel required to shine.
              </p>

              {/* Layered CONTACT US CTA + Start-From-Scratch Jump */}
              <div className="flex flex-wrap items-center gap-4 pt-3">
                <button
                  type="button"
                  onClick={() => scrollToSection('jewellery-consultation-form')}
                  className="m2-layered-btn-dark inline-flex items-center gap-2.5 px-9 py-4 rounded-xl bg-[#EC5200] hover:bg-[#FF620F] text-white font-display text-xs sm:text-sm font-bold uppercase tracking-[0.16em]"
                >
                  <span>CONTACT US</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('jewellery-launch-requirements')}
                  className="inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-white hover:bg-neutral-100 text-[#0A0A0A] text-xs sm:text-sm font-bold tracking-wide transition-all"
                >
                  <span>What a Jewellery Brand Needs to Start</span>
                  <ArrowDownRight className="w-4 h-4 text-[#EC5200]" />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-5 border-t border-white/10 text-xs font-semibold text-neutral-300">
                <span className="inline-flex items-center gap-1.5">
                  <Crown className="w-4 h-4 text-[#EC5200]" />
                  Luxury Brand &amp; Box Packaging
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Camera className="w-4 h-4 text-[#EC5200]" />
                  Macro &amp; Bridal Model Shoots
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Store className="w-4 h-4 text-[#EC5200]" />
                  Showroom Footfall &amp; D2C Scale
                </span>
              </div>
            </div>

            {/* Right Bold Visual Box Matching Upper Format */}
            <div className="lg:col-span-5">
              <JewelleryProblemsHeroBox
                onTriggerContact={() => scrollToSection('jewellery-consultation-form')}
              />
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SIGNATURE BRAND ORANGE MARQUEE TICKER (JEWELLERY FOCUS)
      ===================================================================== */}
      <div className="bg-[#EC5200] text-white py-3.5 overflow-hidden border-y border-orange-500/40">
        <div className="m2-marquee flex items-center gap-8 text-xs font-bold uppercase tracking-[0.2em]">
          <span>Luxury Jewellery Branding</span>
          <span>&bull;</span>
          <span>Macro Product &amp; Bridal Shoots</span>
          <span>&bull;</span>
          <span>Jewellery Website &amp; WhatsApp Concierge</span>
          <span>&bull;</span>
          <span>Bridal Influencer Campaigns</span>
          <span>&bull;</span>
          <span>Showroom Footfall Ads</span>
          <span>&bull;</span>
          <span>Festive &amp; Wedding Launches</span>
          <span>&bull;</span>
          <span>Luxury Jewellery Branding</span>
          <span>&bull;</span>
          <span>Macro Product &amp; Bridal Shoots</span>
          <span>&bull;</span>
          <span>Jewellery Website &amp; WhatsApp Concierge</span>
          <span>&bull;</span>
          <span>Bridal Influencer Campaigns</span>
          <span>&bull;</span>
          <span>Showroom Footfall Ads</span>
          <span>&bull;</span>
          <span>Festive &amp; Wedding Launches</span>
          <span>&bull;</span>
        </div>
      </div>

      {/* =====================================================================
          SECTION 2: JEWELLERY IMPACT BENCHMARKS STRIP (PURE WHITE)
      ===================================================================== */}
      <section className="py-16 sm:py-20 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {JEWELLERY_BENCHMARKS.map((item) => (
              <div
                key={item.label}
                className="rounded-3xl bg-white border border-neutral-200 border-t-4 border-t-[#EC5200] p-7 shadow-md hover:shadow-lg transition-all space-y-4"
              >
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-2xl bg-orange-50 border border-[#EC5200]/25 flex items-center justify-center text-[#EC5200]">
                    {renderIcon(item.iconKey, 'w-5 h-5')}
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400">
                    M² Jewellery Impact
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
          SECTION 3: "CRAFTSMANSHIP THAT CAPTIVATES, STRATEGIES THAT DRIVE FOOTFALL"
          Mirrors FMCG Narrative Section 1 — Pure White Visual Left, Narrative & CTA Right
      ===================================================================== */}
      <section className="py-20 sm:py-28 bg-neutral-50 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left Pure White Luxury Desire Loop Visual */}
            <div className="lg:col-span-5">
              <JewelleryDesireLoopVisual />
            </div>

            {/* Right Narrative Copy */}
            <div className="lg:col-span-7 space-y-6">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.22em] text-[#EC5200]">
                Built for Luxury &amp; Trust
              </span>

              <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#0A0A0A] leading-[1.08]">
                Craftsmanship That Captivates, Strategies That Drive Footfall
              </h2>

              <div className="h-0.5 w-full bg-gradient-to-r from-[#EC5200] via-neutral-300 to-transparent" />

              <div className="space-y-4 text-sm sm:text-base text-neutral-600 leading-relaxed">
                <p>
                  At <strong className="text-[#0A0A0A]">Msquaremedia</strong>, we understand that jewellery is never an impulse commodity—it is an emotional, high-trust milestone. Whether a family is shortlisting bridal gold or a modern buyer is exploring certified solitaires, your digital presence must project the exact prestige of your finest craftsmanship.
                </p>
                <p>
                  Partnering with <strong className="text-[#0A0A0A]">Msquaremedia</strong> means uniting magazine-grade visual artistry with measurable showroom and e-commerce economics. From sculpting royal brand identities and executing macro bridal model shoots to launching pin-code targeted footfall ads, bridal creator collaborations, and local SEO—we turn digital admiration into booked showroom counters and Pan-India orders.
                </p>
                <p className="font-semibold text-[#0A0A0A]">
                  Work with an agency that understands both luxury aesthetics and jewellery buyer psychology—Msquaremedia is your dedicated growth partner.
                </p>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => scrollToSection('jewellery-consultation-form')}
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
          SECTION 4: MANDATORY START-FROM-SCRATCH BLUEPRINT (REQUESTED FEATURE)
          "Services Required to Start a Jewellery Brand From Day One"
          Pure White Canvas + 4 Chronological Launch Phases + 1-Click Prefill CTA
      ===================================================================== */}
      <section
        id="jewellery-launch-requirements"
        className="py-20 sm:py-28 bg-white border-b border-neutral-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.22em] text-[#EC5200]">
                <Compass className="w-4 h-4" />
                <span>Start-to-Scale Jewellery Brand Requirements</span>
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0A0A0A] mt-2 leading-tight">
                What Services Does a Jewellery Brand Need to Start From Scratch?
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 mt-3 leading-relaxed">
                Launching a new jewellery showroom, lab-grown D2C label, or shifting from B2B to B2C requires the right sequence. Skipping brand identity or macro photography before running ads burns capital—here is the exact four-phase requirement stack we build for jewellery founders.
              </p>
            </div>
            <button
              type="button"
              onClick={handleActivateLaunchKit}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#0A0A0A] hover:bg-[#EC5200] text-white text-xs font-bold transition-colors shrink-0 self-start lg:self-end"
            >
              <span>Select Full Launch Blueprint</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* 4-Phase Mandatory Starting Requirements Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {JEWELLERY_STARTUP_REQUIREMENTS.map((req) => (
              <div
                key={req.phase}
                className="rounded-3xl bg-neutral-50 border border-neutral-200 hover:border-[#EC5200] p-7 sm:p-8 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-full bg-[#EC5200] text-white text-[10px] font-bold uppercase tracking-widest">
                      {req.phase} &bull; {req.tag}
                    </span>
                    <span className="text-[11px] font-bold text-neutral-400 uppercase tracking-wider">
                      Mandatory Step
                    </span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0A0A0A]">
                    {req.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                    <strong className="text-[#0A0A0A]">Why it&rsquo;s essential:</strong>{' '}
                    {req.whyMandatory}
                  </p>
                </div>

                <div className="rounded-2xl bg-white border border-neutral-200 border-l-4 border-l-[#EC5200] p-5 space-y-2.5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#EC5200]">
                    Required Services Included
                  </p>
                  <ul className="space-y-2">
                    {req.requiredServices.map((srv) => (
                      <li
                        key={srv}
                        className="flex items-start gap-2.5 text-xs sm:text-sm font-semibold text-[#0A0A0A]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#EC5200] shrink-0 mt-0.5" />
                        <span>{srv}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 5: "YOU CRAFT THE MASTERPIECE, WE BRING THE SPOTLIGHT" BANNER
          Mirrors FMCG Bold Brand Orange Banner
      ===================================================================== */}
      <section className="py-16 sm:py-20 bg-neutral-50 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl bg-gradient-to-br from-[#EC5200] via-[#DF4B00] to-[#B83B00] p-10 sm:p-16 text-center space-y-5 shadow-2xl overflow-hidden">
            <div className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-white/10 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-black/20 blur-3xl" />

            <div className="relative z-10 space-y-5 max-w-3xl mx-auto">
              <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight">
                You Craft the Masterpiece, We Bring the Spotlight
              </h2>
              <p className="text-base sm:text-xl text-white/95 font-medium leading-relaxed">
                From heritage bridal collections to modern solitaire startups, we power jewellery brands with editorial luxury and measurable showroom growth.
              </p>
              <div className="pt-3">
                <button
                  type="button"
                  onClick={() => scrollToSection('jewellery-consultation-form')}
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
          SECTION 6: "WHAT DRIVES OUR JEWELLERY GROWTH STRATEGY?"
          Mirrors FMCG Narrative Section 2 — Obsidian Dark + Crisp Pure White Left Visual
      ===================================================================== */}
      <section className="py-20 sm:py-28 bg-[#0A0A0A] text-white border-b border-neutral-800 relative overflow-hidden">
        <div className="pointer-events-none absolute -bottom-24 right-0 w-[480px] h-[480px] rounded-full bg-[#EC5200]/20 blur-[130px]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left Pure White Seasonal Demand Curve Visual */}
            <div className="lg:col-span-5">
              <JewelleryGrowthTrajectoryVisual />
            </div>

            {/* Right Narrative Copy */}
            <div className="lg:col-span-7 space-y-6">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.22em] text-[#EC5200]">
                Luxury Psychology &amp; Seasonal Precision
              </span>

              <h2 className="font-display text-3xl sm:text-5xl font-bold text-white leading-[1.08]">
                What Drives Our Jewellery Growth Strategy?
              </h2>

              <div className="h-0.5 w-full bg-gradient-to-r from-[#EC5200] via-white/20 to-transparent" />

              <div className="space-y-4 text-sm sm:text-base text-neutral-300 leading-relaxed">
                <p>
                  Jewellery marketing demands elegance, cultural timing, and rock-solid buyer confidence. As a specialized luxury &amp; jewellery marketing partner, we craft tailored strategies that go far beyond generic festive discount posts. Our work pairs refined storytelling, high-precision macro shoots, and bridal creator advocacy to position your showroom as the natural first choice.
                </p>
                <p>
                  We don&rsquo;t just boost posts—we engineer full-year momentum anchored around India&rsquo;s highest-value buying calendars including <strong className="text-white">Akshaya Tritiya, Pushya Nakshatra, Wedding Seasons, Dhanteras, and Diwali</strong>. From capturing local &ldquo;best jeweller near me&rdquo; Google searches to booking private WhatsApp video-call appointments for NRI and outstation brides, we help your jewellery brand not just sparkle, but lead.
                </p>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => scrollToSection('jewellery-consultation-form')}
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
          SECTION 7: INTERACTIVE 6-PILLAR JEWELLERY SERVICES ECOSYSTEM (PURE WHITE)
      ===================================================================== */}
      <section
        id="jewellery-services-ecosystem"
        className="py-20 sm:py-28 bg-white border-b border-neutral-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#EC5200]">
                Full-Funnel Jewellery Capabilities
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0A0A0A] mt-2 leading-tight">
                How We Build &amp; Scale Iconic Jewellery Brands
              </h2>
            </div>
            <p className="text-sm sm:text-base text-neutral-600 max-w-md leading-relaxed">
              Click any of our six specialized jewellery service pillars below to inspect exact studio deliverables and add them to your custom plan.
            </p>
          </div>

          {/* 6 Interactive Jewellery Service Tiles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
            {JEWELLERY_SERVICES_MATRIX.map((svc) => {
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

          {/* Active Jewellery Service Deep-Dive Card */}
          <div className="rounded-3xl bg-neutral-50 border-2 border-[#EC5200]/45 p-7 sm:p-10 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-block px-3 py-1 rounded-full bg-[#EC5200] text-white text-[10px] font-bold uppercase tracking-wider">
                Jewellery Pillar {activeServiceObj.num} &bull; {activeServiceObj.tag}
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
                  onClick={() => jumpToJewelleryBrief(activeServiceObj.title)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0A0A0A] hover:bg-[#EC5200] text-white text-xs sm:text-sm font-bold transition-colors"
                >
                  <span>Include {activeServiceObj.title} in My Plan</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-white border border-neutral-200 border-l-4 border-l-[#EC5200] p-6 shadow-sm space-y-3">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#EC5200]">
                  Key Jewellery Deliverables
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
          SECTION 8: SPECIALIZED JEWELLERY SUB-CATEGORIES WE SERVE (LIGHT + WHITE CARDS)
      ===================================================================== */}
      <section className="py-20 bg-neutral-50 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#EC5200]">
                Jewellery Niche Mastery
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0A0A0A] mt-2 leading-tight">
                Tailored Playbooks Across Every Jewellery Vertical
              </h2>
            </div>
            <p className="text-sm text-neutral-600 max-w-md leading-relaxed">
              A bridal Polki house sells differently than a lab-grown D2C startup. Select your niche below to pre-fill a tailored consultation roadmap.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {JEWELLERY_SUBCATEGORIES.map((cat, idx) => (
              <div
                key={cat.id}
                className="group rounded-3xl bg-white border border-neutral-200 hover:border-[#EC5200] p-6 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between space-y-4"
              >
                <div>
                  <span className="font-display text-xs font-bold text-[#EC5200]">
                    NICHE 0{idx + 1}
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
                  onClick={() => jumpToJewelleryBrief('', cat.title)}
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
          SECTION 9: LAUNCH-TO-LEGACY 4-STEP PROCESS (OBSIDIAN + PURE WHITE CARDS)
      ===================================================================== */}
      <section className="py-20 bg-[#0A0A0A] text-white border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#EC5200]">
              From Launch to Legacy
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2">
              How We Turn Jewellery Collections Into Most-Desired Brands
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {JEWELLERY_MOMENTUM_STEPS.map((item) => (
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
          SECTION 10: ASYMMETRIC SPLIT BRAND ORANGE BANNER (MIRRORS FMCG FORMAT)
          "Still Unsure? We'll help you unlock the right luxury channels and launch plan."
      ===================================================================== */}
      <section className="py-16 sm:py-20 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-[#EC5200] text-white p-8 sm:p-14 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative overflow-hidden">
            <div className="pointer-events-none absolute -right-24 -bottom-24 w-72 h-72 rounded-full bg-black/20 blur-3xl" />

            <div className="lg:col-span-7 relative z-10">
              <p className="font-display text-3xl sm:text-5xl font-bold text-[#0A0A0A] leading-tight">
                Still Unsure?
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold text-white leading-[1.1] mt-1">
                We&rsquo;ll help you unlock the right luxury channels and launch plan.
              </h2>
            </div>

            <div className="lg:col-span-5 relative z-10 space-y-5 lg:pl-6">
              <p className="text-sm sm:text-lg text-white/95 font-medium leading-relaxed">
                From macro bridal shoots to showroom footfall ads, we build what iconic jewellery brands need.
              </p>
              <button
                type="button"
                onClick={() => scrollToSection('jewellery-consultation-form')}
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
          SECTION 11: INTERACTIVE JEWELLERY BRAND REQUIREMENT BUILDER (LIGHT + WHITE)
          Auto-Pre-Fills Required Services Based on Starting / Scaling Stage
      ===================================================================== */}
      <section
        id="jewellery-consultation-form"
        className="py-20 sm:py-28 bg-neutral-50 border-b border-neutral-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Pure White Luxury Strategy Desk Summary */}
            <div className="lg:col-span-4 rounded-3xl bg-white border border-neutral-200 border-t-4 border-t-[#EC5200] p-7 shadow-lg space-y-6 lg:sticky lg:top-8">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#EC5200]">
                  M² Jewellery Strategy Desk
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0A0A0A] mt-1 leading-tight">
                  Configure Your Jewellery Brand Requirements
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 mt-2 leading-relaxed">
                  Select your current brand stage—whether starting from zero or scaling a legacy showroom—and we auto-suggest the exact required services.
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-neutral-200">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                    Current Business Stage
                  </p>
                  <span className="inline-block mt-1.5 px-3 py-1 rounded-full bg-[#0A0A0A] text-white text-xs font-bold">
                    {activeStageObj.label}
                  </span>
                </div>

                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                    Jewellery Niche
                  </p>
                  <span className="inline-block mt-1.5 px-3 py-1 rounded-full bg-[#EC5200] text-white text-xs font-bold">
                    {selectedSubcategory}
                  </span>
                </div>

                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                    Selected Required Services ({selectedServices.length})
                  </p>
                  <ul className="mt-2 space-y-1.5">
                    {selectedServices.length > 0 ? (
                      selectedServices.map((s) => (
                        <li
                          key={s}
                          className="flex items-start gap-2 text-xs font-semibold text-neutral-700"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#EC5200] shrink-0 mt-0.5" />
                          <span>{s}</span>
                        </li>
                      ))
                    ) : (
                      <li className="text-xs text-neutral-400 italic">None selected yet</li>
                    )}
                  </ul>
                </div>

                <div className="rounded-2xl bg-neutral-50 border border-neutral-200 p-4 space-y-2 text-xs text-neutral-700">
                  <div className="flex items-center gap-2 font-bold text-[#0A0A0A]">
                    <ShieldCheck className="w-4 h-4 text-[#EC5200] shrink-0" />
                    <span>Secured Showroom &amp; Private Studio Shoots</span>
                  </div>
                  <div className="flex items-center gap-2 font-bold text-[#0A0A0A]">
                    <Award className="w-4 h-4 text-[#EC5200] shrink-0" />
                    <span>Ahmedabad HQ &bull; Pan-India &amp; NRI Reach</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Pure White Interactive Jewellery Requirement Form */}
            <div className="lg:col-span-8 rounded-3xl bg-white border border-neutral-200 shadow-xl p-6 sm:p-10">
              {formSubmitted ? (
                <div className="rounded-2xl bg-neutral-50 border border-neutral-200 border-l-4 border-l-[#EC5200] p-7 space-y-4">
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#EC5200]">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Jewellery Consultation Brief Logged</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#0A0A0A]">
                    Our Luxury Brand Strategists Are Preparing Your Roadmap!
                  </h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">
                    Thank you, <strong>{formState.fullName || 'Partner'}</strong>. We have received your brief for{' '}
                    <strong>{formState.brandName || 'your jewellery brand'}</strong> (
                    <strong>{activeStageObj.label}</strong> &bull;{' '}
                    <strong>{selectedSubcategory}</strong>) covering{' '}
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
                        city: '',
                        collectionScale: '15 – 50 Hero Pieces / Bridal Launch',
                        goal: 'Launch New Jewellery Brand From Scratch',
                        notes: ''
                      });
                    }}
                    className="px-6 py-2.5 rounded-full bg-[#EC5200] hover:bg-[#FF620F] text-white text-xs font-bold"
                  >
                    Submit Another Jewellery Brief
                  </button>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-7">
                  {/* Step 1: Select Jewellery Business Stage (Auto-Pre-Fills Required Services) */}
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <label className="text-xs font-bold uppercase tracking-[0.16em] text-[#0A0A0A]">
                        1. Select Your Jewellery Brand Stage
                      </label>
                      <span className="text-[11px] font-bold text-[#EC5200] bg-orange-50 px-2.5 py-0.5 rounded-full">
                        Auto-Pre-Fills Required Services
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {JEWELLERY_BUSINESS_STAGES.map((st) => {
                        const active = selectedStageId === st.id;
                        return (
                          <button
                            type="button"
                            key={st.id}
                            onClick={() => handleSelectBusinessStage(st)}
                            className={`text-left px-4 py-3.5 rounded-2xl border-2 transition-all flex items-start justify-between gap-2 ${
                              active
                                ? 'bg-[#0A0A0A] text-white border-[#EC5200] shadow-md'
                                : 'bg-neutral-50 text-[#0A0A0A] border-neutral-200 hover:border-[#EC5200]/50'
                            }`}
                          >
                            <div>
                              <p className="text-xs sm:text-sm font-bold">{st.label}</p>
                              <p
                                className={`text-[10px] mt-0.5 ${
                                  active ? 'text-neutral-300' : 'text-neutral-500'
                                }`}
                              >
                                {st.sub}
                              </p>
                            </div>
                            <span
                              className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                                active ? 'bg-[#EC5200] text-white' : 'border border-neutral-300 bg-white'
                              }`}
                            >
                              {active && <Check className="w-2.5 h-2.5" />}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Step 2: Select Jewellery Category */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-[0.16em] text-[#0A0A0A] mb-3">
                      2. Select Your Jewellery Category
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                      {JEWELLERY_SUBCATEGORIES.map((cat) => {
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

                  {/* Step 3: Required Services Checklist (Pre-Filled & Customizable) */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-[0.16em] text-[#0A0A0A] mb-3">
                      3. Required Services to Start or Scale (Customize Anytime)
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {JEWELLERY_SERVICES_MATRIX.map((svc) => {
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

                  {/* Step 4: Sales & Discovery Channels */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-[0.16em] text-[#0A0A0A] mb-3">
                      4. Target Sales &amp; Booking Channels
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {JEWELLERY_SALES_CHANNELS.map((ch) => {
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

                  {/* Step 5: Contact & Showroom Context */}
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
                          Jewellery Brand / Showroom Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formState.brandName}
                          onChange={(e) =>
                            setFormState({ ...formState, brandName: e.target.value })
                          }
                          placeholder="Your jewellery house or brand name"
                          className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm focus:outline-none focus:border-[#EC5200]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                          Work Email *
                        </label>
                        <input
                          type="email"
                          required
                          value={formState.email}
                          onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                          placeholder="you@jewellers.com"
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
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                          Showroom City / Target Market
                        </label>
                        <input
                          type="text"
                          value={formState.city}
                          onChange={(e) => setFormState({ ...formState, city: e.target.value })}
                          placeholder="e.g. Ahmedabad, Rajkot, Surat"
                          className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm focus:outline-none focus:border-[#EC5200]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                          Collection / Shoot Scale
                        </label>
                        <select
                          value={formState.collectionScale}
                          onChange={(e) =>
                            setFormState({ ...formState, collectionScale: e.target.value })
                          }
                          className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm focus:outline-none focus:border-[#EC5200]"
                        >
                          <option value="15 – 50 Hero Pieces / Bridal Launch">
                            15 – 50 Hero Pieces / Bridal Launch
                          </option>
                          <option value="50 – 150 SKUs (Catalog & D2C Store)">
                            50 – 150 SKUs (Catalog &amp; D2C Store)
                          </option>
                          <option value="Multi-Collection Showroom Portfolio">
                            Multi-Collection Showroom Portfolio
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
                          <option value="Launch New Jewellery Brand From Scratch">
                            Launch New Jewellery Brand From Scratch
                          </option>
                          <option value="Drive Bridal & Festive Showroom Footfall">
                            Drive Bridal &amp; Festive Showroom Footfall
                          </option>
                          <option value="Transition From B2B Wholesale to B2C Brand">
                            Transition From B2B Wholesale to B2C Brand
                          </option>
                          <option value="Scale D2C Online & NRI Video-Call Orders">
                            Scale D2C Online &amp; NRI Video-Call Orders
                          </option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                        Collection Vision, Launch Season &amp; Special Notes
                      </label>
                      <textarea
                        rows={3}
                        value={formState.notes}
                        onChange={(e) => setFormState({ ...formState, notes: e.target.value })}
                        placeholder="Tell us about your jewellery line (22K gold, diamond, lab-grown, polki), target launch season, or showroom details..."
                        className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm focus:outline-none focus:border-[#EC5200]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 py-4 rounded-full bg-[#EC5200] hover:bg-[#FF620F] text-white text-sm font-bold tracking-wide transition-all shadow-lg shadow-[#EC5200]/25"
                    >
                      <Send className="w-4 h-4" />
                      <span>Send Jewellery Brand Requirement</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 12: FAQ ACCORDION (PURE WHITE)
      ===================================================================== */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#EC5200]">
              Jewellery Sector Clarity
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