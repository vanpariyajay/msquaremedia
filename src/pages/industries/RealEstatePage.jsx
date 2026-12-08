import React, { useState } from 'react';
import {
  Building2,
  Home,
  Landmark,
  MapPin,
  Compass,
  Video,
  Globe,
  Search,
  TrendingUp,
  ShieldCheck,
  CheckCircle2,
  Check,
  ArrowRight,
  ArrowDownRight,
  Send,
  ChevronDown,
  Award,
  Calendar,
  MessageSquare,
  Eye,
  Layers,
  Sparkles,
  KeyRound,
  FileText,
  Users
} from 'lucide-react';

// ============================================================================
// DATA MODELS — MSQUAREMEDIA REAL ESTATE INDUSTRY PAGE (ZERO PRICING)
// ============================================================================

const REAL_ESTATE_BENCHMARKS = [
  {
    value: '3.8x',
    label: 'Verified Weekend Site Visits',
    sub: 'Converting high-intent homebuyer and investor inquiries into scheduled sample-flat walk-ins rather than cold, unreachable form fills.',
    iconKey: 'calendar'
  },
  {
    value: '-42%',
    label: 'Lower Cost Per Qualified Lead',
    sub: 'Multi-step buyer qualification, hyper-local pin-code targeting, and high-retention walkthrough Reels that filter out junk inquiries.',
    iconKey: 'trending'
  },
  {
    value: '100%',
    label: 'RERA-Ready & CRM Synced',
    sub: 'Every brochure gate, landing page, and WhatsApp lead routes instantaneously to your sales desk CRM with clean compliance.',
    iconKey: 'shield'
  }
];

// Mandatory Real Estate Sub-Categories We Scale
const REAL_ESTATE_SUBCATEGORIES = [
  {
    id: 'luxury-residential',
    title: 'Luxury Residential Towers & Penthouses',
    examples: '3/4/5 BHK Sky Villas, High-Rise Apartments & Landmark Residences',
    focus: 'Prestige project branding, cinematic drone & sample-flat Reels, HNI/NRI targeting & private site-visit booking.'
  },
  {
    id: 'plotting-villas',
    title: 'Plotting, Weekend Villas & Townships',
    examples: 'NA Plotted Developments, Farmhouse Schemes & Integrated Townships',
    focus: 'Connectivity-first aerial storytelling, AI lifestyle staging, investment ROI narratives & weekend site-tour drives.'
  },
  {
    id: 'commercial-retail',
    title: 'Commercial Parks, Offices & Retail',
    examples: 'Corporate Towers, Showrooms, Co-Working Hubs & Business Parks',
    focus: 'LinkedIn & Google Search B2B capture, rental-yield positioning, interactive floor plates & investor decks.'
  },
  {
    id: 'mid-segment-housing',
    title: 'Mid-Segment & Family Housing',
    examples: '2/3 BHK Smart Homes, First-Time Buyer Communities & Urban Corridors',
    focus: 'High-volume vernacular Reels, hyper-local radius Meta ads, instant WhatsApp brochure delivery & loan-clarity copy.'
  },
  {
    id: 'channel-partners',
    title: 'Channel Partners & Real Estate Advisory',
    examples: 'Multi-Project Consultancies, Mandate Firms & Luxury Brokerages',
    focus: 'Founder personal branding Reels, multi-listing SEO portals, lead-nurturing automations & rapid project launches.'
  },
  {
    id: 'architecture-interiors',
    title: 'Architecture & Luxury Interior Studios',
    examples: 'Turnkey Interior Designers, Landscape Architects & Bespoke Builders',
    focus: 'Editorial portfolio websites, before-after transformation Reels, Pinterest/Instagram luxury grids & HNI lead capture.'
  }
];

// Integrated Msquaremedia Real Estate Services Matrix (6 Core Sector Pillars)
const REAL_ESTATE_SERVICES_MATRIX = [
  {
    id: 'project-branding',
    num: '01',
    title: 'Project Branding, Naming & Luxury Brochures',
    tag: 'Command Landmark Prestige',
    iconKey: 'landmark',
    summary:
      'Before a tower even rises above the plinth, buyers invest in the vision. We craft memorable project names, architectural emblems, luxury coffee-table brochures, hoarding layouts, and sample-flat signage that command premium per-sq.ft. positioning.',
    deliverables: [
      'Project Naming, Architectural Logo & Visual Identity System',
      'Digital & Print Luxury Brochure, Floor-Plan & Amenity Decks',
      'Site Hoardings, Experience-Center Branding & Sales Collateral'
    ]
  },
  {
    id: 'walkthrough-drone-reels',
    num: '02',
    title: 'Walkthrough, Drone & High-Velocity Reels',
    tag: 'Sell Spaces Emotionally',
    iconKey: 'video',
    summary:
      'Static elevation renders no longer stop modern homebuyers from scrolling. Our on-site production crew shoots sweeping drone connectivity films, sunlit sample-flat walkthroughs, and presenter-led Reels that make prospects feel at home before visiting.',
    deliverables: [
      'Consolidated Monthly On-Site Video Shoots & Drone Aerials',
      '15+ High-Retention Sample-Flat & Amenity Walkthrough Reels',
      'Construction Progress Updates & Anchor-Led Project Tours'
    ]
  },
  {
    id: 'project-landing-web',
    num: '03',
    title: 'High-Converting Project Websites & Portals',
    tag: 'Zero-Friction Site Visits',
    iconKey: 'globe',
    summary:
      'Sending paid real estate traffic to a slow or cluttered corporate homepage burns ad spend. We engineer lightning-fast, RERA-ready project landing pages with interactive 2/3/4 BHK floor plans, neighborhood maps, and instant WhatsApp brochure gates.',
    deliverables: [
      'Mobile-First Project Microsite & Developer Portfolio Portal',
      'Interactive Unit Configurations, Floor Plans & Amenity Galleries',
      'Instant Brochure PDF Delivery Wired to WhatsApp & Sales CRM'
    ]
  },
  {
    id: 'site-visit-ads',
    num: '04',
    title: 'Qualified Site-Visit Performance Ads',
    tag: 'Filter Out Junk Inquiries',
    iconKey: 'trending',
    summary:
      'Volume without intent wastes your sales team’s weekend. We run tightly segmented Google Search, YouTube, and Meta lead campaigns using budget-qualifying questions, pin-code corridors, and NRI investor audiences to deliver serious buyers.',
    deliverables: [
      'High-Intent Google Search Ads ("3 BHK Luxury Flats in...")',
      'Meta Qualifying Lead Forms & Click-to-WhatsApp Site-Visit Ads',
      'NRI, Investor & HNI Retargeting With Server-Side Meta CAPI'
    ]
  },
  {
    id: 'ai-3d-visualization',
    num: '05',
    title: 'AI Lifestyle Staging & 3D Concept Visuals',
    tag: 'Sell Pre-Launch Inventory',
    iconKey: 'sparkles',
    summary:
      'Launching before the sample flat is constructed? Our AI & Motion studio transforms raw architectural elevations into golden-hour dusk-to-dawn Reels, furnished interior mood visuals, and seasonal launch ads in days instead of months.',
    deliverables: [
      'AI-Synthesized Dusk-to-Dawn Architectural Motion Reels',
      'Furnished Interior & Balcony Lifestyle Staging Visuals',
      'Multi-Variant Festive & Pre-Launch EOI Ad Creatives'
    ]
  },
  {
    id: 'real-estate-seo-crm',
    num: '06',
    title: 'Local Real Estate SEO & CRM Automation',
    tag: 'Compounding Organic Buyers',
    iconKey: 'search',
    summary:
      'Own your micro-market on Google Search and Google Maps when families research corridors and builders. We pair neighborhood SEO with instant CRM routing and automated WhatsApp follow-ups so zero hot leads go cold.',
    deliverables: [
      'Micro-Market & Corridor Real Estate SEO + Google Maps Rank',
      'Real-Time Lead Sync to Sell.Do, Salesforce, HubSpot or Sheets',
      'Automated WhatsApp Location Pin, Brochure & Visit Reminders'
    ]
  }
];

