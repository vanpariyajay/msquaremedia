import React, { useState } from 'react';
import {
  TrendingUp,
  Target,
  BarChart3,
  MousePointerClick,
  Search,
  ShoppingBag,
  Layers,
  Repeat,
  Sliders,
  Users,
  Megaphone,
  Zap,
  ShieldCheck,
  CheckCircle2,
  Check,
  ArrowRight,
  ArrowDownRight,
  Send,
  ChevronDown,
  Activity,
  Database,
  Sparkles,
  Crosshair,
  GitBranch,
  Award,
  Clock,
  Filter
} from 'lucide-react';

// ============================================================================
// DATA MODELS — MSQUAREMEDIA PERFORMANCE MARKETING PAGE (ZERO PRICING)
// ============================================================================

const PERFORMANCE_BENCHMARKS = [
  {
    value: '4.8x',
    label: 'Target Blended ROAS',
    sub: 'Scaling paid acquisition across Meta and Google strictly around unit-economic profitability and contribution margin.',
    iconKey: 'trending'
  },
  {
    value: '9.0+',
    label: 'Meta CAPI Match Quality',
    sub: 'Server-side Conversions API and clean GA4 event architecture that eliminates attribution blindness and lowers CPMs.',
    iconKey: 'shield'
  },
  {
    value: '-38%',
    label: 'Lower Cost Per Lead (CPL)',
    sub: 'Continuous creative A/B testing, negative-keyword hygiene, and CRO landing pages that filter out junk traffic.',
    iconKey: 'target'
  }
];

// Exact 9 Channels from Screenshot 1 (image_4e9301.png — "Performance Channels We Master")
const PERFORMANCE_CHANNELS = [
  {
    id: 'ppc-google-ads',
    num: '01',
    title: 'PPC (Google Ads)',
    badge: 'High-Intent Search',
    iconKey: 'search',
    tagline: 'Capture buyers at the exact second they are actively searching for your solution.',
    description:
      'We architect tightly segmented Google Search, Performance Max (PMax), and YouTube conversion campaigns backed by aggressive negative-keyword sculpting and clean conversion tracking—so zero budget leaks on irrelevant clicks.',
    primaryKpi: 'Cost Per Qualified Lead & Search ROAS',
    deliverables: [
      'Intent-Segmented Search & Performance Max Campaigns',
      'Weekly Search-Term & Negative Keyword Sculpting',
      'Ad Copy Extensions, Sitelinks & Callout Testing',
      'Enhanced Conversions & Offline CRM Revenue Sync'
    ]
  },
  {
    id: 'cro',
    num: '02',
    title: 'CRO (Conversion Rate Optimisation)',
    badge: 'Revenue Multiplier',
    iconKey: 'sliders',
    tagline: 'Extract dramatically more revenue from the exact same ad spend.',
    description:
      'Scaling broken funnels only burns money faster. We analyze heatmaps, session recordings, and checkout drop-offs to eliminate friction across product pages, cart drawers, and lead forms—lifting conversion velocity.',
    primaryKpi: 'Storefront CVR & Checkout Completion Rate',
    deliverables: [
      'Heatmap, Scroll-Depth & Funnel Drop-Off Audits',
      'Cart Drawer, Prepaid UPI Nudge & Checkout Tuning',
      'Offer Architecture, Social Proof & Trust Placement',
      'Continuous Hypothesis-Driven Split Testing'
    ]
  },
  {
    id: 'crm-integration',
    num: '03',
    title: 'CRM Integration',
    badge: 'Closed-Loop Data',
    iconKey: 'database',
    tagline: 'Connect your ad platforms directly to real sales pipeline outcomes.',
    description:
      'Clicks and form fills mean nothing if leads go cold or algorithms optimize for low-quality inquiries. We wire Meta and Google directly into your CRM and WhatsApp workflows so platforms learn which clicks actually turn into paying customers.',
    primaryKpi: 'Lead-to-Close Velocity & Offline Attribution',
    deliverables: [
      'Instant Lead Auto-Routing to CRM & WhatsApp',
      'Offline Conversion API (CAPI) Feedback Loops',
      'Automated Lead Nurturing & Follow-Up Triggers',
      'Pipeline Stage Attribution Reporting'
    ]
  },
  {
    id: 'keyword-research',
    num: '04',
    title: 'Keyword Research',
    badge: 'Commercial Intelligence',
    iconKey: 'crosshair',
    tagline: 'Uncovering high-margin buyer search queries your competitors overlook.',
    description:
      'We move far beyond broad, expensive vanity keywords. Our performance analysts map commercial-intent long-tail keywords, competitor gaps, and regional buyer language to unlock lower CPCs and sharper lead quality.',
    primaryKpi: 'Quality Score & Commercial Intent Match',
    deliverables: [
      'Competitor Auction & Keyword Gap Intelligence',
      'Bottom-of-Funnel Commercial Intent Mapping',
      'Regional & Local Buyer Query Clustering',
      'Comprehensive Negative Keyword Protection Lists'
    ]
  },
  {
    id: 'shopping-ads',
    num: '05',
    title: 'Shopping Ads',
    badge: 'E-Commerce Scale',
    iconKey: 'shopping',
    tagline: 'Put your exact product photo, title, and offer directly at the top of Google.',
    description:
      'For D2C and retail catalogs, Google Shopping and Meta Advantage+ Catalog Ads are high-intent revenue machines. We optimize Merchant Center feeds, segment hero SKUs by margin, and scale winning collections aggressively.',
    primaryKpi: 'SKU-Level ROAS & New Customer Acquisition',
    deliverables: [
      'Google Merchant Center Feed & Title Optimization',
      'Margin-Based Hero SKU & Zombie SKU Segmentation',
      'Meta Dynamic Product Ads (DPA) & Catalog Feeds',
      'Seasonal Sale & Promotional Feed Overrides'
    ]
  },
  {
    id: 'landing-page-optimisation',
    num: '06',
    title: 'Landing Page Optimisation',
    badge: 'Post-Click Conversion',
    iconKey: 'click',
    tagline: 'Dedicated post-click pages engineered to turn paid traffic into instant action.',
    description:
      'Sending paid ad clicks to a cluttered homepage kills ROAS. We design and refine razor-sharp, mobile-first landing pages matching your exact ad hook—delivering sub-2-second load speeds and crystal-clear CTAs.',
    primaryKpi: 'Landing Page Bounce Rate & Lead CVR',
    deliverables: [
      'Message-Matched Ad-to-Headline Architecture',
      'Mobile-First Speed Tuning (<1.8s Load Time)',
      'Sticky Conversion CTAs & WhatsApp Quick-Triggers',
      'Multi-Step Qualifying Forms to Cut Junk Leads'
    ]
  },
  {
    id: 'paid-social',
    num: '07',
    title: 'Paid Social (Meta, LinkedIn)',
    badge: 'Algorithmic Demand',
    iconKey: 'megaphone',
    tagline: 'Creating explosive product demand across Instagram, Facebook, and LinkedIn.',
    description:
      'We pair Meta Advantage+ Shopping and high-velocity Reels creatives for consumer brands with precision job-title and account-based targeting on LinkedIn for B2B enterprises—scaling spend safely while protecting CAC.',
    primaryKpi: 'Blended ROAS, Thumb-Stop Rate & B2B SQLs',
    deliverables: [
      'Meta Advantage+ Shopping & Full-Funnel Campaigns',
      'Creator Whitelisted Partnership Ads Scaling',
      'LinkedIn Decision-Maker & ABM Lead Generation',
      'Server-Side Meta CAPI Tracking & Attribution'
    ]
  },
  {
    id: 'ads-ab-testing',
    num: '08',
    title: 'Ads A/B Testing',
    badge: 'Creative Velocity',
    iconKey: 'branch',
    tagline: 'Replacing creative guesswork with structured, scientific winning iterations.',
    description:
      'Creative is the #1 targeting lever in modern paid media. We run disciplined weekly A/B tests across 3-second video hooks, static offer angles, UGC vs. studio formats, and headlines—killing losers fast and scaling proven winners.',
    primaryKpi: 'Hook Rate (3s), Hold Rate & Winning Ad Ratio',
    deliverables: [
      'Structured Weekly Creative Hook & Angle Sprints',
      'Isolated Variable Testing (Visual, Copy, Offer, CTA)',
      'Creative Fatigue Monitoring & Proactive Refresh',
      'Iterative Scaling of Top-Performing Ad Controls'
    ]
  },
  {
    id: 'advanced-retargeting',
    num: '09',
    title: 'Advanced Retargeting',
    badge: 'Revenue Recovery',
    iconKey: 'repeat',
    tagline: 'Converting high-intent window shoppers who didn’t buy on their first visit.',
    description:
      'Over 92% of first-time visitors leave without converting. We deploy dynamic, sequential retargeting across Meta, Google Display, and YouTube—serving tailored testimonials, objection-busters, and reminders based on exact user behavior.',
    primaryKpi: 'Retargeting ROAS & Cart Recovery Rate',
    deliverables: [
      'Behavioral Window Segmentation (7-Day, 30-Day, Cart)',
      'Dynamic Catalog & Viewed-Product Reminders',
      'Objection-Handling Testimonials & Founder Proof Ads',
      'Frequency Capping to Prevent Audience Burnout'
    ]
  }
];

