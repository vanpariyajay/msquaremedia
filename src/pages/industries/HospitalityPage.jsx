import React, { useState } from 'react';
import {
  Utensils,
  Coffee,
  Building2,
  Sparkles,
  Camera,
  Globe,
  Users,
  TrendingUp,
  CheckCircle2,
  Check,
  ArrowRight,
  ArrowDownRight,
  Send,
  ChevronDown,
  ShieldCheck,
  Award,
  Calendar,
  MapPin,
  MessageSquare,
  Eye,
  Compass,
  Flame,
  Star
} from 'lucide-react';

// ============================================================================
// DATA MODELS — MSQUAREMEDIA HOSPITALITY INDUSTRY PAGE (ZERO PRICING)
// ============================================================================

const HOSPITALITY_BENCHMARKS = [
  {
    value: '94%',
    label: 'Weekend Occupancy & Table Fill',
    sub: 'Converting local culinary curiosity and staycation intent into packed dining rooms, full weekend stays, and booked banquet dates.',
    iconKey: 'building'
  },
  {
    value: '3.4x',
    label: 'Direct Commission-Free Bookings',
    sub: 'Shifting guests away from high-commission OTAs and aggregators into direct website reservations and WhatsApp booking desks.',
    iconKey: 'trending'
  },
  {
    value: '4.2M+',
    label: 'Hyper-Local & Travel Reach',
    sub: 'Sensory Reels, regional food & travel creators, and local Google Maps dominance capturing guests actively planning where to eat or stay.',
    iconKey: 'eye'
  }
];

// Mandatory Hospitality Sub-Categories We Scale
const HOSPITALITY_SUBCATEGORIES = [
  {
    id: 'hotels-resorts',
    title: 'Luxury Hotels & Boutique Resorts',
    examples: '5-Star City Hotels, Heritage Palaces, Eco-Resorts & Wellness Retreats',
    focus: 'Direct room-booking funnels, architectural cinema Reels, staycation campaigns & OTA commission reduction.'
  },
  {
    id: 'fine-dining',
    title: 'Fine Dining & Theme Restaurants',
    examples: 'Rooftop Courtyards, Specialty Kitchens, Lounges & Multi-Cuisine Dining',
    focus: 'Appetite-triggering food shoots, curated food-creator tastings, weekday fill offers & Google Maps top-3 rankings.'
  },
  {
    id: 'cafes-qsr',
    title: 'Cafés, Bakeries & QSR Chains',
    examples: 'Specialty Coffee Bars, Artisanal Patisseries, Burger Chains & Franchises',
    focus: 'High-velocity meme marketing, youth-led Instagram grids, outlet launch waves & franchise inquiry funnels.'
  },
  {
    id: 'weddings-banquets',
    title: 'Wedding Venues, Lawns & Banquets',
    examples: 'Destination Wedding Resorts, Party Plots, Convention Halls & Clubs',
    focus: 'High-ticket bridal & corporate MICE lead generation, drone walkthrough films & WhatsApp site-visit booking.'
  },
  {
    id: 'villas-staycations',
    title: 'Private Villas & Weekend Stays',
    examples: 'Luxury Farmhouses, Pool Villas, Glamping & Boutique Homestays',
    focus: 'Group-chat shareable Reel hooks, long-weekend Meta ad sprints & instant direct WhatsApp booking calendars.'
  },
  {
    id: 'cloud-catering',
    title: 'Cloud Kitchens & Luxury Catering',
    examples: 'Delivery-First Food Brands, Wedding Caterers & Corporate Dining',
    focus: 'Craving-led menu photography, packaging design, hyper-local pin-code ads & corporate tasting inquiries.'
  }
];

// Integrated Msquaremedia Hospitality Services Matrix (6 Core Sector Pillars)
const HOSPITALITY_SERVICES_MATRIX = [
  {
    id: 'hospitality-branding',
    num: '01',
    title: 'Hospitality Brand Identity & Collateral',
    tag: 'Sculpt Unforgettable Ambience',
    iconKey: 'sparkles',
    summary:
      'Great hospitality is felt before the first bite or check-in. We craft distinctive logos, tactile menu designs, takeaway packaging, room welcome kits, and signage aesthetics that turn your property into an Instagram-worthy destination.',
    deliverables: [
      'Signature Venue Identity, Monogram & Brand Guidelines',
      'Print & Digital Menu Design, Coasters & Takeaway Boxes',
      'Property Wayfinding, Event Brochures & Franchise Decks'
    ]
  },
  {
    id: 'sensory-concept-shoots',
    num: '02',
    title: 'Culinary, Interior & Drone Concept Shoots',
    tag: 'Sell The Experience Visually',
    iconKey: 'camera',
    summary:
      'Guests eat and book with their eyes first. Our studio captures steaming macro food pours, sunlit architectural suites, twilight pool reflections, and cinematic drone property tours that make viewers immediately crave a visit.',
    deliverables: [
      'Appetite-Driven Culinary & Mixology Photography',
      'Architectural Interior, Suite & Twilight Pool Shoots',
      'Single-Take Drone Walkthroughs & Slow-Motion Reels'
    ]
  },
  {
    id: 'direct-booking-web',
    num: '03',
    title: 'Direct-Booking Website & WhatsApp Desk',
    tag: 'Beat OTA Commissions',
    iconKey: 'globe',
    summary:
      'Stop surrendering 18%–25% of every reservation to third-party portals. We build lightning-fast hospitality websites featuring room & menu galleries, direct booking engines, and one-tap WhatsApp table & banquet concierge flows.',
    deliverables: [
      'Mobile-First Property Showcase & Direct Booking UX',
      'Pre-Filled WhatsApp Table, Stay & Banquet Inquiries',
      'Interactive Digital Menus, Suite Tours & Event PDFs'
    ]
  },
  {
    id: 'social-memes-reels',
    num: '04',
    title: 'Social Media Grids, Reels & Moment Memes',
    tag: 'Own Weekend Group Chats',
    iconKey: 'flame',
    summary:
      'Be the very first name dropped when friends ask "Where should we go tonight?" We blend aesthetic hospitality feeds with witty local memes, chef stories, and festive dining calendars that keep your venue trending year-round.',
    deliverables: [
      'Cohesive Monthly Instagram Grid & High-Retention Reels',
      'Relatable Weekend, Coffee & Dining Meme Campaigns',
      'Festive Brunch, Live Music & Seasonal Launch Drops'
    ]
  },
  {
    id: 'food-travel-creators',
    num: '05',
    title: 'Food, Travel & Staycation Influencers',
    tag: 'Instant Local Hype & Proof',
    iconKey: 'users',
    summary:
      'Nothing fills a newly opened café or resort faster than trusted local voices raving about it. We curate vetted food bloggers, luxury travel creators, and wedding planners for invite-only tastings and staycation features.',
    deliverables: [
      'Curated City Foodies, Travel Vloggers & Lifestyle Creators',
      'Structured Pre-Launch Tasting & Staycation Hosting',
      'Paid Partnership Ad Whitelisting for Top Creator Reels'
    ]
  },
  {
    id: 'maps-seo-event-ads',
    num: '06',
    title: 'Local Maps SEO & Banquet / Stay Ads',
    tag: 'Fill Weekdays & Peak Seasons',
    iconKey: 'trending',
    summary:
      'Dominate "best restaurant near me" and "luxury wedding resort" searches on Google Maps while running pin-code targeted Meta and Google Search ads engineered to fill weekday tables, weekend rooms, and high-ticket event dates.',
    deliverables: [
      'Google Business Profile (GMB) & Local Hospitality SEO',
      'Pin-Code Dining, Weekend Staycation & Banquet Lead Ads',
      'Server-Side CAPI Tracking & CRM Event Pipeline Sync'
    ]
  }
];