// MANDATORY START-TO-SOLD-OUT REAL ESTATE MARKETING BLUEPRINT
const REAL_ESTATE_MANDATORY_REQUIREMENTS = [
  {
    phase: 'PHASE 01',
    tag: 'Project Prestige',
    title: 'Landmark Identity, Luxury Brochure & RERA Collateral',
    whyMandatory:
      'Real estate is a family’s biggest financial decision—before launching EOI or ads, your project identity, brochure typography, and site branding must signal developer reliability and long-term appreciation.',
    requiredServices: [
      'Distinctive Project Name, Architectural Emblem & Brand Guidelines',
      'Interactive Digital & Print Brochure With Clear Unit Floor Plans',
      'Experience-Center Visuals, Site Hoardings & RERA-Compliant Assets'
    ]
  },
  {
    phase: 'PHASE 02',
    tag: 'Visual Scale',
    title: 'Drone Aerials, Sample Flat Reels & AI Staging',
    whyMandatory:
      'Buyers skip flat floor-plan PDFs—immersive vertical walkthrough Reels, neighborhood drone views, and golden-hour lifestyle visuals build instant emotional pull and double inquiry rates.',
    requiredServices: [
      '4K Drone Connectivity Films Highlighting Landmarks & Roads',
      'High-Velocity Monthly Sample Flat & Amenity Walkthrough Reels',
      'AI Lifestyle Staging & Pre-Launch Teaser Motion Cuts'
    ]
  },
  {
    phase: 'PHASE 03',
    tag: 'Conversion Hub',
    title: 'Project Microsite, Floor-Plan Explorer & WhatsApp Desk',
    whyMandatory:
      'Prospects research projects late at night with family—a fast, mobile-first project website with instant WhatsApp brochure download and site-visit booking captures intent immediately.',
    requiredServices: [
      'Sub-2-Second Project Landing Page With Unit Config Switchers',
      'One-Tap WhatsApp Brochure Delivery & Google Maps Site Pin',
      'Instant Sales CRM Sync & Automated Follow-Up Sequences'
    ]
  },
  {
    phase: 'PHASE 04',
    tag: 'Inventory Velocity',
    title: 'Qualified Buyer Ads, Local SEO & NRI Investor Funnels',
    whyMandatory:
      'Relying only on newspaper ads or cold brokers slows cash flow—full-funnel Google Search, qualified Meta campaigns, and creator tours keep weekend site-visit calendars consistently packed.',
    requiredServices: [
      'High-Intent Corridor Search Ads & Budget-Qualified Meta Leads',
      'NRI & Outstation Investor Campaigns With Video-Tour Scheduling',
      'Micro-Market Google Maps SEO & Construction Milestone Updates'
    ]
  }
];

// Real Estate 4-Stage Inventory Velocity Framework
const REAL_ESTATE_MOMENTUM_STEPS = [
  {
    step: '01',
    title: 'Micro-Market & Competitor Audit',
    desc: 'Benchmarking nearby projects, buyer search intent, corridor positioning, and current lead-to-site-visit drop-offs.'
  },
  {
    step: '02',
    title: 'Visual & Walkthrough Production',
    desc: 'Capturing drone aerials, sample-flat walkthrough Reels, AI lifestyle renders, and luxury brochure assets on schedule.'
  },
  {
    step: '03',
    title: 'Landing Page & CRM Lead Engine',
    desc: 'Deploying your fast project microsite, instant WhatsApp brochure desk, and budget-qualified Meta & Google ad funnels.'
  },
  {
    step: '04',
    title: 'Site-Visit Scale & Sold-Out Sprint',
    desc: 'Optimizing weekly creative hooks, retargeting warm prospects with milestone proofs, and accelerating final inventory closure.'
  }
];

// Real Estate Project Stages for Auto-Pre-Filling Required Services in Form
const REAL_ESTATE_PROJECT_STAGES = [
  {
    id: 'pre-launch-eoi',
    label: 'Pre-Launch / EOI Collection',
    sub: 'Need project branding, AI renders & early-bird buzz',
    recommended: [
      'Project Branding, Naming & Luxury Brochures',
      'AI Lifestyle Staging & 3D Concept Visuals',
      'High-Converting Project Websites & Portals',
      'Qualified Site-Visit Performance Ads'
    ]
  },
  {
    id: 'active-launch',
    label: 'Active Project Scaling Site Visits',
    sub: 'Boost weekend walk-ins with walkthrough Reels & ads',
    recommended: [
      'Walkthrough, Drone & High-Velocity Reels',
      'High-Converting Project Websites & Portals',
      'Qualified Site-Visit Performance Ads',
      'Local Real Estate SEO & CRM Automation'
    ]
  },
  {
    id: 'ready-to-move',
    label: 'Ready-to-Move / Final Inventory Push',
    sub: 'Close remaining units rapidly with real-site proof',
    recommended: [
      'Walkthrough, Drone & High-Velocity Reels',
      'Qualified Site-Visit Performance Ads',
      'Local Real Estate SEO & CRM Automation'
    ]
  },
  {
    id: 'developer-partner',
    label: 'Developer Brand / Channel Partner / Studio',
    sub: 'Build multi-project authority & inbound buyer trust',
    recommended: [
      'Project Branding, Naming & Luxury Brochures',
      'Walkthrough, Drone & High-Velocity Reels',
      'High-Converting Project Websites & Portals',
      'Local Real Estate SEO & CRM Automation'
    ]
  }
];