// Exact 3 Core Strategy Pillars from Screenshot 2 (image_4e9325.png)
const THOUSANDS_TO_MILLIONS_PILLARS = [
  {
    num: '01',
    title: 'Precise Targeting',
    desc: 'Utilising deep data insights for ads that reach only your ideal, high-value, commercial-intent customers.',
    iconKey: 'crosshair'
  },
  {
    num: '02',
    title: 'Engaging Content',
    desc: 'Building narratives and high-impact creatives that convert casual browsers into brand loyalists.',
    iconKey: 'sparkles'
  },
  {
    num: '03',
    title: 'Influencer Collabs',
    desc: 'Partnering with strategic voices to build authentic communities and social proof around your products.',
    iconKey: 'users'
  }
];

// Exact 3-Step Methodology from Screenshot 4 (image_4e937e.png)
const GROWTH_FRAMEWORK_STEPS = [
  {
    num: '01',
    title: 'Understand & Uncover',
    desc: 'We immerse ourselves in your brand and the specific complexities of your market to uncover the singular, powerful insight that defines your winning strategy.'
  },
  {
    num: '02',
    title: 'Measure & Optimise',
    desc: 'We are relentless about tracking key metrics. Every click, lead, and conversion is analysed, allowing us to adjust strategies instantly to maximise ROI and efficiency.'
  },
  {
    num: '03',
    title: 'Adapt & Evolve',
    desc: 'The digital landscape shifts constantly. We remain agile, fine-tuning your campaigns in real-time to keep you ahead of the curve and secure long-term market leadership.'
  }
];

// Full-Funnel Performance Architecture (Mandatory Agency Depth)
const FUNNEL_STAGES = [
  {
    stage: 'TOF // TOP OF FUNNEL',
    title: 'Demand Creation & Discovery',
    channels: 'Meta Reels, YouTube, Creator Whitelisting & Broad PMax',
    focus: 'Stop the scroll with bold hooks, problem-agitation videos, and category-leading brand storytelling to pull fresh cold buyers in.',
    kpi: 'Thumb-Stop Ratio & New Visitor Velocity'
  },
  {
    stage: 'MOF // MIDDLE OF FUNNEL',
    title: 'Consideration & Trust Proof',
    channels: 'Google Search, Shopping Ads, UGC Reviews & Landing Pages',
    focus: 'Capture active commercial intent with comparison angles, clinical/heritage authority, macro product visuals, and fast landing pages.',
    kpi: 'Add-to-Cart Rate & Qualified Lead Rate'
  },
  {
    stage: 'BOF // BOTTOM OF FUNNEL',
    title: 'Conversion, Retargeting & LTV',
    channels: 'Dynamic Retargeting, CRM Sync & WhatsApp Cart Recovery',
    focus: 'Close undecided high-intent prospects with tailored objection-busters, prepaid nudges, and retention flows that compound lifetime value.',
    kpi: 'Blended ROAS, CPL & Repeat Purchase Rate'
  }
];

const FAQ_ITEMS = [
  {
    q: 'Do we retain 100% ownership of our Meta Ad Account, Google Ads Account, and Pixel data?',
    a: 'Yes, always. Msquaremedia never holds your ad accounts or historical pixel data hostage. All campaigns are built and scaled inside your own Business Manager and Google Ads accounts with full administrative transparency.'
  },
  {
    q: 'How does Msquaremedia fix inaccurate ad tracking caused by iOS and browser privacy blocks?',
    a: 'Before scaling a single rupee of budget, our technical team audits and deploys Server-Side Meta Conversions API (CAPI), Google Enhanced Conversions, and clean GA4 event mapping—restoring signal accuracy so ad algorithms bid on real buyers.'
  },
  {
    q: 'Does your Performance Marketing team also handle ad creatives and landing page improvements?',
    a: 'Yes. Media buying without fresh creative velocity hits a ceiling fast. Our performance strategists work side-by-side with Msquaremedia’s in-house designers, video editors, AI studio, and web CRO team to launch weekly creative A/B tests and landing page upgrades.'
  },
  {
    q: 'How frequently do we receive performance reports and strategy reviews?',
    a: 'You get real-time dashboard visibility into spend, leads, CPL, and blended ROAS, paired with concise weekly performance digests and structured bi-weekly growth calls focused on what we tested, what won, and what scales next.'
  }
];