// MANDATORY START-FROM-SCRATCH / PRE-LAUNCH HOSPITALITY BLUEPRINT
const HOSPITALITY_LAUNCH_REQUIREMENTS = [
  {
    phase: 'PHASE 01',
    tag: 'Venue Identity',
    title: 'Brand Positioning, Menu Craft & Visual Persona',
    whyMandatory:
      'Before doors open, guests judge your price tier and vibe in three seconds—a cohesive identity ensures your property stands apart in a crowded hospitality strip.',
    requiredServices: [
      'Distinctive Venue Logo, Color Palette & Hospitality Story',
      'Tactile Menu Card, Packaging, Signage & Event Brochure Design',
      'Clear Guest Positioning (Luxury Stay, Youth Café, Fine Dining, or Wedding Hub)'
    ]
  },
  {
    phase: 'PHASE 02',
    tag: 'Sensory Assets',
    title: 'Culinary, Architectural & Drone Content Bank',
    whyMandatory:
      'Empty stock photos or dark phone snaps kill appetite and booking confidence—cinema-grade visuals trigger immediate FOMO before launch night.',
    requiredServices: [
      'Signature Dish, Beverage Pour & Mixology Macro Photography',
      'Suite, Ambience, Lighting & Banquet Lawn Architectural Shoot',
      '12–15 Scroll-Stopping Pre-Launch Teaser & Walkthrough Reels'
    ]
  },
  {
    phase: 'PHASE 03',
    tag: 'Direct Booking Hub',
    title: 'Website, Google Maps Pin & WhatsApp Concierge',
    whyMandatory:
      'Guests check Google Maps, menus, and photos moments before deciding—owning your direct booking links protects your net margin from day one.',
    requiredServices: [
      'Fast Mobile-First Website With Digital Menu / Room Gallery',
      'Verified Google Maps Optimization, Review Flow & Local SEO',
      'One-Tap WhatsApp Table Reservation & Banquet Inquiry Integration'
    ]
  },
  {
    phase: 'PHASE 04',
    tag: 'Opening & Fill Wave',
    title: 'Creator Tastings, Opening Buzz & Hyper-Local Ads',
    whyMandatory:
      'A stunning venue with quiet tables loses early momentum—synchronized creator visits and radius-targeted ads turn opening week into a city-wide headline.',
    requiredServices: [
      'Invite-Only Food & Travel Creator Tasting / Staycation Wave',
      'Geo-Targeted Meta & Google Ads Within Your Core Driving Radius',
      'Weekday Offer Loops, Weekend Event Drops & Wedding Season Funnels'
    ]
  }
];

// Hospitality Launch-to-Sold-Out 4-Step Execution Framework
const HOSPITALITY_MOMENTUM_STEPS = [
  {
    step: '01',
    title: 'Experience & OTA Audit',
    desc: 'Auditing your property positioning, Google Maps footprint, OTA commission leakage, and weekday vs. weekend occupancy gaps.'
  },
  {
    step: '02',
    title: 'Sensory Shoot & Visual Bank',
    desc: 'Producing mouth-watering culinary photography, sunlit suite & lawn shoots, drone walkthroughs, and high-retention Reels.'
  },
  {
    step: '03',
    title: 'Direct Booking & Local Funnel',
    desc: 'Deploying your direct-booking website, WhatsApp reservation concierge, Local Maps SEO, and radius-targeted paid ads.'
  },
  {
    step: '04',
    title: 'Weekday Fill & Seasonal Peaks',
    desc: 'Sustaining year-round revenue with creator tastings, witty weekend memes, corporate MICE leads, and wedding season dominance.'
  }
];

// Business Stages for Auto-Pre-Filling Required Hospitality Services in Form
const HOSPITALITY_BUSINESS_STAGES = [
  {
    id: 'pre-launch',
    label: 'Launching a New Hotel, Café or Venue',
    sub: 'Need full pre-launch buzz & opening-month bookings',
    recommended: [
      'Hospitality Brand Identity & Collateral',
      'Culinary, Interior & Drone Concept Shoots',
      'Direct-Booking Website & WhatsApp Desk',
      'Social Media Grids, Reels & Moment Memes',
      'Food, Travel & Staycation Influencers'
    ]
  },
  {
    id: 'cut-ota',
    label: 'Hotel / Resort Cutting OTA Commissions',
    sub: 'Drive more direct room, staycation & wedding bookings',
    recommended: [
      'Culinary, Interior & Drone Concept Shoots',
      'Direct-Booking Website & WhatsApp Desk',
      'Food, Travel & Staycation Influencers',
      'Local Maps SEO & Banquet / Stay Ads'
    ]
  },
  {
    id: 'fill-weekdays',
    label: 'Restaurant / Café Boosting Footfall',
    sub: 'Fill quiet weekdays & dominate local dining feeds',
    recommended: [
      'Culinary, Interior & Drone Concept Shoots',
      'Social Media Grids, Reels & Moment Memes',
      'Food, Travel & Staycation Influencers',
      'Local Maps SEO & Banquet / Stay Ads'
    ]
  },
  {
    id: 'multi-outlet',
    label: 'Scaling Multi-Outlet / Franchise Chain',
    sub: 'City-wide brand dominance & franchise lead growth',
    recommended: [
      'Hospitality Brand Identity & Collateral',
      'Direct-Booking Website & WhatsApp Desk',
      'Social Media Grids, Reels & Moment Memes',
      'Local Maps SEO & Banquet / Stay Ads'
    ]
  }
];