const REAL_ESTATE_BUYER_CHANNELS = [
  'Local Family Homebuyers (Pin-Code & Corridor Ads)',
  'NRI & Outstation Property Investors',
  'WhatsApp Instant Brochure & Site-Visit Desk',
  'Google Search ("3/4 BHK / Plots Near Me")',
  'Instagram Sample-Flat Walkthrough & Drone Reels',
  'CRM Auto-Routing (Sell.Do / HubSpot / Sheets)'
];

const FAQ_ITEMS = [
  {
    q: 'How does Msquaremedia filter out junk, unreachable, or low-budget real estate leads?',
    a: 'We never optimize for cheap raw clicks. We deploy multi-step qualifying questions (unit configuration, possession timeline, and corridor preference), clear positioning visuals that attract the right buyer tier, server-side Meta CAPI feedback from your CRM, and instant WhatsApp brochure verification so your sales team speaks primarily with serious buyers.'
  },
  {
    q: 'Can you handle recurring on-site shoots and monthly walkthrough Reels for our projects?',
    a: 'Yes. Real estate demands consistent visual momentum. Our agile crew conducts consolidated monthly site visits to capture wide-angle sample flat walkthroughs, drone connectivity shots, construction progress milestones, and anchor-led project Reels—delivering up to 15+ dynamic short-form videos per month.'
  },
  {
    q: 'How can we market a pre-launch real estate project before the sample flat is ready?',
    a: 'For pre-launch and EOI phases, we combine strong architectural branding and luxury digital brochures with AI-synthesized lifestyle staging, dusk-to-dawn motion Reels built from your 3D elevations, and drone neighborhood connectivity films—allowing you to generate qualified inquiries months ahead of physical construction.'
  },
  {
    q: 'Can you target NRI and high-net-worth investors alongside local city buyers?',
    a: 'Absolutely. We run dedicated international geo-campaigns across key NRI corridors (such as the US, UK, UAE, Canada, and Australia) highlighting rental yield, infrastructure appreciation, RERA transparency, and instant WhatsApp video-call site tours tailored for overseas investors.'
  }
];

// ============================================================================
// CUSTOM ARCHITECTURAL VISUAL 1 (RIGHT HERO PANEL — MATCHING UPPER FORMAT)
// Bold Obsidian "#We Love Problems" Box Calibrated for Real Estate Bottlenecks
// ============================================================================