// ============================================================================
// CUSTOM ARCHITECTURAL VISUAL 1 (FOR SCREENSHOT 2: "THOUSANDS TO MILLIONS")
// Represents Strategy Pieces Locking Into a Scalable Growth Engine in M² Theme
// ============================================================================

const StrategySynergyVisual = () => (
  <div className="rounded-3xl bg-[#0A0A0A] text-white p-6 sm:p-8 shadow-2xl border-2 border-neutral-200 relative overflow-hidden">
    <div className="pointer-events-none absolute -top-20 -right-20 w-64 h-64 rounded-full bg-[#EC5200]/30 blur-3xl" />

    <div className="relative z-10 space-y-5">
      {/* Top Status Strip */}
      <div className="flex items-center justify-between pb-4 border-b border-white/10">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#EC5200]">
            M² Growth Architecture
          </p>
          <p className="font-display text-base font-bold text-white mt-0.5">
            3 Core Levers Locked in Sync
          </p>
        </div>
        <span className="px-3 py-1 rounded-full bg-[#EC5200] text-white text-[10px] font-bold uppercase tracking-wider">
          Scaling Live
        </span>
      </div>

      {/* Interlocking Strategic Pieces Grid */}
      <div className="grid grid-cols-2 gap-3.5">
        <div className="rounded-2xl bg-white text-[#0A0A0A] p-4 space-y-2 shadow-lg">
          <div className="w-9 h-9 rounded-xl bg-orange-50 text-[#EC5200] flex items-center justify-center">
            <Crosshair className="w-5 h-5" />
          </div>
          <p className="font-display text-sm font-bold">Precise Targeting</p>
          <p className="text-[11px] text-neutral-600 leading-snug">
            High-intent commercial audience modeling &amp; CAPI signals.
          </p>
        </div>

        <div className="rounded-2xl bg-[#EC5200] text-white p-4 space-y-2 shadow-lg">
          <div className="w-9 h-9 rounded-xl bg-white/20 text-white flex items-center justify-center">
            <Sparkles className="w-5 h-5" />
          </div>
          <p className="font-display text-sm font-bold">Engaging Content</p>
          <p className="text-[11px] text-white/90 leading-snug">
            Weekly thumb-stop Reels, static hooks &amp; offer A/B tests.
          </p>
        </div>

        <div className="rounded-2xl bg-white/10 border border-white/15 text-white p-4 space-y-2">
          <div className="w-9 h-9 rounded-xl bg-[#EC5200] text-white flex items-center justify-center">
            <Users className="w-5 h-5" />
          </div>
          <p className="font-display text-sm font-bold">Influencer Collabs</p>
          <p className="text-[11px] text-neutral-300 leading-snug">
            Creator whitelisted ads compounding native social proof.
          </p>
        </div>

        <div className="rounded-2xl bg-white text-[#0A0A0A] border-2 border-[#EC5200] p-4 flex flex-col justify-between shadow-lg">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#EC5200]">
            Compounded Output
          </span>
          <div>
            <p className="font-display text-2xl font-bold text-[#0A0A0A]">
              10x <span className="text-[#EC5200]">Scale</span>
            </p>
            <p className="text-[10px] font-semibold text-neutral-500">
              Thousands &rarr; Millions Trajectory
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Trajectory Spark Bar */}
      <div className="rounded-2xl bg-white/5 border border-white/10 p-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Activity className="w-5 h-5 text-[#EC5200] shrink-0" />
          <div>
            <p className="text-xs font-bold text-white">Fiduciary Capital Discipline</p>
            <p className="text-[11px] text-neutral-400">
              Every creative, audience, and bid tied to real margin.
            </p>
          </div>
        </div>
        <span className="font-display text-xs font-bold text-[#EC5200] shrink-0">ROI FIRST</span>
      </div>
    </div>
  </div>
);

// ============================================================================
// CUSTOM ARCHITECTURAL VISUAL 2 (FOR SCREENSHOT 4: "DATA-DRIVEN FRAMEWORK")
// Re-imagines the Laptop + Megaphone + Rising Chart + Checkmark + ROI Tag in M² Theme
// ============================================================================