const HOSPITALITY_BOOKING_CHANNELS = [
  'Direct Website Room / Table Bookings',
  'WhatsApp Instant Reservations & Banquet Desk',
  'Google Maps & "Near Me" Local Search',
  'Instagram Reels, Memes & Food/Travel Creators',
  'Wedding, Banquet & Corporate MICE Inquiries',
  'Franchise & Multi-City Expansion Leads'
];

const FAQ_ITEMS = [
  {
    q: 'How does Msquaremedia help hotels and resorts reduce dependence on high-commission OTA platforms?',
    a: 'We build a dual-engine direct booking system: first, we capture branded and local searches through Google Maps SEO and Google Search ads so travelers land directly on your fast website instead of an OTA listing; second, we pair cinematic property Reels and travel creators with one-tap WhatsApp reservation perks that incentivize guests to book directly.'
  },
  {
    q: 'Our restaurant or resort is busy on weekends, but weekdays are slow—can marketing fix weekday occupancy?',
    a: 'Yes. We run day-parted and weekday-specific Meta campaigns targeting nearby corporate parks, college crowds, remote workers, and staycation planners—promoting curated weekday lunches, coffee-and-work passes, or mid-week resort escapes exactly when your team has open capacity.'
  },
  {
    q: 'Do you handle both the on-site food/property shoot and hosting food & travel influencers?',
    a: '100%. Our in-house production team visits your property with cinema lighting, macro food lenses, and drone rigs, while our Influencer Marketing desk vets, invites, briefs, and coordinates genuine local foodies and luxury travel creators—ensuring high-impact Reels with full paid-ad usage rights.'
  },
  {
    q: 'Can you generate high-ticket inquiries for destination weddings, banquets, and corporate events?',
    a: 'Absolutely. High-value events require dedicated funnels rather than generic restaurant posts. We produce grand venue walkthrough Reels, build dedicated wedding & corporate MICE landing pages with downloadable brochure PDFs, and run precision Meta & Google Search lead campaigns wired directly to your banquet sales team.'
  }
];

// ============================================================================
// CUSTOM ARCHITECTURAL VISUAL 1 (RIGHT HERO PANEL — MATCHING UPPER FORMAT)
// Bold Obsidian "#We Love Problems" Box Calibrated for Hospitality Bottlenecks
// ============================================================================