const RealEstateProblemsHeroBox = ({ onTriggerContact }) => (
  <div className="relative rounded-3xl bg-[#000000] border-2 border-[#EC5200]/55 p-8 sm:p-10 shadow-2xl overflow-hidden flex flex-col justify-between min-h-[340px] sm:min-h-[390px]">
    {/* Ambient Brand Orange Glow & Architectural Blueprint Grid */}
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
        Msquaremedia Real Estate Ethos
      </span>
      <span className="px-2.5 py-1 rounded-full bg-white/10 text-white text-[10px] font-bold uppercase tracking-wider">
        Blueprint &rarr; Sold Out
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

    {/* Bottom Real Estate Problems Solved Pills */}
    <div className="relative z-10 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
      <div className="flex flex-wrap gap-1.5">
        <span className="px-2.5 py-1 rounded-full bg-white text-[#0A0A0A] text-[10px] font-bold">
          Junk Leads
        </span>
        <span className="px-2.5 py-1 rounded-full bg-white/10 text-neutral-200 text-[10px] font-bold">
          Slow Site Visits
        </span>
        <span className="px-2.5 py-1 rounded-full bg-white/10 text-neutral-200 text-[10px] font-bold">
          Long Sales Cycles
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
// M² Buyer Velocity Loop — Pure White 4-Node Card Matching Upper Visual Style
// ============================================================================

const RealEstateVelocityLoopVisual = () => (
  <div className="rounded-3xl bg-white text-[#0A0A0A] border-2 border-neutral-200 p-6 sm:p-8 shadow-2xl relative overflow-hidden">
    <div className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-[#EC5200]/10 blur-2xl" />

    <div className="relative z-10 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-neutral-200">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#EC5200]">
            M² Buyer Velocity Loop
          </p>
          <p className="font-display text-base font-bold text-[#0A0A0A] mt-0.5">
            Prestige &rarr; Walkthroughs &rarr; Booked Site Visits
          </p>
        </div>
        <span className="w-10 h-10 rounded-xl bg-[#EC5200] text-white flex items-center justify-center shadow-md shadow-[#EC5200]/25">
          <Building2 className="w-5 h-5" />
        </span>
      </div>

      {/* 4-Node Real Estate Ecosystem Grid */}
      <div className="grid grid-cols-2 gap-3.5">
        <div className="rounded-2xl bg-neutral-50 border border-neutral-200 p-4 space-y-2">
          <div className="w-9 h-9 rounded-xl bg-orange-50 text-[#EC5200] flex items-center justify-center">
            <Landmark className="w-5 h-5" />
          </div>
          <p className="font-display text-sm font-bold text-[#0A0A0A]">Project Prestige</p>
          <p className="text-[11px] text-neutral-600 leading-snug">
            Iconic naming, luxury brochures &amp; unmistakable site branding.
          </p>
        </div>

        <div className="rounded-2xl bg-neutral-50 border border-neutral-200 p-4 space-y-2">
          <div className="w-9 h-9 rounded-xl bg-[#EC5200] text-white flex items-center justify-center">
            <Video className="w-5 h-5" />
          </div>
          <p className="font-display text-sm font-bold text-[#0A0A0A]">Walkthrough Reels</p>
          <p className="text-[11px] text-neutral-600 leading-snug">
            Drone connectivity, sample-flat tours &amp; AI lifestyle staging.
          </p>
        </div>

        <div className="rounded-2xl bg-neutral-50 border border-neutral-200 p-4 space-y-2">
          <div className="w-9 h-9 rounded-xl bg-[#0A0A0A] text-white flex items-center justify-center">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <p className="font-display text-sm font-bold text-[#0A0A0A]">Lead Qualification</p>
          <p className="text-[11px] text-neutral-600 leading-snug">
            Budget-filtered Google &amp; Meta leads routed live to CRM.
          </p>
        </div>

        <div className="rounded-2xl bg-[#0A0A0A] text-white border-2 border-[#EC5200] p-4 space-y-2 shadow-lg">
          <div className="w-9 h-9 rounded-xl bg-[#EC5200] text-white flex items-center justify-center">
            <KeyRound className="w-5 h-5" />
          </div>
          <p className="font-display text-sm font-bold text-white">Booked Site Visits</p>
          <p className="text-[11px] text-neutral-300 leading-snug">
            Verified weekend walk-ins, NRI video tours &amp; faster closures.
          </p>
        </div>
      </div>

      {/* Bottom Trust Strip */}
      <div className="rounded-2xl bg-orange-50 border border-[#EC5200]/35 px-4 py-3.5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <Home className="w-4 h-4 text-[#EC5200] shrink-0" />
          <span className="text-xs font-bold text-[#0A0A0A]">
            Building Digital Spaces for Physical Places
          </span>
        </div>
        <span className="text-[10px] font-bold uppercase tracking-wider text-[#EC5200] shrink-0">
          M² REALTY
        </span>
      </div>
    </div>
  </div>
);

// ============================================================================
// CUSTOM ARCHITECTURAL VISUAL 3 (LEFT PANEL FOR NARRATIVE SECTION 2)
// Pure White Inventory Absorption & Site-Visit Curve Matching Upper Visual Style
// ============================================================================

const RealEstateAbsorptionVisual = () => (
  <div className="rounded-3xl bg-white text-[#0A0A0A] border-2 border-neutral-200 p-6 sm:p-8 shadow-2xl relative overflow-hidden">
    <div className="space-y-5">
      {/* Top Bar */}
      <div className="flex items-center justify-between pb-3.5 border-b border-neutral-200">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#EC5200]">
            Compounding Inventory Velocity
          </span>
          <p className="font-display text-base font-bold text-[#0A0A0A] mt-0.5">
            Pre-Launch EOI &rarr; Site Visits &rarr; Sold-Out Units
          </p>
        </div>
        <span className="px-3 py-1 rounded-full bg-[#EC5200] text-white text-[10px] font-bold uppercase tracking-wider">
          3.8x Visits
        </span>
      </div>

      {/* Rising Real Estate Absorption Curve inside Obsidian Frame */}
      <div className="rounded-2xl bg-[#0A0A0A] p-5 text-white relative overflow-hidden">
        <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider mb-3">
          <span className="text-neutral-400">Unit Booking &amp; Walk-In Trajectory</span>
          <span className="text-[#EC5200]">Local + NRI + Search</span>
        </div>

        <svg className="w-full h-36" viewBox="0 0 360 120" fill="none">
          <line x1="0" y1="30" x2="360" y2="30" stroke="rgba(255,255,255,0.08)" strokeDasharray="4 4" />
          <line x1="0" y1="70" x2="360" y2="70" stroke="rgba(255,255,255,0.08)" strokeDasharray="4 4" />
          <line x1="0" y1="108" x2="360" y2="108" stroke="rgba(255,255,255,0.08)" strokeDasharray="4 4" />

          {/* Area Fill */}
          <path
            d="M16 102 L95 78 L165 58 L240 44 L336 16 L336 114 L16 114 Z"
            fill="url(#realtyOrangeArea)"
          />

          {/* Bold Brand Orange Rising Curve */}
          <path
            d="M16 102 L95 78 L165 58 L240 44 L336 16"
            stroke="#EC5200"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polygon points="344,12 325,11 335,28" fill="#EC5200" />

          {/* Milestone Nodes */}
          <circle cx="95" cy="78" r="4.5" fill="#FFFFFF" stroke="#EC5200" strokeWidth="2.5" />
          <circle cx="165" cy="58" r="4.5" fill="#FFFFFF" stroke="#EC5200" strokeWidth="2.5" />
          <circle cx="240" cy="44" r="4.5" fill="#FFFFFF" stroke="#EC5200" strokeWidth="2.5" />

          <defs>
            <linearGradient id="realtyOrangeArea" x1="180" y1="16" x2="180" y2="114" gradientUnits="userSpaceOnUse">
              <stop stopColor="#EC5200" stopOpacity="0.42" />
              <stop offset="1" stopColor="#EC5200" stopOpacity="0.02" />
            </linearGradient>
          </defs>
        </svg>

        <div className="flex items-center justify-between text-[9px] font-bold uppercase tracking-wider text-neutral-400 mt-1">
          <span>Pre-Launch EOI</span>
          <span>Sample Flat</span>
          <span>Festive Push</span>
          <span className="text-[#EC5200]">Sold-Out Closure</span>
        </div>
      </div>

      {/* Bottom 3 Real Estate Conversion Drivers */}
      <div className="grid grid-cols-3 gap-2.5">
        <div className="rounded-xl bg-neutral-50 border border-neutral-200 p-3 text-center">
          <MapPin className="w-4 h-4 text-[#EC5200] mx-auto mb-1" />
          <p className="font-display text-xs font-bold text-[#0A0A0A]">Corridor SEO</p>
          <p className="text-[10px] text-neutral-500">Top Local Rank</p>
        </div>
        <div className="rounded-xl bg-neutral-50 border border-neutral-200 p-3 text-center">
          <MessageSquare className="w-4 h-4 text-[#EC5200] mx-auto mb-1" />
          <p className="font-display text-xs font-bold text-[#0A0A0A]">WhatsApp</p>
          <p className="text-[10px] text-neutral-500">Instant PDF</p>
        </div>
        <div className="rounded-xl bg-orange-50 border border-[#EC5200]/35 p-3 text-center">
          <Layers className="w-4 h-4 text-[#EC5200] mx-auto mb-1" />
          <p className="font-display text-xs font-bold text-[#0A0A0A]">CRM Sync</p>
          <p className="text-[10px] text-[#EC5200] font-bold">Zero Leakage</p>
        </div>
      </div>
    </div>
  </div>
);

// ============================================================================
// MAIN APPLICATION — MSQUAREMEDIA REAL ESTATE INDUSTRY PAGE
// ============================================================================

export default function RealEstatePage() {
  // Interactive Real Estate Service Spotlight State
  const [activeServiceId, setActiveServiceId] = useState('project-branding');

  // Interactive Real Estate Requirement Form State
  const [selectedStageId, setSelectedStageId] = useState('pre-launch-eoi');
  const [selectedSubcategory, setSelectedSubcategory] = useState(
    'Luxury Residential Towers & Penthouses'
  );
  const [selectedChannels, setSelectedChannels] = useState([
    'Local Family Homebuyers (Pin-Code & Corridor Ads)',
    'WhatsApp Instant Brochure & Site-Visit Desk'
  ]);
  const [selectedServices, setSelectedServices] = useState(
    REAL_ESTATE_PROJECT_STAGES[0].recommended
  );
  const [formState, setFormState] = useState({
    fullName: '',
    brandName: '',
    email: '',
    phone: '',
    city: '',
    projectScale: 'Residential Tower / High-Rise Project',
    goal: 'Generate Verified Weekend Site Visits & Bookings',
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

  // Switch Project Stage & Smartly Pre-Fill Required Services
  const handleSelectProjectStage = (stageObj) => {
    setSelectedStageId(stageObj.id);
    setSelectedServices(stageObj.recommended);
  };

  // Select Full Mandatory Real Estate Blueprint from Section 4
  const handleActivateFullBlueprint = () => {
    const starterStage = REAL_ESTATE_PROJECT_STAGES[0];
    setSelectedStageId(starterStage.id);
    setSelectedServices(REAL_ESTATE_SERVICES_MATRIX.map((s) => s.title));
    setFormState((prev) => ({
      ...prev,
      goal: 'Launch New Real Estate Project (Pre-Launch / EOI)',
      notes:
        'Interested in the complete Real Estate Launch Blueprint (Project Branding & Brochure, Walkthrough & Drone Reels, Project Landing Page, CRM & Qualified Site-Visit Ads).'
    }));
    setFormSubmitted(false);
    scrollToSection('realestate-consultation-form');
  };

  // Toggle buyer channel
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

  // Prefill & jump to Real Estate brief form
  const jumpToRealEstateBrief = (serviceTitle = '', subcat = '') => {
    if (serviceTitle && !selectedServices.includes(serviceTitle)) {
      setSelectedServices((prev) => [...prev, serviceTitle]);
    }
    if (subcat) {
      setSelectedSubcategory(subcat);
    }
    setFormSubmitted(false);
    scrollToSection('realestate-consultation-form');
  };

  // Submit handler
  const handleFormSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  const activeServiceObj =
    REAL_ESTATE_SERVICES_MATRIX.find((s) => s.id === activeServiceId) ||
    REAL_ESTATE_SERVICES_MATRIX[0];

  const activeStageObj =
    REAL_ESTATE_PROJECT_STAGES.find((st) => st.id === selectedStageId) ||
    REAL_ESTATE_PROJECT_STAGES[0];

  // Icon helper
  const renderIcon = (key, cls = 'w-5 h-5') => {
    switch (key) {
      case 'calendar':
        return <Calendar className={cls} />;
      case 'trending':
        return <TrendingUp className={cls} />;
      case 'shield':
        return <ShieldCheck className={cls} />;
      case 'landmark':
        return <Landmark className={cls} />;
      case 'video':
        return <Video className={cls} />;
      case 'globe':
        return <Globe className={cls} />;
      case 'sparkles':
        return <Sparkles className={cls} />;
      case 'search':
        return <Search className={cls} />;
      default:
        return <Building2 className={cls} />;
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
          SECTION 1: UPPER EXECUTIVE HERO — "WHERE LANDMARK SPACES MEET DIGITAL STRATEGY"
          Mirrors Exact Upper Industry Design Format: Obsidian #0A0A0A + #EC5200 Glow
          + Right Bold "#We Love Problems" Real Estate Box
      ===================================================================== */}
      <section className="relative overflow-hidden bg-[#0A0A0A] border-b border-neutral-800">
        <div className="pointer-events-none absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#EC5200] via-orange-400 to-[#EC5200]" />
        <div className="pointer-events-none absolute -top-24 right-0 w-[560px] h-[560px] rounded-full bg-[#EC5200]/25 blur-[130px]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Copy Flow */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#EC5200]/45 bg-[#EC5200]/15 text-[#EC5200] text-[11px] font-bold uppercase tracking-[0.18em]">
                <Building2 className="w-3.5 h-3.5" />
                <span>Industries We Scale &bull; Real Estate Sector</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.06]">
                Where Landmark Spaces Meet{' '}
                <span className="text-[#EC5200]">Digital Strategy</span>
              </h1>

              <p className="text-base sm:text-lg text-neutral-300 max-w-2xl leading-relaxed">
                At <strong className="text-white">Msquaremedia</strong>, we build high-converting digital spaces for physical places. From pre-launch project branding and high-velocity walkthrough Reels to interactive floor-plan microsites, NRI investor targeting, and CRM-synced site-visit funnels—we help developers, builders, and real estate brands sell inventory faster with zero wasted ad spend.
              </p>

              {/* Layered CONTACT US CTA + Mandatory Blueprint Jump */}
              <div className="flex flex-wrap items-center gap-4 pt-3">
                <button
                  type="button"
                  onClick={() => scrollToSection('realestate-consultation-form')}
                  className="m2-layered-btn-dark inline-flex items-center gap-2.5 px-9 py-4 rounded-xl bg-[#EC5200] hover:bg-[#FF620F] text-white font-display text-xs sm:text-sm font-bold uppercase tracking-[0.16em]"
                >
                  <span>CONTACT US</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('realestate-mandatory-requirements')}
                  className="inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-white hover:bg-neutral-100 text-[#0A0A0A] text-xs sm:text-sm font-bold tracking-wide transition-all"
                >
                  <span>Mandatory Needs to Sell Faster</span>
                  <ArrowDownRight className="w-4 h-4 text-[#EC5200]" />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-5 border-t border-white/10 text-xs font-semibold text-neutral-300">
                <span className="inline-flex items-center gap-1.5">
                  <Video className="w-4 h-4 text-[#EC5200]" />
                  Walkthrough &amp; Drone Reels
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Landmark className="w-4 h-4 text-[#EC5200]" />
                  Project Identity &amp; Brochures
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <KeyRound className="w-4 h-4 text-[#EC5200]" />
                  Qualified Site-Visit Funnels
                </span>
              </div>
            </div>

            {/* Right Bold Visual Box Matching Upper Format */}
            <div className="lg:col-span-5">
              <RealEstateProblemsHeroBox
                onTriggerContact={() => scrollToSection('realestate-consultation-form')}
              />
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SIGNATURE BRAND ORANGE MARQUEE TICKER (REAL ESTATE FOCUS)
      ===================================================================== */}
      <div className="bg-[#EC5200] text-white py-3.5 overflow-hidden border-y border-orange-500/40">
        <div className="m2-marquee flex items-center gap-8 text-xs font-bold uppercase tracking-[0.2em]">
          <span>Project Branding &amp; Luxury Brochures</span>
          <span>&bull;</span>
          <span>Drone &amp; Sample-Flat Reels</span>
          <span>&bull;</span>
          <span>Interactive Floor-Plan Microsites</span>
          <span>&bull;</span>
          <span>Qualified Site-Visit Ads</span>
          <span>&bull;</span>
          <span>AI Architectural Staging</span>
          <span>&bull;</span>
          <span>NRI Investor &amp; CRM Funnels</span>
          <span>&bull;</span>
          <span>Project Branding &amp; Luxury Brochures</span>
          <span>&bull;</span>
          <span>Drone &amp; Sample-Flat Reels</span>
          <span>&bull;</span>
          <span>Interactive Floor-Plan Microsites</span>
          <span>&bull;</span>
          <span>Qualified Site-Visit Ads</span>
          <span>&bull;</span>
          <span>AI Architectural Staging</span>
          <span>&bull;</span>
          <span>NRI Investor &amp; CRM Funnels</span>
          <span>&bull;</span>
        </div>
      </div>

      {/* =====================================================================
          SECTION 2: REAL ESTATE IMPACT BENCHMARKS STRIP (PURE WHITE)
      ===================================================================== */}
      <section className="py-16 sm:py-20 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {REAL_ESTATE_BENCHMARKS.map((item) => (
              <div
                key={item.label}
                className="rounded-3xl bg-white border border-neutral-200 border-t-4 border-t-[#EC5200] p-7 shadow-md hover:shadow-lg transition-all space-y-4"
              >
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-2xl bg-orange-50 border border-[#EC5200]/25 flex items-center justify-center text-[#EC5200]">
                    {renderIcon(item.iconKey, 'w-5 h-5')}
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400">
                    M² Realty Impact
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
          SECTION 3: "SPACES THAT INSPIRE, STRATEGIES THAT CLOSE INVENTORY"
          Mirrors Upper Narrative Section 1 — Pure White Visual Left, Narrative & CTA Right
      ===================================================================== */}
      <section className="py-20 sm:py-28 bg-neutral-50 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left Pure White Buyer Velocity Loop Visual */}
            <div className="lg:col-span-5">
              <RealEstateVelocityLoopVisual />
            </div>

            {/* Right Narrative Copy */}
            <div className="lg:col-span-7 space-y-6">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.22em] text-[#EC5200]">
                Built for Developers, Builders &amp; Landmark Projects
              </span>

              <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#0A0A0A] leading-[1.08]">
                Spaces That Inspire, Strategies That Close Inventory
              </h2>

              <div className="h-0.5 w-full bg-gradient-to-r from-[#EC5200] via-neutral-300 to-transparent" />

              <div className="space-y-4 text-sm sm:text-base text-neutral-600 leading-relaxed">
                <p>
                  At <strong className="text-[#0A0A0A]">Msquaremedia</strong>, we understand that real estate buyers don&rsquo;t commit from a single static elevation banner. Before a family books a site visit or an investor locks an Expression of Interest (EOI), they evaluate developer credibility, corridor connectivity, lifestyle amenities, and walkthrough realism across Instagram, Google, and WhatsApp.
                </p>
                <p>
                  Partnering with <strong className="text-[#0A0A0A]">Msquaremedia</strong> means replacing generic broker dependence and low-intent inquiry lists with a high-velocity digital sales engine. From sculpting landmark project identities and producing 15+ monthly walkthrough &amp; drone Reels to building interactive floor-plan microsites and budget-qualified Meta &amp; Google ad funnels—we turn digital attention into packed weekend sample-flat schedules.
                </p>
                <p className="font-semibold text-[#0A0A0A]">
                  Work with an agency that pairs architectural storytelling with strict cost-per-site-visit math—Msquaremedia is your dedicated real estate growth partner.
                </p>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => scrollToSection('realestate-consultation-form')}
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
          SECTION 4: MANDATORY REAL ESTATE MARKETING REQUIREMENTS BLUEPRINT
          "What Does a Real Estate Project Mandatorily Need to Sell Faster?"
          Pure White Canvas + 4 Chronological Phases + 1-Click Prefill CTA
      ===================================================================== */}
      <section
        id="realestate-mandatory-requirements"
        className="py-20 sm:py-28 bg-white border-b border-neutral-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.22em] text-[#EC5200]">
                <Compass className="w-4 h-4" />
                <span>Mandatory Real Estate Launch &amp; Sales Requirements</span>
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0A0A0A] mt-2 leading-tight">
                What Does a Real Estate Project Mandatorily Need to Sell Faster?
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 mt-3 leading-relaxed">
                Running basic &ldquo;Book Now&rdquo; ads without strong project branding, immersive video walkthroughs, and CRM-backed lead qualification floods your sales team with unqualified calls. Here are the four non-negotiable pillars required to accelerate unit absorption.
              </p>
            </div>
            <button
              type="button"
              onClick={handleActivateFullBlueprint}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#0A0A0A] hover:bg-[#EC5200] text-white text-xs font-bold transition-colors shrink-0 self-start lg:self-end"
            >
              <span>Select Full Real Estate Blueprint</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* 4-Phase Mandatory Real Estate Requirements Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {REAL_ESTATE_MANDATORY_REQUIREMENTS.map((req) => (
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
                      Mandatory Need
                    </span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0A0A0A]">
                    {req.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                    <strong className="text-[#0A0A0A]">Why it&rsquo;s mandatory:</strong>{' '}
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
          SECTION 5: "YOU BUILD THE LANDMARK, WE BRING THE BUYERS" BANNER
          Mirrors Upper Bold Brand Orange Banner
      ===================================================================== */}
      <section className="py-16 sm:py-20 bg-neutral-50 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl bg-gradient-to-br from-[#EC5200] via-[#DF4B00] to-[#B83B00] p-10 sm:p-16 text-center space-y-5 shadow-2xl overflow-hidden">
            <div className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-white/10 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-black/20 blur-3xl" />

            <div className="relative z-10 space-y-5 max-w-3xl mx-auto">
              <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight">
                You Build the Landmark, We Bring the Buyers
              </h2>
              <p className="text-base sm:text-xl text-white/95 font-medium leading-relaxed">
                From pre-launch sky villas and commercial hubs to weekend plotting schemes, we power real estate leaders with qualified site visits and rapid inventory velocity.
              </p>
              <div className="pt-3">
                <button
                  type="button"
                  onClick={() => scrollToSection('realestate-consultation-form')}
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
          SECTION 6: "WHAT DRIVES OUR REAL ESTATE GROWTH STRATEGY?"
          Mirrors Upper Narrative Section 2 — Obsidian Dark + Crisp Pure White Left Visual
      ===================================================================== */}
      <section className="py-20 sm:py-28 bg-[#0A0A0A] text-white border-b border-neutral-800 relative overflow-hidden">
        <div className="pointer-events-none absolute -bottom-24 right-0 w-[480px] h-[480px] rounded-full bg-[#EC5200]/20 blur-[130px]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left Pure White Inventory Absorption Visual */}
            <div className="lg:col-span-5">
              <RealEstateAbsorptionVisual />
            </div>

            {/* Right Narrative Copy */}
            <div className="lg:col-span-7 space-y-6">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.22em] text-[#EC5200]">
                High-Ticket Buyer Psychology &amp; CRM Precision
              </span>

              <h2 className="font-display text-3xl sm:text-5xl font-bold text-white leading-[1.08]">
                What Drives Our Real Estate Growth Strategy?
              </h2>

              <div className="h-0.5 w-full bg-gradient-to-r from-[#EC5200] via-white/20 to-transparent" />

              <div className="space-y-4 text-sm sm:text-base text-neutral-300 leading-relaxed">
                <p>
                  High-ticket property decisions involve entire families, financial planners, and multi-week comparison cycles. As a specialized real estate growth agency, we engineer visibility across every research checkpoint—from capturing active &ldquo;3 BHK / 4 BHK / commercial office&rdquo; Google searches to nurturing prospects with drone connectivity tours and construction progress Reels.
                </p>
                <p>
                  We unify <strong className="text-white">Architectural Branding, Monthly Site Walkthrough Shoots, AI Pre-Launch Staging, Qualified Meta &amp; Google Ads, NRI Investor Funnels, and CRM-Synced WhatsApp Desks</strong>. By feeding real site-visit and booking signals back into ad platforms via Meta CAPI, we train algorithms to hunt exclusively for high-net-worth buyers ready to close.
                </p>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => scrollToSection('realestate-consultation-form')}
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
          SECTION 7: INTERACTIVE 6-PILLAR REAL ESTATE SERVICES ECOSYSTEM (PURE WHITE)
      ===================================================================== */}
      <section
        id="realestate-services-ecosystem"
        className="py-20 sm:py-28 bg-white border-b border-neutral-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#EC5200]">
                Full-Funnel Real Estate Capabilities
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0A0A0A] mt-2 leading-tight">
                How We Fill Site-Visit Calendars &amp; Accelerate Unit Sales
              </h2>
            </div>
            <p className="text-sm sm:text-base text-neutral-600 max-w-md leading-relaxed">
              Click any of our six specialized real estate pillars below to inspect exact studio and performance deliverables and add them to your project plan.
            </p>
          </div>

          {/* 6 Interactive Real Estate Service Tiles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
            {REAL_ESTATE_SERVICES_MATRIX.map((svc) => {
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

          {/* Active Real Estate Service Deep-Dive Card */}
          <div className="rounded-3xl bg-neutral-50 border-2 border-[#EC5200]/45 p-7 sm:p-10 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-block px-3 py-1 rounded-full bg-[#EC5200] text-white text-[10px] font-bold uppercase tracking-wider">
                Realty Pillar {activeServiceObj.num} &bull; {activeServiceObj.tag}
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
                  onClick={() => jumpToRealEstateBrief(activeServiceObj.title)}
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
                  Key Real Estate Deliverables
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
          SECTION 8: SPECIALIZED REAL ESTATE SEGMENTS WE SERVE (LIGHT + WHITE)
      ===================================================================== */}
      <section className="py-20 bg-neutral-50 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#EC5200]">
                Property Segment Mastery
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0A0A0A] mt-2 leading-tight">
                Tailored Playbooks Across Every Real Estate Asset Class
              </h2>
            </div>
            <p className="text-sm text-neutral-600 max-w-md leading-relaxed">
              A luxury penthouse tower sells differently than a plotted weekend scheme or corporate office park. Select your segment below to pre-fill a tailored strategy brief.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {REAL_ESTATE_SUBCATEGORIES.map((cat, idx) => (
              <div
                key={cat.id}
                className="group rounded-3xl bg-white border border-neutral-200 hover:border-[#EC5200] p-6 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between space-y-4"
              >
                <div>
                  <span className="font-display text-xs font-bold text-[#EC5200]">
                    SEGMENT 0{idx + 1}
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
                  onClick={() => jumpToRealEstateBrief('', cat.title)}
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
          SECTION 9: 4-STAGE INVENTORY VELOCITY PROCESS (OBSIDIAN + PURE WHITE CARDS)
      ===================================================================== */}
      <section className="py-20 bg-[#0A0A0A] text-white border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#EC5200]">
              From Groundbreaking to Sold Out
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2">
              How We Turn Real Estate Launches Into Oversubscribed Landmarks
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {REAL_ESTATE_MOMENTUM_STEPS.map((item) => (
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
          SECTION 10: ASYMMETRIC SPLIT BRAND ORANGE BANNER (MIRRORS UPPER FORMAT)
          "Still Unsure? We'll help you unlock the right buyer channels and site-visit funnel."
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
                We&rsquo;ll help you unlock the right buyer channels and site-visit funnel.
              </h2>
            </div>

            <div className="lg:col-span-5 relative z-10 space-y-5 lg:pl-6">
              <p className="text-sm sm:text-lg text-white/95 font-medium leading-relaxed">
                From drone walkthrough Reels to CRM-synced site-visit ads, we build what landmark developers need.
              </p>
              <button
                type="button"
                onClick={() => scrollToSection('realestate-consultation-form')}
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
          SECTION 11: INTERACTIVE REAL ESTATE REQUIREMENT BUILDER (LIGHT + WHITE)
          Auto-Pre-Fills Mandatory Services Based on Project Stage
      ===================================================================== */}
      <section
        id="realestate-consultation-form"
        className="py-20 sm:py-28 bg-neutral-50 border-b border-neutral-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Pure White Real Estate Strategy Desk Summary */}
            <div className="lg:col-span-4 rounded-3xl bg-white border border-neutral-200 border-t-4 border-t-[#EC5200] p-7 shadow-lg space-y-6 lg:sticky lg:top-8">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#EC5200]">
                  M² Real Estate Strategy Desk
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0A0A0A] mt-1 leading-tight">
                  Configure Your Project Growth Plan
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 mt-2 leading-relaxed">
                  Select your project&rsquo;s current phase and we auto-suggest the mandatory creative, web, and performance services needed to accelerate bookings.
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-neutral-200">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                    Current Project Stage
                  </p>
                  <span className="inline-block mt-1.5 px-3 py-1 rounded-full bg-[#0A0A0A] text-white text-xs font-bold">
                    {activeStageObj.label}
                  </span>
                </div>

                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                    Real Estate Segment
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
                    <FileText className="w-4 h-4 text-[#EC5200] shrink-0" />
                    <span>RERA-Compliant Collateral &amp; CRM Sync</span>
                  </div>
                  <div className="flex items-center gap-2 font-bold text-[#0A0A0A]">
                    <Award className="w-4 h-4 text-[#EC5200] shrink-0" />
                    <span>Ahmedabad HQ &bull; Gujarat &amp; Pan-India Realty</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Pure White Interactive Real Estate Requirement Form */}
            <div className="lg:col-span-8 rounded-3xl bg-white border border-neutral-200 shadow-xl p-6 sm:p-10">
              {formSubmitted ? (
                <div className="rounded-2xl bg-neutral-50 border border-neutral-200 border-l-4 border-l-[#EC5200] p-7 space-y-4">
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#EC5200]">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Real Estate Consultation Brief Logged</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#0A0A0A]">
                    Our Real Estate Strategists Are Preparing Your Site-Visit Blueprint!
                  </h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">
                    Thank you, <strong>{formState.fullName || 'Partner'}</strong>. We have received your brief for{' '}
                    <strong>{formState.brandName || 'your real estate project'}</strong> (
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
                        projectScale: 'Residential Tower / High-Rise Project',
                        goal: 'Generate Verified Weekend Site Visits & Bookings',
                        notes: ''
                      });
                    }}
                    className="px-6 py-2.5 rounded-full bg-[#EC5200] hover:bg-[#FF620F] text-white text-xs font-bold"
                  >
                    Submit Another Real Estate Brief
                  </button>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-7">
                  {/* Step 1: Select Project Stage (Auto-Pre-Fills Mandatory Services) */}
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <label className="text-xs font-bold uppercase tracking-[0.16em] text-[#0A0A0A]">
                        1. Select Your Real Estate Project Stage
                      </label>
                      <span className="text-[11px] font-bold text-[#EC5200] bg-orange-50 px-2.5 py-0.5 rounded-full">
                        Auto-Pre-Fills Mandatory Services
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {REAL_ESTATE_PROJECT_STAGES.map((st) => {
                        const active = selectedStageId === st.id;
                        return (
                          <button
                            type="button"
                            key={st.id}
                            onClick={() => handleSelectProjectStage(st)}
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

                  {/* Step 2: Select Real Estate Segment */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-[0.16em] text-[#0A0A0A] mb-3">
                      2. Select Your Property Asset Category
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                      {REAL_ESTATE_SUBCATEGORIES.map((cat) => {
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
                      3. Mandatory Services to Sell Inventory Faster (Customize Anytime)
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {REAL_ESTATE_SERVICES_MATRIX.map((svc) => {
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

                  {/* Step 4: Priority Buyer Acquisition Channels */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-[0.16em] text-[#0A0A0A] mb-3">
                      4. Target Buyer &amp; Investor Channels
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {REAL_ESTATE_BUYER_CHANNELS.map((ch) => {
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

                  {/* Step 5: Contact & Project Context */}
                  <div className="pt-4 border-t border-neutral-200 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                          Director / Marketing Lead Name *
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
                          Developer / Project Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formState.brandName}
                          onChange={(e) =>
                            setFormState({ ...formState, brandName: e.target.value })
                          }
                          placeholder="Builder group or project name"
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
                          placeholder="you@developer.com"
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
                          Project City / Corridor
                        </label>
                        <input
                          type="text"
                          value={formState.city}
                          onChange={(e) => setFormState({ ...formState, city: e.target.value })}
                          placeholder="e.g. Ahmedabad, GIFT City, Rajkot"
                          className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm focus:outline-none focus:border-[#EC5200]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                          Development Scale
                        </label>
                        <select
                          value={formState.projectScale}
                          onChange={(e) =>
                            setFormState({ ...formState, projectScale: e.target.value })
                          }
                          className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm focus:outline-none focus:border-[#EC5200]"
                        >
                          <option value="Residential Tower / High-Rise Project">
                            Residential Tower / High-Rise Project
                          </option>
                          <option value="Plotting / Villa Community / Township">
                            Plotting / Villa Community / Township
                          </option>
                          <option value="Commercial Park / Retail / Multi-Project Group">
                            Commercial Park / Retail / Multi-Project Group
                          </option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                          Primary Sales Objective
                        </label>
                        <select
                          value={formState.goal}
                          onChange={(e) => setFormState({ ...formState, goal: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm focus:outline-none focus:border-[#EC5200]"
                        >
                          <option value="Generate Verified Weekend Site Visits & Bookings">
                            Generate Verified Weekend Site Visits &amp; Bookings
                          </option>
                          <option value="Launch New Real Estate Project (Pre-Launch / EOI)">
                            Launch New Real Estate Project (Pre-Launch / EOI)
                          </option>
                          <option value="Produce Monthly Site Walkthrough & Drone Reels">
                            Produce Monthly Site Walkthrough &amp; Drone Reels
                          </option>
                          <option value="Attract NRI Investors & HNI Commercial Buyers">
                            Attract NRI Investors &amp; HNI Commercial Buyers
                          </option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                        Unit Configurations, Launch Timeline &amp; Notes
                      </label>
                      <textarea
                        rows={3}
                        value={formState.notes}
                        onChange={(e) => setFormState({ ...formState, notes: e.target.value })}
                        placeholder="Share unit sizes (3/4 BHK, plots, offices), sample flat readiness, target launch date, or current CRM platform..."
                        className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm focus:outline-none focus:border-[#EC5200]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 py-4 rounded-full bg-[#EC5200] hover:bg-[#FF620F] text-white text-sm font-bold tracking-wide transition-all shadow-lg shadow-[#EC5200]/25"
                    >
                      <Send className="w-4 h-4" />
                      <span>Send Real Estate Growth Requirement</span>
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
              Real Estate Marketing Clarity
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