const DataGrowthDashboardVisual = () => (
  <div className="relative rounded-3xl bg-[#0A0A0A] p-6 sm:p-8 shadow-2xl border-2 border-neutral-200 overflow-hidden">
    <div className="pointer-events-none absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-[#EC5200]/30 blur-3xl" />

    <div className="relative z-10 space-y-5">
      {/* Floating Top Badges echoing Screenshot 4 Icons (Megaphone + Verified Check) */}
      <div className="flex items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-2xl bg-[#EC5200] text-white shadow-lg">
          <Megaphone className="w-4 h-4" />
          <span className="text-xs font-bold uppercase tracking-wider">Live Ad Signals</span>
        </div>
        <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-white text-[#0A0A0A] shadow-lg">
          <CheckCircle2 className="w-4 h-4 text-[#EC5200]" />
          <span className="text-xs font-bold">CAPI Verified</span>
        </div>
      </div>

      {/* Laptop Screen Frame (Pure White Analytics Card Inside Dark Bezel) */}
      <div className="rounded-2xl bg-neutral-900 border-2 border-neutral-700 p-4 sm:p-5 shadow-xl">
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#EC5200]" />
            <span className="w-2.5 h-2.5 rounded-full bg-neutral-600" />
            <span className="w-2.5 h-2.5 rounded-full bg-neutral-600" />
          </div>
          <span className="text-[10px] font-mono text-neutral-400">
            M2_PERFORMANCE_TELEMETRY.LIVE
          </span>
        </div>

        {/* Rising Performance Growth SVG Graph */}
        <div className="relative h-44 w-full bg-[#0A0A0A] rounded-xl border border-white/10 p-4 flex flex-col justify-between overflow-hidden">
          <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider">
            <span className="text-neutral-400">Blended Revenue Trajectory</span>
            <span className="text-[#EC5200]">+284% YoY Growth</span>
          </div>

          <svg className="w-full h-28" viewBox="0 0 360 110" fill="none">
            {/* Subtle Horizontal Grid Lines */}
            <line x1="0" y1="25" x2="360" y2="25" stroke="rgba(255,255,255,0.08)" strokeDasharray="4 4" />
            <line x1="0" y1="60" x2="360" y2="60" stroke="rgba(255,255,255,0.08)" strokeDasharray="4 4" />
            <line x1="0" y1="95" x2="360" y2="95" stroke="rgba(255,255,255,0.08)" strokeDasharray="4 4" />

            {/* Area Fill */}
            <path
              d="M12 96 L82 78 L142 84 L208 48 L272 54 L344 14 L344 106 L12 106 Z"
              fill="url(#m2OrangeGrad)"
            />

            {/* Crisp Rising Brand Orange Line */}
            <path
              d="M12 96 L82 78 L142 84 L208 48 L272 54 L344 14"
              stroke="#EC5200"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Arrowhead at Peak */}
            <polygon points="348,11 334,12 343,24" fill="#EC5200" />

            {/* Key Data Nodes */}
            <circle cx="82" cy="78" r="4" fill="#FFFFFF" stroke="#EC5200" strokeWidth="2.5" />
            <circle cx="208" cy="48" r="4" fill="#FFFFFF" stroke="#EC5200" strokeWidth="2.5" />
            <circle cx="344" cy="14" r="5" fill="#EC5200" stroke="#FFFFFF" strokeWidth="2" />

            <defs>
              <linearGradient id="m2OrangeGrad" x1="180" y1="14" x2="180" y2="106" gradientUnits="userSpaceOnUse">
                <stop stopColor="#EC5200" stopOpacity="0.45" />
                <stop offset="1" stopColor="#EC5200" stopOpacity="0.02" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Bottom 3 Live Metric Tiles inside Laptop */}
        <div className="grid grid-cols-3 gap-2.5 mt-4">
          <div className="rounded-xl bg-white text-[#0A0A0A] p-3 text-center">
            <p className="font-display text-base font-bold text-[#EC5200]">4.8x</p>
            <p className="text-[9px] font-bold uppercase text-neutral-500">Blended ROAS</p>
          </div>
          <div className="rounded-xl bg-white text-[#0A0A0A] p-3 text-center">
            <p className="font-display text-base font-bold text-[#0A0A0A]">-38%</p>
            <p className="text-[9px] font-bold uppercase text-neutral-500">Avg. CPL Drop</p>
          </div>
          <div className="rounded-xl bg-[#EC5200] text-white p-3 text-center">
            <p className="font-display text-base font-bold">24/7</p>
            <p className="text-[9px] font-bold uppercase text-white/90">Live Bidding</p>
          </div>
        </div>
      </div>

      {/* Laptop Base Hinge */}
      <div className="mx-auto w-11/12 h-3 rounded-b-xl bg-white/90 shadow-md flex items-center justify-center">
        <div className="w-16 h-1 rounded-full bg-neutral-400" />
      </div>
    </div>
  </div>
);

// ============================================================================
// MAIN APPLICATION — MSQUAREMEDIA PERFORMANCE MARKETING PAGE
// ============================================================================