const HospitalityProblemsHeroBox = ({ onTriggerContact }) => (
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
        Msquaremedia Hospitality Ethos
      </span>
      <span className="px-2.5 py-1 rounded-full bg-white/10 text-white text-[10px] font-bold uppercase tracking-wider">
        Stays &rarr; Full House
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

    {/* Bottom Hospitality Problems Solved Pills */}
    <div className="relative z-10 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
      <div className="flex flex-wrap gap-1.5">
        <span className="px-2.5 py-1 rounded-full bg-white text-[#0A0A0A] text-[10px] font-bold">
          Empty Weekdays
        </span>
        <span className="px-2.5 py-1 rounded-full bg-white/10 text-neutral-200 text-[10px] font-bold">
          High OTA Fees
        </span>
        <span className="px-2.5 py-1 rounded-full bg-white/10 text-neutral-200 text-[10px] font-bold">
          Low Event Leads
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
// M² Guest Desire Loop — Pure White 4-Node Card Matching Upper Visual Style
// ============================================================================

const HospitalityDesireLoopVisual = () => (
  <div className="rounded-3xl bg-white text-[#0A0A0A] border-2 border-neutral-200 p-6 sm:p-8 shadow-2xl relative overflow-hidden">
    <div className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-[#EC5200]/10 blur-2xl" />

    <div className="relative z-10 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-neutral-200">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#EC5200]">
            M² Guest Desire Loop
          </p>
          <p className="font-display text-base font-bold text-[#0A0A0A] mt-0.5">
            Ambience &rarr; Craving &rarr; Direct Bookings
          </p>
        </div>
        <span className="w-10 h-10 rounded-xl bg-[#EC5200] text-white flex items-center justify-center shadow-md shadow-[#EC5200]/25">
          <Utensils className="w-5 h-5" />
        </span>
      </div>

      {/* 4-Node Hospitality Ecosystem Grid */}
      <div className="grid grid-cols-2 gap-3.5">
        <div className="rounded-2xl bg-neutral-50 border border-neutral-200 p-4 space-y-2">
          <div className="w-9 h-9 rounded-xl bg-orange-50 text-[#EC5200] flex items-center justify-center">
            <Sparkles className="w-5 h-5" />
          </div>
          <p className="font-display text-sm font-bold text-[#0A0A0A]">Signature Vibe</p>
          <p className="text-[11px] text-neutral-600 leading-snug">
            Distinctive venue branding, tactile menus &amp; memorable positioning.
          </p>
        </div>

        <div className="rounded-2xl bg-neutral-50 border border-neutral-200 p-4 space-y-2">
          <div className="w-9 h-9 rounded-xl bg-[#EC5200] text-white flex items-center justify-center">
            <Camera className="w-5 h-5" />
          </div>
          <p className="font-display text-sm font-bold text-[#0A0A0A]">Sensory Shoots</p>
          <p className="text-[11px] text-neutral-600 leading-snug">
            Macro food pours, sunlit suites, twilight pools &amp; drone tours.
          </p>
        </div>

        <div className="rounded-2xl bg-neutral-50 border border-neutral-200 p-4 space-y-2">
          <div className="w-9 h-9 rounded-xl bg-[#0A0A0A] text-white flex items-center justify-center">
            <Users className="w-5 h-5" />
          </div>
          <p className="font-display text-sm font-bold text-[#0A0A0A]">Creator Hype</p>
          <p className="text-[11px] text-neutral-600 leading-snug">
            Local foodies &amp; travel creators sparking weekend FOMO.
          </p>
        </div>

        <div className="rounded-2xl bg-[#0A0A0A] text-white border-2 border-[#EC5200] p-4 space-y-2 shadow-lg">
          <div className="w-9 h-9 rounded-xl bg-[#EC5200] text-white flex items-center justify-center">
            <Calendar className="w-5 h-5" />
          </div>
          <p className="font-display text-sm font-bold text-white">Direct Bookings</p>
          <p className="text-[11px] text-neutral-300 leading-snug">
            Commission-free rooms, full dining tables &amp; banquet dates.
          </p>
        </div>
      </div>

      {/* Bottom Trust Strip */}
      <div className="rounded-2xl bg-orange-50 border border-[#EC5200]/35 px-4 py-3.5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <ShieldCheck className="w-4 h-4 text-[#EC5200] shrink-0" />
          <span className="text-xs font-bold text-[#0A0A0A]">
            Helping Good Stays &amp; Spaces Find Great Guests
          </span>
        </div>
        <span className="text-[10px] font-bold uppercase tracking-wider text-[#EC5200] shrink-0">
          M² HOSPITALITY
        </span>
      </div>
    </div>
  </div>
);

// ============================================================================
// CUSTOM ARCHITECTURAL VISUAL 3 (LEFT PANEL FOR NARRATIVE SECTION 2)
// Pure White Hospitality Occupancy & Seasonal Curve Matching Upper Visual Style
// ============================================================================

const HospitalityGrowthTrajectoryVisual = () => (
  <div className="rounded-3xl bg-white text-[#0A0A0A] border-2 border-neutral-200 p-6 sm:p-8 shadow-2xl relative overflow-hidden">
    <div className="space-y-5">
      {/* Top Bar */}
      <div className="flex items-center justify-between pb-3.5 border-b border-neutral-200">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#EC5200]">
            Year-Round Occupancy Scale
          </span>
          <p className="font-display text-base font-bold text-[#0A0A0A] mt-0.5">
            Discovery &rarr; Reservations &rarr; Sold-Out Seasons
          </p>
        </div>
        <span className="px-3 py-1 rounded-full bg-[#EC5200] text-white text-[10px] font-bold uppercase tracking-wider">
          94% Fill Rate
        </span>
      </div>

      {/* Rising Hospitality Demand Curve inside Obsidian Frame */}
      <div className="rounded-2xl bg-[#0A0A0A] p-5 text-white relative overflow-hidden">
        <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider mb-3">
          <span className="text-neutral-400">Occupancy &amp; Event Revenue Curve</span>
          <span className="text-[#EC5200]">Rooms + Dining + Banquets</span>
        </div>

        <svg className="w-full h-36" viewBox="0 0 360 120" fill="none">
          <line x1="0" y1="30" x2="360" y2="30" stroke="rgba(255,255,255,0.08)" strokeDasharray="4 4" />
          <line x1="0" y1="70" x2="360" y2="70" stroke="rgba(255,255,255,0.08)" strokeDasharray="4 4" />
          <line x1="0" y1="108" x2="360" y2="108" stroke="rgba(255,255,255,0.08)" strokeDasharray="4 4" />

          {/* Area Fill */}
          <path
            d="M16 102 L95 74 L165 60 L240 48 L336 16 L336 114 L16 114 Z"
            fill="url(#hospOrangeArea)"
          />

          {/* Bold Brand Orange Rising Curve */}
          <path
            d="M16 102 L95 74 L165 60 L240 48 L336 16"
            stroke="#EC5200"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polygon points="344,12 325,11 335,28" fill="#EC5200" />

          {/* Seasonal Nodes */}
          <circle cx="95" cy="74" r="4.5" fill="#FFFFFF" stroke="#EC5200" strokeWidth="2.5" />
          <circle cx="165" cy="60" r="4.5" fill="#FFFFFF" stroke="#EC5200" strokeWidth="2.5" />
          <circle cx="240" cy="48" r="4.5" fill="#FFFFFF" stroke="#EC5200" strokeWidth="2.5" />

          <defs>
            <linearGradient id="hospOrangeArea" x1="180" y1="16" x2="180" y2="114" gradientUnits="userSpaceOnUse">
              <stop stopColor="#EC5200" stopOpacity="0.42" />
              <stop offset="1" stopColor="#EC5200" stopOpacity="0.02" />
            </linearGradient>
          </defs>
        </svg>

        <div className="flex items-center justify-between text-[9px] font-bold uppercase tracking-wider text-neutral-400 mt-1">
          <span>Pre-Launch</span>
          <span>Weekday Fill</span>
          <span>Long Weekends</span>
          <span className="text-[#EC5200]">Weddings &amp; Fest</span>
        </div>
      </div>

      {/* Bottom 3 Hospitality Conversion Drivers */}
      <div className="grid grid-cols-3 gap-2.5">
        <div className="rounded-xl bg-neutral-50 border border-neutral-200 p-3 text-center">
          <MapPin className="w-4 h-4 text-[#EC5200] mx-auto mb-1" />
          <p className="font-display text-xs font-bold text-[#0A0A0A]">Google Maps</p>
          <p className="text-[10px] text-neutral-500">Top-3 Local</p>
        </div>
        <div className="rounded-xl bg-neutral-50 border border-neutral-200 p-3 text-center">
          <MessageSquare className="w-4 h-4 text-[#EC5200] mx-auto mb-1" />
          <p className="font-display text-xs font-bold text-[#0A0A0A]">WhatsApp</p>
          <p className="text-[10px] text-neutral-500">Instant Table</p>
        </div>
        <div className="rounded-xl bg-orange-50 border border-[#EC5200]/35 p-3 text-center">
          <Star className="w-4 h-4 text-[#EC5200] mx-auto mb-1" />
          <p className="font-display text-xs font-bold text-[#0A0A0A]">Direct</p>
          <p className="text-[10px] text-[#EC5200] font-bold">0% OTA Cut</p>
        </div>
      </div>
    </div>
  </div>
);

// ============================================================================
// MAIN APPLICATION — MSQUAREMEDIA HOSPITALITY INDUSTRY PAGE
// ============================================================================

export default function HospitalityPage() {
  // Interactive Hospitality Service Spotlight State
  const [activeServiceId, setActiveServiceId] = useState('hospitality-branding');

  // Interactive Hospitality Brand Launch & Growth Form State
  const [selectedStageId, setSelectedStageId] = useState('pre-launch');
  const [selectedSubcategory, setSelectedSubcategory] = useState(
    'Luxury Hotels & Boutique Resorts'
  );
  const [selectedChannels, setSelectedChannels] = useState([
    'Direct Website Room / Table Bookings',
    'WhatsApp Instant Reservations & Banquet Desk'
  ]);
  const [selectedServices, setSelectedServices] = useState(
    HOSPITALITY_BUSINESS_STAGES[0].recommended
  );
  const [formState, setFormState] = useState({
    fullName: '',
    brandName: '',
    email: '',
    phone: '',
    city: '',
    propertyScale: 'Boutique Hotel / Fine Dining / Flagship Café',
    goal: 'Drive Commission-Free Direct Bookings & Footfall',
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

  // Switch Hospitality Stage & Smartly Pre-Fill Required Services
  const handleSelectBusinessStage = (stageObj) => {
    setSelectedStageId(stageObj.id);
    setSelectedServices(stageObj.recommended);
  };

  // Select Full Launch Blueprint from Section 4
  const handleActivateLaunchKit = () => {
    const starterStage = HOSPITALITY_BUSINESS_STAGES[0];
    setSelectedStageId(starterStage.id);
    setSelectedServices(HOSPITALITY_SERVICES_MATRIX.map((s) => s.title));
    setFormState((prev) => ({
      ...prev,
      goal: 'Launch New Hotel, Restaurant, Café or Venue',
      notes:
        'Interested in the complete Hospitality Launch Blueprint (Venue Identity, Culinary & Drone Shoots, Direct-Booking Website, Google Maps & Creator Launch Wave).'
    }));
    setFormSubmitted(false);
    scrollToSection('hospitality-consultation-form');
  };

  // Toggle booking channel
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

  // Prefill & jump to Hospitality brief form
  const jumpToHospitalityBrief = (serviceTitle = '', subcat = '') => {
    if (serviceTitle && !selectedServices.includes(serviceTitle)) {
      setSelectedServices((prev) => [...prev, serviceTitle]);
    }
    if (subcat) {
      setSelectedSubcategory(subcat);
    }
    setFormSubmitted(false);
    scrollToSection('hospitality-consultation-form');
  };

  // Submit handler
  const handleFormSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  const activeServiceObj =
    HOSPITALITY_SERVICES_MATRIX.find((s) => s.id === activeServiceId) ||
    HOSPITALITY_SERVICES_MATRIX[0];

  const activeStageObj =
    HOSPITALITY_BUSINESS_STAGES.find((st) => st.id === selectedStageId) ||
    HOSPITALITY_BUSINESS_STAGES[0];

  // Icon helper
  const renderIcon = (key, cls = 'w-5 h-5') => {
    switch (key) {
      case 'building':
        return <Building2 className={cls} />;
      case 'trending':
        return <TrendingUp className={cls} />;
      case 'eye':
        return <Eye className={cls} />;
      case 'sparkles':
        return <Sparkles className={cls} />;
      case 'camera':
        return <Camera className={cls} />;
      case 'globe':
        return <Globe className={cls} />;
      case 'flame':
        return <Flame className={cls} />;
      case 'users':
        return <Users className={cls} />;
      default:
        return <Utensils className={cls} />;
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
          SECTION 1: UPPER EXECUTIVE HERO — "WHERE MEMORABLE STAYS MEET DIGITAL STRATEGY"
          Mirrors Exact Upper Industry Design Format: Obsidian #0A0A0A + #EC5200 Glow
          + Right Bold "#We Love Problems" Hospitality Box
      ===================================================================== */}
      <section className="relative overflow-hidden bg-[#0A0A0A] border-b border-neutral-800">
        <div className="pointer-events-none absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#EC5200] via-orange-400 to-[#EC5200]" />
        <div className="pointer-events-none absolute -top-24 right-0 w-[560px] h-[560px] rounded-full bg-[#EC5200]/25 blur-[130px]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Copy Flow */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#EC5200]/45 bg-[#EC5200]/15 text-[#EC5200] text-[11px] font-bold uppercase tracking-[0.18em]">
                <Utensils className="w-3.5 h-3.5" />
                <span>Industries We Scale &bull; Hospitality Sector</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.06]">
                Where Memorable Stays Meet{' '}
                <span className="text-[#EC5200]">Digital Strategy</span>
              </h1>

              <p className="text-base sm:text-lg text-neutral-300 max-w-2xl leading-relaxed">
                At <strong className="text-white">Msquaremedia</strong>, we help good stays, iconic dining spaces, and celebration venues find great guests. From pre-launch buzz for a flagship café or resort to commission-free direct bookings, wedding season dominance, and packed weekday dining—we turn your physical hospitality into an unstoppable digital magnet.
              </p>

              {/* Layered CONTACT US CTA + Start-From-Scratch Jump */}
              <div className="flex flex-wrap items-center gap-4 pt-3">
                <button
                  type="button"
                  onClick={() => scrollToSection('hospitality-consultation-form')}
                  className="m2-layered-btn-dark inline-flex items-center gap-2.5 px-9 py-4 rounded-xl bg-[#EC5200] hover:bg-[#FF620F] text-white font-display text-xs sm:text-sm font-bold uppercase tracking-[0.16em]"
                >
                  <span>CONTACT US</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('hospitality-launch-requirements')}
                  className="inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-white hover:bg-neutral-100 text-[#0A0A0A] text-xs sm:text-sm font-bold tracking-wide transition-all"
                >
                  <span>What a Venue Needs to Launch</span>
                  <ArrowDownRight className="w-4 h-4 text-[#EC5200]" />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-5 border-t border-white/10 text-xs font-semibold text-neutral-300">
                <span className="inline-flex items-center gap-1.5">
                  <Camera className="w-4 h-4 text-[#EC5200]" />
                  Culinary &amp; Drone Property Shoots
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-[#EC5200]" />
                  Food &amp; Travel Creators
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-[#EC5200]" />
                  Direct Room, Table &amp; Event Bookings
                </span>
              </div>
            </div>

            {/* Right Bold Visual Box Matching Upper Format */}
            <div className="lg:col-span-5">
              <HospitalityProblemsHeroBox
                onTriggerContact={() => scrollToSection('hospitality-consultation-form')}
              />
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SIGNATURE BRAND ORANGE MARQUEE TICKER (HOSPITALITY FOCUS)
      ===================================================================== */}
      <div className="bg-[#EC5200] text-white py-3.5 overflow-hidden border-y border-orange-500/40">
        <div className="m2-marquee flex items-center gap-8 text-xs font-bold uppercase tracking-[0.2em]">
          <span>Direct Room &amp; Table Bookings</span>
          <span>&bull;</span>
          <span>Culinary &amp; Property Shoots</span>
          <span>&bull;</span>
          <span>Food &amp; Travel Influencers</span>
          <span>&bull;</span>
          <span>Google Maps &amp; Local SEO</span>
          <span>&bull;</span>
          <span>Wedding &amp; Banquet Lead Funnels</span>
          <span>&bull;</span>
          <span>Café &amp; QSR Meme Marketing</span>
          <span>&bull;</span>
          <span>Direct Room &amp; Table Bookings</span>
          <span>&bull;</span>
          <span>Culinary &amp; Property Shoots</span>
          <span>&bull;</span>
          <span>Food &amp; Travel Influencers</span>
          <span>&bull;</span>
          <span>Google Maps &amp; Local SEO</span>
          <span>&bull;</span>
          <span>Wedding &amp; Banquet Lead Funnels</span>
          <span>&bull;</span>
          <span>Café &amp; QSR Meme Marketing</span>
          <span>&bull;</span>
        </div>
      </div>

      {/* =====================================================================
          SECTION 2: HOSPITALITY IMPACT BENCHMARKS STRIP (PURE WHITE)
      ===================================================================== */}
      <section className="py-16 sm:py-20 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {HOSPITALITY_BENCHMARKS.map((item) => (
              <div
                key={item.label}
                className="rounded-3xl bg-white border border-neutral-200 border-t-4 border-t-[#EC5200] p-7 shadow-md hover:shadow-lg transition-all space-y-4"
              >
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-2xl bg-orange-50 border border-[#EC5200]/25 flex items-center justify-center text-[#EC5200]">
                    {renderIcon(item.iconKey, 'w-5 h-5')}
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400">
                    M² Hospitality Impact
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
          SECTION 3: "EXPERIENCES THAT CAPTIVATE, STRATEGIES THAT FILL EVERY SEAT"
          Mirrors Upper Narrative Section 1 — Pure White Visual Left, Narrative & CTA Right
      ===================================================================== */}
      <section className="py-20 sm:py-28 bg-neutral-50 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left Pure White Guest Desire Loop Visual */}
            <div className="lg:col-span-5">
              <HospitalityDesireLoopVisual />
            </div>

            {/* Right Narrative Copy */}
            <div className="lg:col-span-7 space-y-6">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.22em] text-[#EC5200]">
                Built for Stays, Dining &amp; Celebrations
              </span>

              <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#0A0A0A] leading-[1.08]">
                Experiences That Captivate, Strategies That Fill Every Seat
              </h2>

              <div className="h-0.5 w-full bg-gradient-to-r from-[#EC5200] via-neutral-300 to-transparent" />

              <div className="space-y-4 text-sm sm:text-base text-neutral-600 leading-relaxed">
                <p>
                  At <strong className="text-[#0A0A0A]">Msquaremedia</strong>, we understand that hospitality isn&rsquo;t sold on bullet points—it&rsquo;s sold on feeling. Whether a family is shortlisting a luxury wedding resort, a traveler is hunting for a weekend escape, or friends are debating Friday night dinner plans, your digital presence must make them taste, feel, and crave your space immediately.
                </p>
                <p>
                  Partnering with <strong className="text-[#0A0A0A]">Msquaremedia</strong> means replacing heavy third-party OTA commissions and quiet mid-week calendars with an owned direct-booking engine. From sensory culinary and architectural shoots to viral local creator tastings, witty weekend memes, Google Maps top-3 SEO, and banquet lead ads—we turn online discovery into booked suites, packed tables, and sold-out celebration calendars.
                </p>
                <p className="font-semibold text-[#0A0A0A]">
                  Work with an agency that pairs sensory storytelling with real occupancy math—Msquaremedia is your dedicated hospitality growth partner.
                </p>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => scrollToSection('hospitality-consultation-form')}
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
          SECTION 4: MANDATORY LAUNCH-TO-FULL-HOUSE HOSPITALITY BLUEPRINT
          "What Services Does a Hospitality Brand Need to Launch or Scale?"
          Pure White Canvas + 4 Chronological Phases + 1-Click Prefill CTA
      ===================================================================== */}
      <section
        id="hospitality-launch-requirements"
        className="py-20 sm:py-28 bg-white border-b border-neutral-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.22em] text-[#EC5200]">
                <Compass className="w-4 h-4" />
                <span>Start-to-Scale Hospitality Requirements</span>
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0A0A0A] mt-2 leading-tight">
                What Services Does a Hospitality Brand Need to Launch Strong?
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 mt-3 leading-relaxed">
                Opening a new hotel, fine-dining courtyard, specialty café, or banquet lawn—or revamping an existing property—requires the right creative and booking sequence. Here is the exact four-phase blueprint we deploy to turn openings into city-wide sensations.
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

          {/* 4-Phase Mandatory Launch Requirements Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {HOSPITALITY_LAUNCH_REQUIREMENTS.map((req) => (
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
          SECTION 5: "YOU CRAFT THE EXPERIENCE, WE BRING THE GUESTS" BANNER
          Mirrors Upper Bold Brand Orange Banner
      ===================================================================== */}
      <section className="py-16 sm:py-20 bg-neutral-50 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl bg-gradient-to-br from-[#EC5200] via-[#DF4B00] to-[#B83B00] p-10 sm:p-16 text-center space-y-5 shadow-2xl overflow-hidden">
            <div className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-white/10 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-black/20 blur-3xl" />

            <div className="relative z-10 space-y-5 max-w-3xl mx-auto">
              <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight">
                You Craft the Experience, We Bring the Guests
              </h2>
              <p className="text-base sm:text-xl text-white/95 font-medium leading-relaxed">
                From boutique resorts and grand wedding lawns to neighborhood cafés and fine dining, we power hospitality brands with sensory storytelling and commission-free bookings.
              </p>
              <div className="pt-3">
                <button
                  type="button"
                  onClick={() => scrollToSection('hospitality-consultation-form')}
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
          SECTION 6: "WHAT DRIVES OUR HOSPITALITY GROWTH STRATEGY?"
          Mirrors Upper Narrative Section 2 — Obsidian Dark + Crisp Pure White Left Visual
      ===================================================================== */}
      <section className="py-20 sm:py-28 bg-[#0A0A0A] text-white border-b border-neutral-800 relative overflow-hidden">
        <div className="pointer-events-none absolute -bottom-24 right-0 w-[480px] h-[480px] rounded-full bg-[#EC5200]/20 blur-[130px]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left Pure White Occupancy & Seasonal Curve Visual */}
            <div className="lg:col-span-5">
              <HospitalityGrowthTrajectoryVisual />
            </div>

            {/* Right Narrative Copy */}
            <div className="lg:col-span-7 space-y-6">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.22em] text-[#EC5200]">
                Occupancy Economics &amp; Local Dominance
              </span>

              <h2 className="font-display text-3xl sm:text-5xl font-bold text-white leading-[1.08]">
                What Drives Our Hospitality Growth Strategy?
              </h2>

              <div className="h-0.5 w-full bg-gradient-to-r from-[#EC5200] via-white/20 to-transparent" />

              <div className="space-y-4 text-sm sm:text-base text-neutral-300 leading-relaxed">
                <p>
                  Hospitality marketing demands sensory allure, razor-sharp local timing, and zero wasted seat capacity. As a specialized hospitality growth agency, we craft strategies that go far beyond pretty food pictures—combining scroll-stopping Reels, trusted food and travel creators, and day-parted local ads to keep your property buzzing every day of the week.
                </p>
                <p>
                  We engineer full-year booking momentum across <strong className="text-white">Weekday Corporate Dining, Long-Weekend Staycations, Festive Buffets, New Year Celebrations, and Peak Wedding Seasons</strong>. From ranking your venue #1 on Google Maps to routing direct room, table, and banquet inquiries straight to your WhatsApp desk without paying aggregator cuts, we help your hospitality brand become the city&rsquo;s default destination.
                </p>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => scrollToSection('hospitality-consultation-form')}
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
          SECTION 7: INTERACTIVE 6-PILLAR HOSPITALITY SERVICES ECOSYSTEM (PURE WHITE)
      ===================================================================== */}
      <section
        id="hospitality-services-ecosystem"
        className="py-20 sm:py-28 bg-white border-b border-neutral-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#EC5200]">
                Full-Funnel Hospitality Capabilities
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0A0A0A] mt-2 leading-tight">
                How We Fill Rooms, Tables &amp; Celebration Calendars
              </h2>
            </div>
            <p className="text-sm sm:text-base text-neutral-600 max-w-md leading-relaxed">
              Click any of our six specialized hospitality pillars below to inspect exact studio deliverables and add them directly to your custom roadmap.
            </p>
          </div>

          {/* 6 Interactive Hospitality Service Tiles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
            {HOSPITALITY_SERVICES_MATRIX.map((svc) => {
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

          {/* Active Hospitality Service Deep-Dive Card */}
          <div className="rounded-3xl bg-neutral-50 border-2 border-[#EC5200]/45 p-7 sm:p-10 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-block px-3 py-1 rounded-full bg-[#EC5200] text-white text-[10px] font-bold uppercase tracking-wider">
                Hospitality Pillar {activeServiceObj.num} &bull; {activeServiceObj.tag}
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
                  onClick={() => jumpToHospitalityBrief(activeServiceObj.title)}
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
                  Key Hospitality Deliverables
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
          SECTION 8: SPECIALIZED HOSPITALITY SUB-CATEGORIES WE SERVE (LIGHT + WHITE)
      ===================================================================== */}
      <section className="py-20 bg-neutral-50 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#EC5200]">
                Hospitality Vertical Mastery
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0A0A0A] mt-2 leading-tight">
                Tailored Playbooks Across Every Hospitality Format
              </h2>
            </div>
            <p className="text-sm text-neutral-600 max-w-md leading-relaxed">
              A destination wedding resort attracts guests differently than a neighborhood specialty café. Select your venue format below to pre-fill a custom growth brief.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {HOSPITALITY_SUBCATEGORIES.map((cat, idx) => (
              <div
                key={cat.id}
                className="group rounded-3xl bg-white border border-neutral-200 hover:border-[#EC5200] p-6 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between space-y-4"
              >
                <div>
                  <span className="font-display text-xs font-bold text-[#EC5200]">
                    FORMAT 0{idx + 1}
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
                  onClick={() => jumpToHospitalityBrief('', cat.title)}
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
          SECTION 9: LAUNCH-TO-FULL-HOUSE 4-STEP PROCESS (OBSIDIAN + PURE WHITE CARDS)
      ===================================================================== */}
      <section className="py-20 bg-[#0A0A0A] text-white border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#EC5200]">
              From Opening Night to Year-Round Loyalty
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2">
              How We Turn Hospitality Spaces Into Must-Visit Destinations
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {HOSPITALITY_MOMENTUM_STEPS.map((item) => (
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
          "Still Unsure? We'll help you unlock the right guest channels and booking plan."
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
                We&rsquo;ll help you unlock the right guest channels and booking plan.
              </h2>
            </div>

            <div className="lg:col-span-5 relative z-10 space-y-5 lg:pl-6">
              <p className="text-sm sm:text-lg text-white/95 font-medium leading-relaxed">
                From sensory food &amp; resort shoots to direct room and table bookings, we build what iconic venues need.
              </p>
              <button
                type="button"
                onClick={() => scrollToSection('hospitality-consultation-form')}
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
          SECTION 11: INTERACTIVE HOSPITALITY REQUIREMENT BUILDER (LIGHT + WHITE)
          Auto-Pre-Fills Required Services Based on Property / Venue Stage
      ===================================================================== */}
      <section
        id="hospitality-consultation-form"
        className="py-20 sm:py-28 bg-neutral-50 border-b border-neutral-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Pure White Hospitality Strategy Desk Summary */}
            <div className="lg:col-span-4 rounded-3xl bg-white border border-neutral-200 border-t-4 border-t-[#EC5200] p-7 shadow-lg space-y-6 lg:sticky lg:top-8">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#EC5200]">
                  M² Hospitality Strategy Desk
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0A0A0A] mt-1 leading-tight">
                  Configure Your Hospitality Growth Plan
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 mt-2 leading-relaxed">
                  Select your venue&rsquo;s current stage—whether pre-launch or boosting occupancy—and we auto-suggest the exact required services.
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-neutral-200">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                    Current Venue Stage
                  </p>
                  <span className="inline-block mt-1.5 px-3 py-1 rounded-full bg-[#0A0A0A] text-white text-xs font-bold">
                    {activeStageObj.label}
                  </span>
                </div>

                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                    Hospitality Format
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
                    <Coffee className="w-4 h-4 text-[#EC5200] shrink-0" />
                    <span>On-Property Culinary, Suite &amp; Drone Crew</span>
                  </div>
                  <div className="flex items-center gap-2 font-bold text-[#0A0A0A]">
                    <Award className="w-4 h-4 text-[#EC5200] shrink-0" />
                    <span>Ahmedabad HQ &bull; Gujarat &amp; Pan-India Destinations</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Pure White Interactive Hospitality Requirement Form */}
            <div className="lg:col-span-8 rounded-3xl bg-white border border-neutral-200 shadow-xl p-6 sm:p-10">
              {formSubmitted ? (
                <div className="rounded-2xl bg-neutral-50 border border-neutral-200 border-l-4 border-l-[#EC5200] p-7 space-y-4">
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#EC5200]">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Hospitality Consultation Brief Logged</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#0A0A0A]">
                    Our Hospitality Strategists Are Preparing Your Booking Blueprint!
                  </h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">
                    Thank you, <strong>{formState.fullName || 'Partner'}</strong>. We have received your brief for{' '}
                    <strong>{formState.brandName || 'your hospitality property'}</strong> (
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
                        propertyScale: 'Boutique Hotel / Fine Dining / Flagship Café',
                        goal: 'Drive Commission-Free Direct Bookings & Footfall',
                        notes: ''
                      });
                    }}
                    className="px-6 py-2.5 rounded-full bg-[#EC5200] hover:bg-[#FF620F] text-white text-xs font-bold"
                  >
                    Submit Another Hospitality Brief
                  </button>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-7">
                  {/* Step 1: Select Hospitality Business Stage (Auto-Pre-Fills Required Services) */}
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <label className="text-xs font-bold uppercase tracking-[0.16em] text-[#0A0A0A]">
                        1. Select Your Hospitality Property Stage
                      </label>
                      <span className="text-[11px] font-bold text-[#EC5200] bg-orange-50 px-2.5 py-0.5 rounded-full">
                        Auto-Pre-Fills Required Services
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {HOSPITALITY_BUSINESS_STAGES.map((st) => {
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

                  {/* Step 2: Select Hospitality Format */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-[0.16em] text-[#0A0A0A] mb-3">
                      2. Select Your Hospitality Category
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                      {HOSPITALITY_SUBCATEGORIES.map((cat) => {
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
                      3. Required Services to Launch or Scale (Customize Anytime)
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {HOSPITALITY_SERVICES_MATRIX.map((svc) => {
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

                  {/* Step 4: Target Guest & Booking Channels */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-[0.16em] text-[#0A0A0A] mb-3">
                      4. Target Guest &amp; Booking Channels
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {HOSPITALITY_BOOKING_CHANNELS.map((ch) => {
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

                  {/* Step 5: Contact & Property Context */}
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
                          Hotel / Restaurant / Venue Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formState.brandName}
                          onChange={(e) =>
                            setFormState({ ...formState, brandName: e.target.value })
                          }
                          placeholder="Property or hospitality brand name"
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
                          placeholder="you@property.com"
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
                          Property City / Destination
                        </label>
                        <input
                          type="text"
                          value={formState.city}
                          onChange={(e) => setFormState({ ...formState, city: e.target.value })}
                          placeholder="e.g. Ahmedabad, Udaipur, Goa"
                          className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm focus:outline-none focus:border-[#EC5200]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                          Property / Outlet Scale
                        </label>
                        <select
                          value={formState.propertyScale}
                          onChange={(e) =>
                            setFormState({ ...formState, propertyScale: e.target.value })
                          }
                          className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm focus:outline-none focus:border-[#EC5200]"
                        >
                          <option value="Boutique Hotel / Fine Dining / Flagship Café">
                            Boutique Hotel / Fine Dining / Flagship Café
                          </option>
                          <option value="Luxury Resort / Wedding & Banquet Destination">
                            Luxury Resort / Wedding &amp; Banquet Destination
                          </option>
                          <option value="Multi-Outlet QSR / Café Chain / Franchise">
                            Multi-Outlet QSR / Café Chain / Franchise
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
                          <option value="Drive Commission-Free Direct Bookings & Footfall">
                            Drive Commission-Free Direct Bookings &amp; Footfall
                          </option>
                          <option value="Launch New Hotel, Restaurant, Café or Venue">
                            Launch New Hotel, Restaurant, Café or Venue
                          </option>
                          <option value="Book More Weddings, Banquets & Corporate Events">
                            Book More Weddings, Banquets &amp; Corporate Events
                          </option>
                          <option value="Boost Weekday Occupancy & Local Brand Buzz">
                            Boost Weekday Occupancy &amp; Local Brand Buzz
                          </option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                        Property Highlights, Peak Season &amp; Notes
                      </label>
                      <textarea
                        rows={3}
                        value={formState.notes}
                        onChange={(e) => setFormState({ ...formState, notes: e.target.value })}
                        placeholder="Share room count, seating capacity, cuisine/ambience theme, upcoming opening dates, or event goals..."
                        className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm focus:outline-none focus:border-[#EC5200]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 py-4 rounded-full bg-[#EC5200] hover:bg-[#FF620F] text-white text-sm font-bold tracking-wide transition-all shadow-lg shadow-[#EC5200]/25"
                    >
                      <Send className="w-4 h-4" />
                      <span>Send Hospitality Growth Requirement</span>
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
              Hospitality Sector Clarity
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