export default function PerformanceMarketingPage() {
  // Active Channel Selected Inside "Performance Channels We Master" (9 Exact Tiles from Screenshot 1)
  const [activeChannelId, setActiveChannelId] = useState('ppc-google-ads');

  // Performance Audit & Growth Brief Form State
  const [selectedChannels, setSelectedChannels] = useState([
    'PPC (Google Ads)',
    'Paid Social (Meta, LinkedIn)',
    'CRO (Conversion Rate Optimisation)'
  ]);
  const [auditForm, setAuditForm] = useState({
    fullName: '',
    brandName: '',
    email: '',
    phone: '',
    websiteUrl: '',
    primaryGoal: 'Scale D2C E-Commerce Sales & ROAS',
    currentStatus: 'Already running ads — want better ROAS / lower CPL',
    notes: ''
  });
  const [auditSubmitted, setAuditSubmitted] = useState(false);

  // FAQ State
  const [openFaqIdx, setOpenFaqIdx] = useState(0);

  // Smooth scroll utility
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Toggle channel in Audit Form
  const toggleChannelSelection = (title) => {
    setSelectedChannels((prev) =>
      prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title]
    );
  };

  // Jump to Audit Form prefilled with a specific channel
  const jumpToAuditWithChannel = (channelTitle) => {
    if (channelTitle && !selectedChannels.includes(channelTitle)) {
      setSelectedChannels((prev) => [...prev, channelTitle]);
    }
    setAuditSubmitted(false);
    scrollToSection('performance-audit-form');
  };

  // Handle Audit Form submission
  const handleAuditSubmit = (e) => {
    e.preventDefault();
    setAuditSubmitted(true);
  };

  const activeChannelObj =
    PERFORMANCE_CHANNELS.find((c) => c.id === activeChannelId) || PERFORMANCE_CHANNELS[0];

  // Icon helper
  const renderIcon = (key, cls = 'w-5 h-5') => {
    switch (key) {
      case 'trending':
        return <TrendingUp className={cls} />;
      case 'shield':
        return <ShieldCheck className={cls} />;
      case 'target':
        return <Target className={cls} />;
      case 'search':
        return <Search className={cls} />;
      case 'sliders':
        return <Sliders className={cls} />;
      case 'database':
        return <Database className={cls} />;
      case 'crosshair':
        return <Crosshair className={cls} />;
      case 'shopping':
        return <ShoppingBag className={cls} />;
      case 'click':
        return <MousePointerClick className={cls} />;
      case 'megaphone':
        return <Megaphone className={cls} />;
      case 'branch':
        return <GitBranch className={cls} />;
      case 'repeat':
        return <Repeat className={cls} />;
      case 'sparkles':
        return <Sparkles className={cls} />;
      case 'users':
        return <Users className={cls} />;
      default:
        return <BarChart3 className={cls} />;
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
        /* Signature Layered Offset CTA Button Matching Reference Screenshots in M² Brand Palette */
        .m2-layered-btn {
          box-shadow: 5px 5px 0px #0A0A0A, 9px 9px 0px rgba(236, 82, 0, 0.35);
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .m2-layered-btn:hover {
          transform: translate(-2px, -2px);
          box-shadow: 7px 7px 0px #0A0A0A, 11px 11px 0px rgba(236, 82, 0, 0.5);
        }
      `}</style>

      {/* =====================================================================
          SECTION 1: UPPER EXECUTIVE HERO (EXACT MSQUAREMEDIA UPPER THEME)
          Obsidian #0A0A0A + Brand Orange #EC5200 Glow + Pure White Right Card
      ===================================================================== */}
      <section className="relative overflow-hidden bg-[#0A0A0A] border-b border-neutral-800">
        <div className="pointer-events-none absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#EC5200] via-orange-400 to-[#EC5200]" />
        <div className="pointer-events-none absolute -top-24 right-0 w-[560px] h-[560px] rounded-full bg-[#EC5200]/25 blur-[130px]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Executive Copy */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#EC5200]/45 bg-[#EC5200]/15 text-[#EC5200] text-[11px] font-bold uppercase tracking-[0.18em]">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>Msquaremedia Growth Engine &bull; Performance Marketing</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.06]">
                Algorithmic Media Buying. <span className="text-[#EC5200]">Ruthless ROI.</span>
              </h1>

              <p className="text-base sm:text-lg text-neutral-300 max-w-2xl leading-relaxed">
                We abandon guesswork and vanity impressions. Msquaremedia combines{' '}
                <strong className="text-white">Google PPC &amp; Shopping</strong>,{' '}
                <strong className="text-white">Paid Social (Meta &amp; LinkedIn)</strong>,{' '}
                <strong className="text-white">CRO Landing Pages</strong>, and{' '}
                <strong className="text-white">Server-Side CAPI</strong> to engineer scalable, profitable revenue engines.
              </p>

              <div className="flex flex-wrap gap-3.5 pt-2">
                <button
                  onClick={() => scrollToSection('performance-channels')}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#EC5200] hover:bg-[#FF620F] text-white text-xs sm:text-sm font-bold tracking-wide transition-all shadow-lg shadow-[#EC5200]/30"
                >
                  <span>Explore 9 Mastered Channels</span>
                  <ArrowDownRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => scrollToSection('performance-audit-form')}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white hover:bg-neutral-100 text-[#0A0A0A] text-xs sm:text-sm font-bold tracking-wide transition-all"
                >
                  <span>Request Free Ad Account Audit</span>
                  <ArrowRight className="w-4 h-4 text-[#EC5200]" />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-5 border-t border-white/10 text-xs font-semibold text-neutral-300">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#EC5200]" />
                  Fiduciary Focus on Margin
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Zap className="w-4 h-4 text-[#EC5200]" />
                  Weekly Creative A/B Sprints
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Database className="w-4 h-4 text-[#EC5200]" />
                  100% Client-Owned Ad Data
                </span>
              </div>
            </div>

            {/* Right Crisp Pure White Performance Overview Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-white text-[#0A0A0A] border border-neutral-200 p-6 sm:p-8 shadow-2xl space-y-5">
                <div className="flex items-center justify-between pb-4 border-b border-neutral-200">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[#EC5200] font-bold">
                      M² Performance Desk
                    </p>
                    <h2 className="font-display text-xl font-bold text-[#0A0A0A] mt-0.5">
                      Built for High-Velocity Scale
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

                {/* Quick Jump Cards */}
                <div className="space-y-2.5">
                  <button
                    onClick={() => scrollToSection('thousands-to-millions')}
                    className="w-full flex items-center justify-between p-3.5 rounded-2xl bg-neutral-50 hover:bg-orange-50 border border-neutral-200 hover:border-[#EC5200]/60 transition-all text-left"
                  >
                    <div>
                      <span className="text-[10px] uppercase tracking-widest text-[#EC5200] font-bold block">
                        01 // Core Growth Strategy
                      </span>
                      <span className="text-xs sm:text-sm font-bold text-[#0A0A0A]">
                        Strategies That Propel You From Thousands to Millions
                      </span>
                    </div>
                    <ArrowDownRight className="w-4 h-4 text-[#EC5200] shrink-0" />
                  </button>

                  <button
                    onClick={() => scrollToSection('performance-channels')}
                    className="w-full flex items-center justify-between p-3.5 rounded-2xl bg-neutral-50 hover:bg-orange-50 border border-neutral-200 hover:border-[#EC5200]/60 transition-all text-left"
                  >
                    <div>
                      <span className="text-[10px] uppercase tracking-widest text-[#EC5200] font-bold block">
                        02 // 9 Paid &amp; CRO Channels
                      </span>
                      <span className="text-xs sm:text-sm font-bold text-[#0A0A0A]">
                        PPC, CRO, CRM, Shopping, Paid Social &amp; Retargeting
                      </span>
                    </div>
                    <ArrowDownRight className="w-4 h-4 text-[#EC5200] shrink-0" />
                  </button>

                  <button
                    onClick={() => scrollToSection('growth-framework')}
                    className="w-full flex items-center justify-between p-3.5 rounded-2xl bg-orange-50 hover:bg-orange-100/80 border border-[#EC5200]/40 transition-all text-left"
                  >
                    <div>
                      <span className="text-[10px] uppercase tracking-widest text-[#EC5200] font-bold block">
                        03 // 3-Step Methodology
                      </span>
                      <span className="text-xs sm:text-sm font-bold text-[#0A0A0A]">
                        Our Data-Driven Growth Framework
                      </span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#EC5200] shrink-0" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SIGNATURE BRAND ORANGE MARQUEE TICKER (ALL 9 MASTERED CHANNELS)
      ===================================================================== */}
      <div className="bg-[#EC5200] text-white py-3.5 overflow-hidden border-y border-orange-500/40">
        <div className="m2-marquee flex items-center gap-8 text-xs font-bold uppercase tracking-[0.2em]">
          <span>PPC (Google Ads)</span>
          <span>&bull;</span>
          <span>CRO (Conversion Rate Optimisation)</span>
          <span>&bull;</span>
          <span>CRM Integration</span>
          <span>&bull;</span>
          <span>Keyword Research</span>
          <span>&bull;</span>
          <span>Shopping Ads</span>
          <span>&bull;</span>
          <span>Landing Page Optimisation</span>
          <span>&bull;</span>
          <span>Paid Social (Meta, LinkedIn)</span>
          <span>&bull;</span>
          <span>Ads A/B Testing</span>
          <span>&bull;</span>
          <span>Advanced Retargeting</span>
          <span>&bull;</span>
          <span>PPC (Google Ads)</span>
          <span>&bull;</span>
          <span>CRO (Conversion Rate Optimisation)</span>
          <span>&bull;</span>
          <span>CRM Integration</span>
          <span>&bull;</span>
          <span>Shopping Ads</span>
          <span>&bull;</span>
          <span>Paid Social (Meta, LinkedIn)</span>
          <span>&bull;</span>
        </div>
      </div>

      {/* =====================================================================
          SECTION 2: PERFORMANCE BENCHMARKS STRIP (PURE WHITE)
      ===================================================================== */}
      <section className="py-16 sm:py-20 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PERFORMANCE_BENCHMARKS.map((item) => (
              <div
                key={item.label}
                className="rounded-3xl bg-white border border-neutral-200 border-t-4 border-t-[#EC5200] p-7 shadow-md hover:shadow-lg transition-all space-y-4"
              >
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-2xl bg-orange-50 border border-[#EC5200]/25 flex items-center justify-center text-[#EC5200]">
                    {renderIcon(item.iconKey, 'w-5 h-5')}
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400">
                    M² ROI Standard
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
          SECTION 3: "STRATEGIES THAT PROPEL YOU FROM THOUSANDS TO MILLIONS"
          Directly built from Screenshot 2 (image_4e9325.png) in M² Upper Theme
          Left Narrative + 3 Core Pillars + "LET'S TALK" | Right Strategy Synergy Visual
      ===================================================================== */}
      <section
        id="thousands-to-millions"
        className="py-20 sm:py-28 bg-neutral-50 border-b border-neutral-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left Exact Copy from Screenshot 2 */}
            <div className="lg:col-span-7 space-y-6">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.22em] text-[#EC5200]">
                High-Velocity Scaling Strategy
              </span>

              <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#0A0A0A] leading-[1.08]">
                Strategies That Propel You From Thousands to Millions
              </h2>

              <div className="h-0.5 w-full bg-gradient-to-r from-[#EC5200] via-neutral-300 to-transparent" />

              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                We bring forth ideas and creative assets that leave a lasting, positive impression. Our core strategy involves:
              </p>

              {/* 3 Exact Pillars Styled in Crisp Pure White Rectangles */}
              <div className="space-y-3.5">
                {THOUSANDS_TO_MILLIONS_PILLARS.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="rounded-2xl bg-white border border-neutral-200 border-l-4 border-l-[#EC5200] p-5 shadow-sm hover:shadow-md transition-all flex items-start gap-4"
                  >
                    <div className="w-10 h-10 rounded-xl bg-orange-50 text-[#EC5200] flex items-center justify-center shrink-0 mt-0.5">
                      {renderIcon(pillar.iconKey, 'w-5 h-5')}
                    </div>
                    <div>
                      <h3 className="font-display text-base sm:text-lg font-bold text-[#0A0A0A]">
                        {pillar.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-neutral-600 mt-1 leading-relaxed">
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Exact CTA Button Label from Screenshot 2 */}
              <div className="pt-3">
                <button
                  type="button"
                  onClick={() => scrollToSection('performance-audit-form')}
                  className="m2-layered-btn inline-flex items-center gap-2.5 px-9 py-4 rounded-xl bg-[#EC5200] hover:bg-[#FF620F] text-white font-display text-xs sm:text-sm font-bold uppercase tracking-[0.16em]"
                >
                  <span>LET&rsquo;S TALK</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right Architectural Visual Representation */}
            <div className="lg:col-span-5">
              <StrategySynergyVisual />
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 4: "PERFORMANCE CHANNELS WE MASTER" (FROM SCREENSHOT 1: image_4e9301.png)
          Obsidian #0A0A0A + Exact 9-Channel Grid (4 + 4 + 1) + Interactive White Deep-Dive Panel
      ===================================================================== */}
      <section
        id="performance-channels"
        className="py-20 sm:py-28 bg-[#0A0A0A] text-white border-b border-neutral-800 relative overflow-hidden"
      >
        <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[620px] h-[340px] rounded-full bg-[#EC5200]/20 blur-[140px]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Exact Centered Heading from Screenshot 1 */}
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#EC5200]">
              Omnichannel Paid Acquisition &amp; CRO
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-white leading-tight">
              Performance Channels We Master
            </h2>
            <p className="text-sm sm:text-base text-[#A3A3A3]">
              Click any of our nine specialized performance disciplines below to inspect exact execution tactics, primary KPIs, and deliverables.
            </p>
          </div>

          {/* Exact 4-Column Structural Grid for all 9 Channels (Row 1: 4, Row 2: 4, Row 3: 1 — matching image_4e9301.png) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            {PERFORMANCE_CHANNELS.map((ch) => {
              const isSelected = activeChannelId === ch.id;
              return (
                <button
                  type="button"
                  key={ch.id}
                  onClick={() => setActiveChannelId(ch.id)}
                  className={`group text-left rounded-2xl px-5 py-5 transition-all duration-300 border-2 flex items-center justify-between gap-3 ${
                    isSelected
                      ? 'bg-[#EC5200] text-white border-[#EC5200] shadow-xl shadow-[#EC5200]/30 -translate-y-0.5'
                      : 'bg-white text-[#0A0A0A] border-neutral-200 hover:border-[#EC5200] hover:bg-orange-50'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                        isSelected
                          ? 'bg-white/20 text-white'
                          : 'bg-orange-50 text-[#EC5200] group-hover:bg-[#EC5200] group-hover:text-white'
                      }`}
                    >
                      {renderIcon(ch.iconKey, 'w-5 h-5')}
                    </div>
                    <div className="min-w-0">
                      <span
                        className={`block text-[10px] font-bold uppercase tracking-widest ${
                          isSelected ? 'text-white/80' : 'text-[#EC5200]'
                        }`}
                      >
                        {ch.num}
                      </span>
                      <span className="font-display text-sm sm:text-base font-bold leading-snug block">
                        {ch.title}
                      </span>
                    </div>
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 shrink-0 transition-transform ${
                      isSelected
                        ? 'text-white translate-x-0.5'
                        : 'text-neutral-400 group-hover:text-[#EC5200] group-hover:translate-x-0.5'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Crisp Pure White Interactive Channel Deep-Dive Card */}
          <div className="rounded-3xl bg-white text-[#0A0A0A] border-2 border-[#EC5200]/50 p-7 sm:p-10 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-[#EC5200] text-white text-[10px] font-bold uppercase tracking-wider">
                  Channel {activeChannelObj.num} &bull; {activeChannelObj.badge}
                </span>
                <span className="px-3 py-1 rounded-full bg-neutral-100 text-neutral-700 text-[10px] font-bold uppercase tracking-wider">
                  North-Star KPI: {activeChannelObj.primaryKpi}
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0A0A0A]">
                {activeChannelObj.title}
              </h3>

              <p className="font-editorial italic text-lg text-[#EC5200]">
                {activeChannelObj.tagline}
              </p>

              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                {activeChannelObj.description}
              </p>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => jumpToAuditWithChannel(activeChannelObj.title)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0A0A0A] hover:bg-[#EC5200] text-white text-xs sm:text-sm font-bold transition-colors"
                >
                  <span>Include {activeChannelObj.title} in My Growth Audit</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-neutral-50 border border-neutral-200 border-l-4 border-l-[#EC5200] p-6 space-y-3">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#EC5200]">
                  M² Execution Deliverables
                </p>
                <ul className="space-y-2.5">
                  {activeChannelObj.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs sm:text-sm font-semibold text-[#0A0A0A]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#EC5200] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 5: "OUR DATA-DRIVEN GROWTH FRAMEWORK" (FROM SCREENSHOT 4: image_4e937e.png)
          Pure White Canvas + Left Data Dashboard Visual + Right Exact 3-Step Copy & "LET'S CHAT"
      ===================================================================== */}
      <section
        id="growth-framework"
        className="py-20 sm:py-28 bg-white border-b border-neutral-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left Custom Data Dashboard Visual (Echoing Screenshot 4 Left Visual) */}
            <div className="lg:col-span-5">
              <DataGrowthDashboardVisual />
            </div>

            {/* Right Exact Narrative & 3-Step Methodology from Screenshot 4 */}
            <div className="lg:col-span-7 space-y-6">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.22em] text-[#EC5200]">
                Relentless Execution Process
              </span>

              <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#0A0A0A] leading-[1.08]">
                Our Data-Driven Growth Framework
              </h2>

              <div className="h-0.5 w-full bg-gradient-to-r from-[#EC5200] via-neutral-200 to-transparent" />

              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                Growth isn&rsquo;t luck; it&rsquo;s a relentless, clear process built for scale. As a results-first performance marketing company, we guide your brand through a three-step methodology ensuring continuous, profitable improvement:
              </p>

              {/* 3 Exact Steps from Screenshot 4 */}
              <div className="space-y-4">
                {GROWTH_FRAMEWORK_STEPS.map((step) => (
                  <div
                    key={step.title}
                    className="rounded-2xl bg-neutral-50 border border-neutral-200 hover:border-[#EC5200]/60 p-5 transition-all flex items-start gap-4"
                  >
                    <span className="font-display text-sm font-bold text-white bg-[#EC5200] px-3 py-1.5 rounded-xl shrink-0">
                      {step.num}
                    </span>
                    <div>
                      <h3 className="font-display text-base sm:text-lg font-bold text-[#0A0A0A]">
                        {step.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-neutral-600 mt-1 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Exact CTA Button Label from Screenshot 4 */}
              <div className="pt-3">
                <button
                  type="button"
                  onClick={() => scrollToSection('performance-audit-form')}
                  className="m2-layered-btn inline-flex items-center gap-2.5 px-9 py-4 rounded-xl bg-[#EC5200] hover:bg-[#FF620F] text-white font-display text-xs sm:text-sm font-bold uppercase tracking-[0.16em]"
                >
                  <span>LET&rsquo;S CHAT</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 6: FULL-FUNNEL ACQUISITION ARCHITECTURE (OBSIDIAN + PURE WHITE CARDS)
          Mandatory Performance Marketing Depth: TOF -> MOF -> BOF
      ===================================================================== */}
      <section className="py-20 bg-[#0A0A0A] text-white border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.22em] text-[#EC5200]">
                <Filter className="w-4 h-4" />
                <span>Full-Funnel Revenue Engineering</span>
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2">
                How We Turn Cold Clicks Into Loyal Repeat Customers
              </h2>
            </div>
            <p className="text-sm text-[#A3A3A3] max-w-md leading-relaxed">
              Every rupee of media spend is mapped to a deliberate funnel stage—ensuring clean attribution from initial discovery to final repeat purchase.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FUNNEL_STAGES.map((f, idx) => (
              <div
                key={f.stage}
                className="rounded-3xl bg-white text-[#0A0A0A] border border-neutral-200 border-t-4 border-t-[#EC5200] p-7 shadow-xl flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#EC5200]">
                      {f.stage}
                    </span>
                    <span className="font-display text-xs font-bold text-neutral-400">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#0A0A0A]">{f.title}</h3>
                  <p className="text-xs font-bold text-neutral-500 bg-neutral-100 px-3 py-1.5 rounded-lg inline-block">
                    {f.channels}
                  </p>
                  <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">{f.focus}</p>
                </div>

                <div className="pt-4 border-t border-neutral-200 flex items-center justify-between text-xs">
                  <span className="text-neutral-400 font-bold uppercase text-[10px]">
                    Primary Metric
                  </span>
                  <span className="font-bold text-[#EC5200] text-right">{f.kpi}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 7: "STOP WASTING TIME (AND YOUR BUDGET)!" BANNER
          Directly built from Screenshot 3 (image_4e935b.png) in M² Signature Brand Orange
      ===================================================================== */}
      <section className="py-16 sm:py-20 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl bg-gradient-to-br from-[#EC5200] via-[#DF4B00] to-[#B83B00] p-10 sm:p-16 text-center space-y-5 shadow-2xl overflow-hidden">
            <div className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-white/10 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-black/20 blur-3xl" />

            <div className="relative z-10 space-y-5 max-w-3xl mx-auto">
              <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight">
                Stop Wasting Time (and Your Budget)!
              </h2>
              <p className="text-base sm:text-xl text-white/95 font-medium leading-relaxed">
                You want high-velocity growth, and we&rsquo;re built to deliver it.
              </p>
              <div className="pt-3">
                <button
                  type="button"
                  onClick={() => scrollToSection('performance-audit-form')}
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
          SECTION 8: INTERACTIVE PERFORMANCE AUDIT & REQUIREMENT FORM (LIGHT + WHITE)
      ===================================================================== */}
      <section
        id="performance-audit-form"
        className="py-20 sm:py-28 bg-neutral-50 border-b border-neutral-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Pure White Audit Desk Summary Card */}
            <div className="lg:col-span-4 rounded-3xl bg-white border border-neutral-200 border-t-4 border-t-[#EC5200] p-7 shadow-lg space-y-6 lg:sticky lg:top-8">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#EC5200]">
                  M² Performance Audit Desk
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0A0A0A] mt-1 leading-tight">
                  Request Your Free Ad Account &amp; Funnel Audit
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 mt-2 leading-relaxed">
                  Select the channels you want to scale. Our media buyers will identify wasted spend, tracking leaks, and immediate ROAS wins.
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-neutral-200">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                    Selected Performance Channels ({selectedChannels.length})
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {selectedChannels.length > 0 ? (
                      selectedChannels.map((c) => (
                        <span
                          key={c}
                          className="px-2.5 py-1 rounded-full bg-[#EC5200] text-white text-[10px] font-bold"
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
                    <span>Zero Vanity Fluff — Strictly Margin &amp; ROAS</span>
                  </div>
                  <div className="flex items-center gap-2 font-bold text-[#0A0A0A]">
                    <Clock className="w-4 h-4 text-[#EC5200] shrink-0" />
                    <span>Actionable Audit Walkthrough Within 24–48 Hrs</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Pure White Interactive Requirement Form */}
            <div className="lg:col-span-8 rounded-3xl bg-white border border-neutral-200 shadow-xl p-6 sm:p-10">
              {auditSubmitted ? (
                <div className="rounded-2xl bg-neutral-50 border border-neutral-200 border-l-4 border-l-[#EC5200] p-7 space-y-4">
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#EC5200]">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Performance Audit Request Received</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#0A0A0A]">
                    Our Performance Strategists Are Reviewing Your Funnel!
                  </h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">
                    Thank you, <strong>{auditForm.fullName || 'Partner'}</strong>. We have logged your growth brief for{' '}
                    <strong>{auditForm.brandName || 'your brand'}</strong> focusing on{' '}
                    <strong>{selectedChannels.join(', ')}</strong>. Expect a tailored scaling blueprint via WhatsApp or Email shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setAuditSubmitted(false);
                      setAuditForm({
                        fullName: '',
                        brandName: '',
                        email: '',
                        phone: '',
                        websiteUrl: '',
                        primaryGoal: 'Scale D2C E-Commerce Sales & ROAS',
                        currentStatus: 'Already running ads — want better ROAS / lower CPL',
                        notes: ''
                      });
                    }}
                    className="px-6 py-2.5 rounded-full bg-[#EC5200] hover:bg-[#FF620F] text-white text-xs font-bold"
                  >
                    Submit Another Performance Brief
                  </button>
                </div>
              ) : (
                <form onSubmit={handleAuditSubmit} className="space-y-7">
                  {/* Step 1: Select From the 9 Mastered Performance Channels */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-[0.16em] text-[#0A0A0A] mb-3">
                      1. Select Performance Channels You Need
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                      {PERFORMANCE_CHANNELS.map((ch) => {
                        const checked = selectedChannels.includes(ch.title);
                        return (
                          <button
                            type="button"
                            key={ch.id}
                            onClick={() => toggleChannelSelection(ch.title)}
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
                            <span className="text-xs font-bold leading-snug">{ch.title}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Step 2: Brand, Funnel & Contact Details */}
                  <div className="pt-4 border-t border-neutral-200 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={auditForm.fullName}
                          onChange={(e) =>
                            setAuditForm({ ...auditForm, fullName: e.target.value })
                          }
                          placeholder="Your full name"
                          className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm focus:outline-none focus:border-[#EC5200]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                          Brand / Company Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={auditForm.brandName}
                          onChange={(e) =>
                            setAuditForm({ ...auditForm, brandName: e.target.value })
                          }
                          placeholder="Your brand name"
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
                          value={auditForm.email}
                          onChange={(e) => setAuditForm({ ...auditForm, email: e.target.value })}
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
                          value={auditForm.phone}
                          onChange={(e) => setAuditForm({ ...auditForm, phone: e.target.value })}
                          placeholder="+91 00000 00000"
                          className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm focus:outline-none focus:border-[#EC5200]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                          Website / Store URL
                        </label>
                        <input
                          type="text"
                          value={auditForm.websiteUrl}
                          onChange={(e) =>
                            setAuditForm({ ...auditForm, websiteUrl: e.target.value })
                          }
                          placeholder="www.yourbrand.com"
                          className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm focus:outline-none focus:border-[#EC5200]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                          Primary Growth Objective
                        </label>
                        <select
                          value={auditForm.primaryGoal}
                          onChange={(e) =>
                            setAuditForm({ ...auditForm, primaryGoal: e.target.value })
                          }
                          className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm focus:outline-none focus:border-[#EC5200]"
                        >
                          <option value="Scale D2C E-Commerce Sales & ROAS">
                            Scale D2C E-Commerce Sales &amp; ROAS
                          </option>
                          <option value="Generate High-Intent Qualified Leads (CPL)">
                            Generate High-Intent Qualified Leads (CPL)
                          </option>
                          <option value="Fix Tracking, CRO & Landing Page Conversions">
                            Fix Tracking, CRO &amp; Landing Page Conversions
                          </option>
                          <option value="Launch New Brand / Product Across Paid Media">
                            Launch New Brand / Product Across Paid Media
                          </option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                          Current Paid Ads Stage
                        </label>
                        <select
                          value={auditForm.currentStatus}
                          onChange={(e) =>
                            setAuditForm({ ...auditForm, currentStatus: e.target.value })
                          }
                          className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm focus:outline-none focus:border-[#EC5200]"
                        >
                          <option value="Already running ads — want better ROAS / lower CPL">
                            Already running ads — want better ROAS / lower CPL
                          </option>
                          <option value="Ready to launch paid ads for the first time">
                            Ready to launch paid ads for the first time
                          </option>
                          <option value="Looking to replace current agency / freelancer">
                            Looking to replace current agency / freelancer
                          </option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                        Key Bottlenecks &amp; Growth Targets
                      </label>
                      <textarea
                        rows={3}
                        value={auditForm.notes}
                        onChange={(e) => setAuditForm({ ...auditForm, notes: e.target.value })}
                        placeholder="Share your industry, biggest paid-media bottleneck (rising CPM, low lead quality, high RTO), or target market..."
                        className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm focus:outline-none focus:border-[#EC5200]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 py-4 rounded-full bg-[#EC5200] hover:bg-[#FF620F] text-white text-sm font-bold tracking-wide transition-all shadow-lg shadow-[#EC5200]/25"
                    >
                      <Send className="w-4 h-4" />
                      <span>Request Free Performance Growth Audit</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 9: FAQ ACCORDION (PURE WHITE)
      ===================================================================== */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#EC5200]">
              Fiduciary Transparency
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