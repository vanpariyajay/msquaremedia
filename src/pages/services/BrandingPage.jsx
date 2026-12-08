import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowDownRight,
  CheckCircle2,
  Maximize2,
  X,
  PenTool,
  Palette,
  Compass,
  RefreshCw,
  Package,
  Feather,
  Sparkles,
  Layers,
  Eye,
  Send
} from 'lucide-react';

// ============================================================================
// DATA MODEL — MSQUAREMEDIA BRANDING PAGE (STRICTLY 6 CORE SERVICES, NO PRICING)
// ============================================================================

const BRANDING_SERVICES = [
  {
    id: 'logo-designing',
    num: '01',
    title: 'Logo Designing',
    eyebrow: 'Signature Brand Marks',
    tagline: 'Geometric, Timeless Marks Engineered for Instant Market Recall.',
    description:
      'Your logo is the visual anchor of every commercial touchpoint. We craft distinctive, scalable brand marks—from geometric emblems and custom monograms to refined wordmarks—tested across mobile favicons, luxury packaging, and large-format billboards.',
    iconKey: 'logo',
    themeVariant: 'light', // White section canvas
    imageSide: 'left',
    featuredClient: 'Aurelia & Zaveri Mark Systems',
    featuredStat: 'Scalable from 16px App Icon to 40ft Billboard',
    deliverables: [
      'Custom Geometric Emblem & Monogram Design',
      'Bespoke Wordmark & Custom Kerning Craft',
      'Primary, Secondary & Icon-Only Lockups',
      'Light, Dark & Monochrome Contrast Variants',
      'Master Vector Files (SVG, AI, EPS, PDF, PNG)'
    ],
    // Multi-shot visual showcase gallery for this service
    gallery: [
      {
        id: 'logo-1',
        type: 'logo-specimen', // Interactive vector logo studio board + photography feel
        label: 'Brand Mark Construction',
        caption: 'Precision Grid & Geometric Monogram Exploration',
        sector: 'Luxury & D2C Marks',
        image:
          'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=1200&q=85',
        fallback:
          'https://placehold.co/1200x800/0A0A0A/EC5200?text=Logo+Designing+Showcase'
      },
      {
        id: 'logo-2',
        type: 'photo',
        label: 'Studio Vector Craft',
        caption: 'Digital Vector Refinement & Proportional Geometry',
        sector: 'Identity Studio',
        image:
          'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=1200&q=85',
        fallback:
          'https://placehold.co/1200x800/141414/FFFFFF?text=Vector+Logo+Craft'
      },
      {
        id: 'logo-3',
        type: 'photo',
        label: 'Print & Foil Application',
        caption: 'Tactile Stationery & Real-World Mark Testing',
        sector: 'Collateral Preview',
        image:
          'https://images.unsplash.com/photo-1634942537034-2531766767d1?auto=format&fit=crop&w=1200&q=85',
        fallback:
          'https://placehold.co/1200x800/141414/EC5200?text=Logo+Print+Application'
      }
    ]
  },
  {
    id: 'visual-identity',
    num: '02',
    title: 'Visual Identity Development',
    eyebrow: 'Complete Design Systems',
    tagline: 'Cohesive Visual Language That Unifies Every Brand Touchpoint.',
    description:
      'A logo alone does not build a category leader. We architect comprehensive visual identity ecosystems—uniting strategic color psychology, bespoke typography hierarchies, pattern libraries, and executive brand books so your brand looks unmistakable everywhere.',
    iconKey: 'identity',
    themeVariant: 'dark', // Obsidian section with crisp white gallery frame
    imageSide: 'right',
    featuredClient: 'Full Brand Guidelines & System Books',
    featuredStat: '100% Omnichannel Visual Consistency',
    deliverables: [
      'Comprehensive Brand Guidelines & Design Book',
      'Strategic Color Architecture (Print & Digital Hex/CMYK)',
      'Primary & Editorial Typography Systems',
      'Custom Iconography, Patterns & Grid Frameworks',
      'Stationery, Social Media Kits & Pitch Templates'
    ],
    gallery: [
      {
        id: 'id-1',
        type: 'photo',
        label: 'Identity System & Swatches',
        caption: 'Curated Brand Color Palettes, Typography & Tactile Specs',
        sector: 'Brand System Architecture',
        image:
          'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1200&q=85',
        fallback:
          'https://placehold.co/1200x800/141414/EC5200?text=Visual+Identity+Development'
      },
      {
        id: 'id-2',
        type: 'photo',
        label: 'Editorial Brand Book',
        caption: 'Cohesive Print & Digital Usage Manuals for Internal Teams',
        sector: 'Brand Guidelines',
        image:
          'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=1200&q=85',
        fallback:
          'https://placehold.co/1200x800/141414/FFFFFF?text=Brand+Guidelines+Book'
      },
      {
        id: 'id-3',
        type: 'photo',
        label: 'Digital Interface Kit',
        caption: 'Consistent UI Styling Across Web, Mobile & Social Feeds',
        sector: 'Digital Branding',
        image:
          'https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1200&q=85',
        fallback:
          'https://placehold.co/1200x800/141414/EC5200?text=Digital+Brand+System'
      }
    ]
  },
  {
    id: 'brand-strategy',
    num: '03',
    title: 'Brand Strategy',
    eyebrow: 'Positioning & Market DNA',
    tagline: 'Commercial Clarity Before a Single Pixel Is Designed.',
    description:
      'Stunning aesthetics fail without sharp positioning. We dissect your competitive landscape, uncover buyer psychology, and engineer a differentiated market posture that gives your business genuine pricing power and lowers customer acquisition friction.',
    iconKey: 'strategy',
    themeVariant: 'light',
    imageSide: 'left',
    featuredClient: 'Category Positioning Blueprints',
    featuredStat: 'Data-Backed Competitive Differentiation',
    deliverables: [
      'Competitive Landscape & White-Space Audit',
      'Core Brand Purpose, Vision & Positioning Pillar',
      'Target Buyer Personas & Psychology Mapping',
      'Brand Architecture for Multi-SKU Portfolios',
      'Messaging Hierarchy & Value Proposition Matrix'
    ],
    gallery: [
      {
        id: 'strat-1',
        type: 'photo',
        label: 'Positioning Workshop',
        caption: 'Strategic Market Mapping & Audience Architecture Sessions',
        sector: 'Executive Strategy',
        image:
          'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=85',
        fallback:
          'https://placehold.co/1200x800/141414/EC5200?text=Brand+Strategy+Blueprint'
      },
      {
        id: 'strat-2',
        type: 'photo',
        label: 'Competitive Research',
        caption: 'Category Gap Audits & Pricing-Power Analysis',
        sector: 'Market Intelligence',
        image:
          'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1200&q=85',
        fallback:
          'https://placehold.co/1200x800/141414/FFFFFF?text=Market+Research'
      },
      {
        id: 'strat-3',
        type: 'photo',
        label: 'Architecture Blueprint',
        caption: 'Long-Term Brand Portfolio & Expansion Frameworks',
        sector: 'Growth Roadmap',
        image:
          'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1200&q=85',
        fallback:
          'https://placehold.co/1200x800/141414/EC5200?text=Brand+Architecture'
      }
    ]
  },
  {
    id: 'rebranding-campaign',
    num: '04',
    title: 'Rebranding Campaign',
    eyebrow: 'Evolution & Market Relaunch',
    tagline: 'Transforming Legacy Businesses Into Modern Category Icons.',
    description:
      'When your business outgrows its early identity, stagnation quietly erodes market share. We orchestrate end-to-end brand transformations—preserving hard-earned equity while unveiling a bold, contemporary identity and synchronized relaunch campaign.',
    iconKey: 'rebrand',
    themeVariant: 'dark',
    imageSide: 'right',
    featuredClient: 'Heritage-to-Modern Transformations',
    featuredStat: 'Zero Equity Loss • Maximum Relaunch Buzz',
    deliverables: [
      'Brand Equity Audit & Perception Diagnostics',
      'Visual & Verbal Identity Modernization',
      'Teaser-to-Reveal Launch Campaign Direction',
      'Omnichannel Asset Migration (Web, Social, Retail)',
      'Internal Team & Stakeholder Rollout Playbook'
    ],
    gallery: [
      {
        id: 'rebrand-1',
        type: 'photo',
        label: 'Identity Evolution Lab',
        caption: 'Translating Heritage Trust Into Contemporary Editorial Aesthetics',
        sector: 'Full Brand Overhaul',
        image:
          'https://images.unsplash.com/photo-1523726491678-bf852e717f6a?auto=format&fit=crop&w=1200&q=85',
        fallback:
          'https://placehold.co/1200x800/141414/EC5200?text=Rebranding+Campaign'
      },
      {
        id: 'rebrand-2',
        type: 'photo',
        label: 'Campaign Reveal Rollout',
        caption: 'Synchronized Digital, Print & Showroom Launch Visuals',
        sector: 'Relaunch Direction',
        image:
          'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1200&q=85',
        fallback:
          'https://placehold.co/1200x800/141414/FFFFFF?text=Campaign+Rollout'
      },
      {
        id: 'rebrand-3',
        type: 'photo',
        label: 'Brand Touchpoint Refresh',
        caption: 'Re-Engineered Digital & Physical Brand Collateral',
        sector: 'Collateral Migration',
        image:
          'images/ReBranding.jpg',
        fallback:
          'https://placehold.co/1200x800/141414/EC5200?text=Touchpoint+Refresh'
      }
    ]
  },
  {
    id: 'packaging-design',
    num: '05',
    title: 'Packaging Design',
    eyebrow: 'Shelf & Unboxing Impact',
    tagline: 'Tactile Packaging That Wins Retail Shelves and Social Unboxings.',
    description:
      'In retail aisles and D2C doorstep deliveries, packaging is your silent closer. We engineer structural packaging, luxury labels, rigid boxes, and pouches with print-ready dielines and specialty finishes that elevate perceived value the moment customers hold your product.',
    iconKey: 'packaging',
    themeVariant: 'light',
    imageSide: 'left',
    featuredClient: 'D2C & FMCG Retail SKU Suites',
    featuredStat: 'Print-Ready Dielines & Tactile Finish Specs',
    deliverables: [
      'Structural Box, Bottle, Jar & Pouch Layouts',
      'Print-Ready Dielines & Pre-Press Production Files',
      'Specialty Finish Direction (Foil, Emboss, Spot UV)',
      'Multi-SKU Range Consistency & Shelf Hierarchy',
      'Photorealistic 3D Pre-Print Mockup Previews'
    ],
    gallery: [
      {
        id: 'pack-1',
        type: 'photo',
        label: 'Botanical Bottle Suite',
        caption: 'Amber Glass Label Architecture & Minimalist Luxury Finish',
        sector: 'Skincare & Wellness',
        image:
          'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=1200&q=85',
        fallback:
          'https://placehold.co/1200x800/141414/EC5200?text=Packaging+Design+Bottle'
      },
      {
        id: 'pack-2',
        type: 'photo',
        label: 'Rigid Box Unboxing',
        caption: 'Structured Minimalist Cartons Built for Premium Unboxings',
        sector: 'D2C Cosmetics',
        image:
          'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?auto=format&fit=crop&w=1200&q=85',
        fallback:
          'https://placehold.co/1200x800/141414/FFFFFF?text=Rigid+Box+Packaging'
      },
      {
        id: 'pack-3',
        type: 'photo',
        label: 'FMCG Retail Pouches',
        caption: 'High-Contrast Standing Pouch Systems Designed for Shelf Pop',
        sector: 'FMCG & Food',
        image:
          'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=1200&q=85',
        fallback:
          'https://placehold.co/1200x800/141414/EC5200?text=Retail+Pouch+Design'
      }
    ]
  },
  {
    id: 'brand-storytelling',
    num: '06',
    title: 'Brand Storytelling & Copywriting',
    eyebrow: 'Verbal Identity & Narrative',
    tagline: 'Distinctive Brand Voices That Resonate Deeply and Persuade Effortlessly.',
    description:
      'Design captures the eye; narrative wins the conviction. We shape your brand’s verbal identity—crafting founding manifestos, unmistakable taglines, editorial website copy, and packaging stories that turn casual visitors into loyal advocates.',
    iconKey: 'copywriting',
    themeVariant: 'dark',
    imageSide: 'right',
    featuredClient: 'Manifestos, Taglines & Editorial Copy',
    featuredStat: 'Unified Tone Across Web, Print & Packaging',
    deliverables: [
      'Brand Voice, Tone & Verbal Style Guide',
      'Signature Taglines & Campaign Headlines',
      'Founder Narrative & Brand Manifesto Writing',
      'Conversion-Focused Website & About Copy',
      'Packaging Story Copy & Pitch Deck Narratives'
    ],
    gallery: [
      {
        id: 'copy-1',
        type: 'photo',
        label: 'Editorial Print & Narrative',
        caption: 'Magazine-Grade Typography Spreads & Brand Manifestos',
        sector: 'Editorial Storytelling',
        image:
          'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=1200&q=85',
        fallback:
          'https://placehold.co/1200x800/141414/EC5200?text=Brand+Storytelling'
      },
      {
        id: 'copy-2',
        type: 'photo',
        label: 'Verbal Identity Craft',
        caption: 'Tagline Exploration, Tone Architecture & Messaging Pillars',
        sector: 'Copywriting Studio',
        image:
          'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=85',
        fallback:
          'https://placehold.co/1200x800/141414/FFFFFF?text=Verbal+Identity'
      },
      {
        id: 'copy-3',
        type: 'photo',
        label: 'Digital Brand Copy',
        caption: 'High-Clarity Conversion Messaging for Flagship Web Pages',
        sector: 'Website Messaging',
        image:
          'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1200&q=85',
        fallback:
          'https://placehold.co/1200x800/141414/EC5200?text=Conversion+Copywriting'
      }
    ]
  }
];

// ============================================================================
// CUSTOM VECTOR LOGO SHOWCASE SPECIMEN (FOR SECTION 01: LOGO DESIGNING)
// Displays crisp custom-crafted geometric logo marks directly inside the visual stage
// ============================================================================

const LogoDesignShowcaseCanvas = () => (
  <div className="w-full h-full bg-[#0A0A0A] relative flex flex-col justify-between p-6 sm:p-8 overflow-hidden select-none">
    {/* Subtle Architectural Blueprint Grid */}
    <div
      className="absolute inset-0 opacity-15 pointer-events-none"
      style={{
        backgroundImage:
          'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
        backgroundSize: '36px 36px'
      }}
    />
    <div className="pointer-events-none absolute -top-20 -right-20 w-72 h-72 rounded-full bg-[#EC5200]/25 blur-[90px]" />

    {/* Top Studio Label */}
    <div className="relative z-10 flex items-center justify-between">
      <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#EC5200]">
        M² Logo Craft Specimen
      </span>
      <span className="text-[10px] font-mono text-neutral-400">GRID: 1:1.618 // VECTOR MASTER</span>
    </div>

    {/* 2x2 Signature Logo Showcase Tiles */}
    <div className="relative z-10 grid grid-cols-2 gap-3.5 sm:gap-4 my-5">
      {/* Tile 1: Msquaremedia Geometric Mark */}
      <div className="rounded-2xl bg-white p-5 flex flex-col items-center justify-center gap-2.5 shadow-lg">
        <svg className="w-14 h-14" viewBox="0 0 120 120" fill="none">
          <path d="M12 22H48L60 36L72 22H100V108H76L60 92L44 108H12V22Z" fill="#0A0A0A" />
          <text
            x="92"
            y="100"
            fill="#FFFFFF"
            fontFamily="Inter, sans-serif"
            fontWeight="800"
            fontSize="13"
            letterSpacing="1.2"
            transform="rotate(-90 92 100)"
          >
            Media
          </text>
          <rect x="96" y="8" width="20" height="20" rx="2" fill="#EC5200" />
          <text
            x="106"
            y="23"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="Space Grotesk, sans-serif"
            fontWeight="700"
            fontSize="14"
          >
            2
          </text>
        </svg>
        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#0A0A0A]">
          Geometric Mark
        </span>
      </div>

      {/* Tile 2: Aurelia Luxury Monogram */}
      <div className="rounded-2xl bg-[#141414] border border-white/15 p-5 flex flex-col items-center justify-center gap-2.5">
        <svg className="w-14 h-14" viewBox="0 0 100 100" fill="none">
          <circle cx="50" cy="50" r="38" stroke="#EC5200" strokeWidth="2.5" />
          <path d="M50 20L72 74H61L50 45L39 74H28L50 20Z" fill="#FFFFFF" />
          <circle cx="50" cy="64" r="4" fill="#EC5200" />
        </svg>
        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-300">
          Luxury Emblem
        </span>
      </div>

      {/* Tile 3: Skyline Architectural Icon */}
      <div className="rounded-2xl bg-[#EC5200] p-5 flex flex-col items-center justify-center gap-2.5 shadow-lg">
        <svg className="w-14 h-14" viewBox="0 0 100 100" fill="none">
          <rect x="22" y="42" width="14" height="38" fill="#FFFFFF" />
          <rect x="43" y="20" width="14" height="60" fill="#FFFFFF" />
          <rect x="64" y="34" width="14" height="46" fill="#0A0A0A" />
        </svg>
        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white">
          Architectural
        </span>
      </div>

      {/* Tile 4: Veda Minimal Wordmark */}
      <div className="rounded-2xl bg-white p-5 flex flex-col items-center justify-center gap-2.5 shadow-lg">
        <div className="text-center">
          <span className="font-editorial text-2xl sm:text-3xl font-bold tracking-tight text-[#0A0A0A] block leading-none">
            VEDA<span className="text-[#EC5200]">.</span>
          </span>
          <span className="text-[8px] uppercase tracking-[0.35em] text-neutral-500 font-bold block mt-1">
            BOTANICALS
          </span>
        </div>
        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#0A0A0A]">
          Editorial Wordmark
        </span>
      </div>
    </div>

    {/* Bottom Spec Line */}
    <div className="relative z-10 flex items-center justify-between text-[10px] text-neutral-400 pt-2 border-t border-white/10">
      <span>100% Original Vector Geometry</span>
      <span className="text-[#EC5200] font-bold">SVG &bull; AI &bull; EPS &bull; PDF</span>
    </div>
  </div>
);

// ============================================================================
// MAIN APPLICATION — MSQUAREMEDIA BRANDING SERVICE PAGE (NO HEADER / NO FOOTER)
// ============================================================================

export default function BrandingPage() {
  // Track which thumbnail image index is active for each of the 6 services
  const [activeImageIndexMap, setActiveImageIndexMap] = useState({
    'logo-designing': 0,
    'visual-identity': 0,
    'brand-strategy': 0,
    'rebranding-campaign': 0,
    'packaging-design': 0,
    'brand-storytelling': 0
  });

  // Fullscreen Work Lightbox State
  const [lightboxData, setLightboxData] = useState(null);

  // Interactive Branding Brief Modal State (Replaces Footer/Inline Clutter)
  const [briefModalOpen, setBriefModalOpen] = useState(false);
  const [briefSubmitted, setBriefSubmitted] = useState(false);
  const [briefForm, setBriefForm] = useState({
    name: '',
    brand: '',
    email: '',
    phone: '',
    service: 'Logo Designing',
    notes: ''
  });

  // Helper: Smooth scroll to any service section
  const scrollToService = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Helper: Select gallery shot inside a service section
  const handleSelectGalleryImage = (serviceId, idx) => {
    setActiveImageIndexMap((prev) => ({
      ...prev,
      [serviceId]: idx
    }));
  };

  // Helper: Open Inquiry Brief Modal pre-filled with specific service
  const openBriefForService = (serviceTitle) => {
    setBriefForm((prev) => ({
      ...prev,
      service: serviceTitle
    }));
    setBriefSubmitted(false);
    setBriefModalOpen(true);
  };

  // Helper: Handle Brief Submission
  const handleBriefSubmit = (e) => {
    e.preventDefault();
    setBriefSubmitted(true);
    setBriefForm({
      name: '',
      brand: '',
      email: '',
      phone: '',
      service: 'Logo Designing',
      notes: ''
    });
  };

  // Helper: Render Icon per Branding Service
  const renderIcon = (key, className = 'w-5 h-5') => {
    switch (key) {
      case 'logo':
        return <PenTool className={className} />;
      case 'identity':
        return <Palette className={className} />;
      case 'strategy':
        return <Compass className={className} />;
      case 'rebrand':
        return <RefreshCw className={className} />;
      case 'packaging':
        return <Package className={className} />;
      case 'copywriting':
        return <Feather className={className} />;
      default:
        return <Sparkles className={className} />;
    }
  };

  return (
    <div
      className="min-h-screen bg-white text-[#0A0A0A] antialiased selection:bg-[#EC5200] selection:text-white overflow-x-hidden"
      style={{ fontFamily: "'Inter', system-ui, -apple-system, sans-serif" }}
    >
      {/* Inline Typography & Animation Definitions matching Msquaremedia Upper Theme */}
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
          UPPER HERO SECTION — MSQUAREMEDIA BRANDING STUDIO (NO HEADER)
          Preserves Exact Obsidian Dark + Brand Orange Glow + Pure White Directory Card
      ===================================================================== */}
      <section className="relative overflow-hidden bg-[#0A0A0A] border-b border-neutral-800">
        {/* Signature Brand Orange Top Line & Ambient Glow */}
        <div className="pointer-events-none absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#EC5200] via-orange-400 to-[#EC5200]" />
        <div className="pointer-events-none absolute -top-24 right-0 w-[560px] h-[560px] rounded-full bg-[#EC5200]/25 blur-[130px]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Executive Copy */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#EC5200]/45 bg-[#EC5200]/15 text-[#EC5200] text-[11px] font-bold uppercase tracking-[0.18em]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Msquaremedia Flagship Practice &bull; Branding</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.06]">
                Brand Identity Engineered to <span className="text-[#EC5200]">Command Attention.</span>
              </h1>

              <p className="text-base sm:text-lg text-neutral-300 max-w-2xl leading-relaxed">
                Branding shifts how the market perceives your business. From geometric{' '}
                <strong className="text-white">Logo Designing</strong> and tactile{' '}
                <strong className="text-white">Packaging Design</strong> to full{' '}
                <strong className="text-white">Rebranding Campaigns</strong>, we sculpt unmistakable brands built for long-term commercial authority.
              </p>

              <div className="flex flex-wrap gap-3.5 pt-2">
                <button
                  onClick={() => scrollToService('logo-designing')}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#EC5200] hover:bg-[#FF620F] text-white text-xs sm:text-sm font-bold tracking-wide transition-all shadow-lg shadow-[#EC5200]/30"
                >
                  <span>Explore Branding Work</span>
                  <ArrowDownRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => openBriefForService('Complete Branding Ecosystem')}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white hover:bg-neutral-100 text-[#0A0A0A] text-xs sm:text-sm font-bold tracking-wide transition-all"
                >
                  <span>Start Your Brand Brief</span>
                  <ArrowRight className="w-4 h-4 text-[#EC5200]" />
                </button>
              </div>

              {/* Hero Proof Metrics */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10 max-w-xl">
                <div>
                  <p className="font-display text-2xl sm:text-3xl font-bold text-white">06</p>
                  <p className="text-[11px] uppercase tracking-wider text-[#A3A3A3] mt-0.5">
                    Core Disciplines
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl sm:text-3xl font-bold text-[#EC5200]">100%</p>
                  <p className="text-[11px] uppercase tracking-wider text-[#A3A3A3] mt-0.5">
                    Original Brand DNA
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl sm:text-3xl font-bold text-white">Print + Web</p>
                  <p className="text-[11px] uppercase tracking-wider text-[#A3A3A3] mt-0.5">
                    Omnichannel Ready
                  </p>
                </div>
              </div>
            </div>

            {/* Right Pure White Service Directory Card (Strictly the 6 Requested Branding Services) */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-white text-[#0A0A0A] border border-neutral-200 p-6 sm:p-7 shadow-2xl">
                <div className="flex items-center justify-between mb-5 pb-4 border-b border-neutral-200">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[#EC5200] font-bold">
                      Branding Showcase Index
                    </p>
                    <h2 className="font-display text-lg sm:text-xl font-bold text-[#0A0A0A] mt-0.5">
                      6 Specialized Services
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

                <div className="grid grid-cols-1 gap-2">
                  {BRANDING_SERVICES.map((svc) => (
                    <button
                      key={svc.id}
                      onClick={() => scrollToService(svc.id)}
                      className="w-full group flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-neutral-50 hover:bg-orange-50 border border-neutral-200 hover:border-[#EC5200]/60 transition-all text-left"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="font-display text-xs font-bold text-[#EC5200] shrink-0">
                          {svc.num}
                        </span>
                        <span className="text-xs sm:text-sm font-bold text-[#0A0A0A] group-hover:text-[#EC5200] transition-colors truncate">
                          {svc.title}
                        </span>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-neutral-400 group-hover:text-[#EC5200] group-hover:translate-x-0.5 transition-all shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SIGNATURE BRAND ORANGE MARQUEE TICKER (ONLY THE 6 BRANDING SERVICES)
      ===================================================================== */}
      <div className="bg-[#EC5200] text-white py-3.5 overflow-hidden border-y border-orange-500/40">
        <div className="m2-marquee flex items-center gap-8 text-xs font-bold uppercase tracking-[0.2em]">
          <span>Logo Designing</span>
          <span>&bull;</span>
          <span>Visual Identity Development</span>
          <span>&bull;</span>
          <span>Brand Strategy</span>
          <span>&bull;</span>
          <span>Rebranding Campaign</span>
          <span>&bull;</span>
          <span>Packaging Design</span>
          <span>&bull;</span>
          <span>Brand Storytelling &amp; Copywriting</span>
          <span>&bull;</span>
          <span>Logo Designing</span>
          <span>&bull;</span>
          <span>Visual Identity Development</span>
          <span>&bull;</span>
          <span>Brand Strategy</span>
          <span>&bull;</span>
          <span>Rebranding Campaign</span>
          <span>&bull;</span>
          <span>Packaging Design</span>
          <span>&bull;</span>
          <span>Brand Storytelling &amp; Copywriting</span>
          <span>&bull;</span>
        </div>
      </div>

      {/* =====================================================================
          IN-PAGE VISUAL SERVICE NAVIGATOR PILLS (NOT A SITE HEADER)
      ===================================================================== */}
      <div className="bg-neutral-50 border-b border-neutral-200 py-5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-2">
          {BRANDING_SERVICES.map((svc) => (
            <button
              key={svc.id}
              onClick={() => scrollToService(svc.id)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-neutral-200 hover:border-[#EC5200] hover:bg-orange-50 text-xs font-bold text-[#0A0A0A] hover:text-[#EC5200] transition-all shadow-sm"
            >
              <span className="text-[#EC5200]">{svc.num}</span>
              <span>{svc.title}</span>
            </button>
          ))}
        </div>
      </div>

      {/* =====================================================================
          SIX DEDICATED IMAGE-FIRST BRANDING SERVICE SHOWCASE SECTIONS
          Alternating Pure White & Obsidian Dark Sections with White Gallery Frames
      ===================================================================== */}
      <main>
        {BRANDING_SERVICES.map((service) => {
          const isDark = service.themeVariant === 'dark';
          const isImageLeft = service.imageSide === 'left';
          const activeImgIdx = activeImageIndexMap[service.id] || 0;
          const activeShot = service.gallery[activeImgIdx] || service.gallery[0];

          return (
            <section
              key={service.id}
              id={service.id}
              className={`py-20 sm:py-28 border-b ${
                isDark
                  ? 'bg-[#0A0A0A] text-white border-neutral-800'
                  : 'bg-white text-[#0A0A0A] border-neutral-200'
              }`}
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                  {/* =========================================================
                      IMAGE SHOWCASE STAGE (7 COLUMNS) — VISUAL WORK GALLERY
                  ========================================================= */}
                  <div
                    className={`lg:col-span-7 ${
                      isImageLeft ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    {/* Crisp Pure White Editorial Showcase Frame */}
                    <div className="rounded-3xl bg-white text-[#0A0A0A] border border-neutral-200 p-4 sm:p-5 shadow-2xl">
                      {/* Primary Large Work Image Viewport */}
                      <div className="relative h-72 sm:h-[430px] rounded-2xl overflow-hidden bg-[#0A0A0A] group">
                        {activeShot.type === 'logo-specimen' ? (
                          <LogoDesignShowcaseCanvas />
                        ) : (
                          <img
                            src={activeShot.image}
                            onError={(e) => {
                              e.currentTarget.src = activeShot.fallback;
                            }}
                            alt={`${service.title} — ${activeShot.label}`}
                            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                          />
                        )}

                        {/* Gradient Scrim for Legibility on Photo Shots */}
                        {activeShot.type !== 'logo-specimen' && (
                          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent pointer-events-none" />
                        )}

                        {/* Top-Left Service Work Badge */}
                        <div className="absolute top-4 left-4 flex items-center gap-2 z-20">
                          <span className="px-3.5 py-1.5 rounded-full bg-[#EC5200] text-white text-[10px] font-bold uppercase tracking-wider shadow-md">
                            {service.num} &bull; {activeShot.sector}
                          </span>
                        </div>

                        {/* Top-Right Fullscreen Lightbox Trigger */}
                        <button
                          onClick={() =>
                            setLightboxData({
                              serviceTitle: service.title,
                              serviceNum: service.num,
                              shot: activeShot
                            })
                          }
                          className="absolute top-4 right-4 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 hover:bg-[#EC5200] text-[#0A0A0A] hover:text-white text-[10px] font-bold uppercase tracking-wider shadow-md transition-colors"
                          aria-label={`Inspect ${activeShot.label} full screen`}
                        >
                          <Maximize2 className="w-3.5 h-3.5" />
                          <span className="hidden sm:inline">View Work</span>
                        </button>

                        {/* Bottom Image Caption Bar (For Photo Shots) */}
                        {activeShot.type !== 'logo-specimen' && (
                          <div className="absolute bottom-4 left-4 right-4 z-20 flex flex-col sm:flex-row sm:items-end justify-between gap-2 text-white">
                            <div>
                              <p className="text-[10px] uppercase tracking-[0.2em] text-orange-300 font-bold">
                                {activeShot.label}
                              </p>
                              <p className="font-display text-sm sm:text-base font-bold leading-snug mt-0.5">
                                {activeShot.caption}
                              </p>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Interactive 3-Image Work Showcase Selector Strip */}
                      <div className="mt-4 grid grid-cols-3 gap-2.5 sm:gap-3">
                        {service.gallery.map((shot, idx) => {
                          const isThumbActive = idx === activeImgIdx;
                          return (
                            <button
                              key={shot.id}
                              onClick={() => handleSelectGalleryImage(service.id, idx)}
                              className={`group/thumb relative rounded-xl overflow-hidden border-2 transition-all text-left ${
                                isThumbActive
                                  ? 'border-[#EC5200] shadow-md'
                                  : 'border-neutral-200 hover:border-[#EC5200]/50 opacity-80 hover:opacity-100'
                              }`}
                            >
                              <div className="h-16 sm:h-20 bg-[#0A0A0A] relative overflow-hidden">
                                {shot.type === 'logo-specimen' ? (
                                  <div className="w-full h-full bg-[#0A0A0A] flex items-center justify-center">
                                    <div className="flex items-center gap-1.5">
                                      <span className="font-display text-sm font-bold text-white">
                                        M<sup className="text-[#EC5200]">2</sup>
                                      </span>
                                      <span className="text-[9px] uppercase tracking-wider text-neutral-300 font-bold">
                                        Marks
                                      </span>
                                    </div>
                                  </div>
                                ) : (
                                  <img
                                    src={shot.image}
                                    onError={(e) => {
                                      e.currentTarget.src = shot.fallback;
                                    }}
                                    alt={shot.label}
                                    className="w-full h-full object-cover group-hover/thumb:scale-105 transition-transform duration-300"
                                  />
                                )}
                                <div className="absolute inset-0 bg-black/25" />
                                {isThumbActive && (
                                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#EC5200] ring-2 ring-white" />
                                )}
                              </div>
                              <div className="px-2.5 py-2 bg-neutral-50">
                                <p className="text-[10px] sm:text-[11px] font-bold text-[#0A0A0A] truncate">
                                  {shot.label}
                                </p>
                              </div>
                            </button>
                          );
                        })}
                      </div>

                      {/* Showcase Footer Strip */}
                      <div className="mt-4 pt-3 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-2 text-[11px] text-neutral-500">
                        <span className="inline-flex items-center gap-1.5 font-semibold text-[#0A0A0A]">
                          <Eye className="w-3.5 h-3.5 text-[#EC5200]" />
                          {service.featuredClient}
                        </span>
                        <span className="font-bold text-[#EC5200]">{service.featuredStat}</span>
                      </div>
                    </div>
                  </div>

                  {/* =========================================================
                      CONTENT & DELIVERABLES COLUMN (5 COLUMNS)
                  ========================================================= */}
                  <div
                    className={`lg:col-span-5 space-y-6 ${
                      isImageLeft ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    {/* Eyebrow & Icon Badge */}
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-2xl bg-[#EC5200] text-white flex items-center justify-center shadow-lg shadow-[#EC5200]/25 shrink-0">
                        {renderIcon(service.iconKey, 'w-5 h-5')}
                      </div>
                      <div>
                        <span className="block text-[11px] font-bold uppercase tracking-[0.22em] text-[#EC5200]">
                          Service {service.num} // {service.eyebrow}
                        </span>
                      </div>
                    </div>

                    {/* Title & Editorial Tagline */}
                    <div>
                      <h2
                        className={`font-display text-3xl sm:text-4xl font-bold leading-tight ${
                          isDark ? 'text-white' : 'text-[#0A0A0A]'
                        }`}
                      >
                        {service.title}
                      </h2>
                      <p
                        className={`font-editorial italic text-lg sm:text-xl mt-2.5 leading-snug ${
                          isDark ? 'text-orange-300' : 'text-[#EC5200]'
                        }`}
                      >
                        {service.tagline}
                      </p>
                    </div>

                    {/* Executive Copy */}
                    <p
                      className={`text-sm sm:text-base leading-relaxed ${
                        isDark ? 'text-neutral-300' : 'text-neutral-600'
                      }`}
                    >
                      {service.description}
                    </p>

                    {/* Pure White Deliverables Box (Crisp White Rectangle on both Dark & Light sections) */}
                    <div className="rounded-2xl bg-white text-[#0A0A0A] border border-neutral-200 border-l-4 border-l-[#EC5200] p-5 sm:p-6 shadow-md space-y-3">
                      <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#EC5200]">
                        Key Deliverables
                      </p>
                      <ul className="space-y-2.5">
                        {service.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-xs sm:text-sm font-medium text-neutral-800"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#EC5200] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Direct Action Trigger */}
                    <div className="pt-1 flex flex-wrap items-center gap-3">
                      <button
                        onClick={() => openBriefForService(service.title)}
                        className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#EC5200] hover:bg-[#FF620F] text-white text-xs sm:text-sm font-bold tracking-wide transition-all shadow-lg shadow-[#EC5200]/25"
                      >
                        <span>Request {service.title}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() =>
                          setLightboxData({
                            serviceTitle: service.title,
                            serviceNum: service.num,
                            shot: activeShot
                          })
                        }
                        className={`inline-flex items-center gap-2 px-5 py-3.5 rounded-full text-xs font-bold border transition-all ${
                          isDark
                            ? 'bg-white text-[#0A0A0A] border-white hover:bg-neutral-100'
                            : 'bg-neutral-50 text-[#0A0A0A] border-neutral-300 hover:border-[#EC5200] hover:text-[#EC5200]'
                        }`}
                      >
                        <Layers className="w-3.5 h-3.5 text-[#EC5200]" />
                        <span>Inspect Showcase</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </main>

      {/* =====================================================================
          CLOSING BRANDING CTA BANNER (PURE WHITE SURROUND + ORANGE BANNER — NO FOOTER)
      ===================================================================== */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-br from-[#EC5200] to-orange-700 p-8 sm:p-14 text-center space-y-5 shadow-2xl">
            <span className="inline-block px-3.5 py-1 rounded-full bg-white/15 text-white text-[11px] font-bold uppercase tracking-[0.22em]">
              Msquaremedia Branding Studio
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-white max-w-3xl mx-auto leading-tight">
              Ready to Build a Brand That Commands Its Category?
            </h2>
            <p className="text-sm sm:text-base text-white/90 max-w-xl mx-auto leading-relaxed">
              Whether you need a sharp geometric logo, a complete visual identity system, tactile packaging, or a bold rebranding campaign—our creative directors are ready to build.
            </p>
            <div className="pt-2">
              <button
                onClick={() => openBriefForService('Complete Branding Ecosystem')}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white hover:bg-neutral-100 text-[#0A0A0A] text-xs sm:text-sm font-bold tracking-wide transition-all shadow-xl"
              >
                <span>Initiate Branding Consultation</span>
                <ArrowRight className="w-4 h-4 text-[#EC5200]" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          FULLSCREEN WORK LIGHTBOX MODAL (PURE WHITE)
      ===================================================================== */}
      {lightboxData && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxData(null)}
        >
          <div
            className="bg-white text-[#0A0A0A] rounded-3xl max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-neutral-200 p-5 sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <span className="px-3 py-1 rounded-full bg-[#EC5200] text-white text-[10px] font-bold uppercase tracking-wider">
                  {lightboxData.serviceNum} &bull; {lightboxData.serviceTitle}
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0A0A0A] mt-2">
                  {lightboxData.shot.label}
                </h3>
                <p className="text-xs text-neutral-500 mt-0.5">{lightboxData.shot.caption}</p>
              </div>
              <button
                onClick={() => setLightboxData(null)}
                className="w-9 h-9 rounded-full bg-neutral-100 hover:bg-neutral-200 text-[#0A0A0A] flex items-center justify-center shrink-0"
                aria-label="Close Showcase Preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="rounded-2xl overflow-hidden bg-[#0A0A0A] h-72 sm:h-[460px]">
              {lightboxData.shot.type === 'logo-specimen' ? (
                <LogoDesignShowcaseCanvas />
              ) : (
                <img
                  src={lightboxData.shot.image}
                  onError={(e) => {
                    e.currentTarget.src = lightboxData.shot.fallback;
                  }}
                  alt={lightboxData.shot.label}
                  className="w-full h-full object-cover"
                />
              )}
            </div>

            <div className="mt-5 pt-4 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-semibold text-neutral-500">
                Category: <strong className="text-[#0A0A0A]">{lightboxData.shot.sector}</strong>
              </span>
              <div className="flex gap-2.5">
                <button
                  onClick={() => setLightboxData(null)}
                  className="px-5 py-2.5 rounded-full border border-neutral-300 text-xs font-bold text-[#0A0A0A]"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    const targetSvc = lightboxData.serviceTitle;
                    setLightboxData(null);
                    openBriefForService(targetSvc);
                  }}
                  className="px-6 py-2.5 rounded-full bg-[#EC5200] hover:bg-[#FF620F] text-white text-xs font-bold"
                >
                  Start {lightboxData.serviceTitle} Project &rarr;
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          INTERACTIVE BRANDING PROJECT BRIEF MODAL (PURE WHITE)
      ===================================================================== */}
      {briefModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setBriefModalOpen(false)}
        >
          <div
            className="bg-white text-[#0A0A0A] rounded-3xl max-w-xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-neutral-200 border-t-4 border-t-[#EC5200] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#EC5200]">
                  Msquaremedia Branding Desk
                </span>
                <h3 className="font-display text-2xl font-bold text-[#0A0A0A] mt-1">
                  Start Your Branding Brief
                </h3>
              </div>
              <button
                onClick={() => setBriefModalOpen(false)}
                className="w-9 h-9 rounded-full bg-neutral-100 hover:bg-neutral-200 text-[#0A0A0A] flex items-center justify-center shrink-0"
                aria-label="Close Brief Modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {briefSubmitted ? (
              <div className="rounded-2xl bg-neutral-50 border border-neutral-200 border-l-4 border-l-[#EC5200] p-6 space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider text-[#EC5200]">
                  Consultation Request Logged
                </p>
                <h4 className="font-display text-lg font-bold text-[#0A0A0A]">
                  Thank You for Connecting With Msquaremedia.
                </h4>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                  Our Branding Creative Director will review your project goals and reach out shortly with tailored next steps.
                </p>
                <button
                  onClick={() => setBriefModalOpen(false)}
                  className="mt-2 px-6 py-2.5 rounded-full bg-[#EC5200] text-white text-xs font-bold"
                >
                  Back to Branding Showcase
                </button>
              </div>
            ) : (
              <form onSubmit={handleBriefSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={briefForm.name}
                      onChange={(e) => setBriefForm({ ...briefForm, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 border border-neutral-300 text-sm focus:outline-none focus:border-[#EC5200]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1">
                      Brand / Company *
                    </label>
                    <input
                      type="text"
                      required
                      value={briefForm.brand}
                      onChange={(e) => setBriefForm({ ...briefForm, brand: e.target.value })}
                      placeholder="Brand name"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 border border-neutral-300 text-sm focus:outline-none focus:border-[#EC5200]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1">
                      Work Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={briefForm.email}
                      onChange={(e) => setBriefForm({ ...briefForm, email: e.target.value })}
                      placeholder="you@brand.com"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 border border-neutral-300 text-sm focus:outline-none focus:border-[#EC5200]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={briefForm.phone}
                      onChange={(e) => setBriefForm({ ...briefForm, phone: e.target.value })}
                      placeholder="+91 00000 00000"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 border border-neutral-300 text-sm focus:outline-none focus:border-[#EC5200]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1">
                    Branding Service Focus
                  </label>
                  <select
                    value={briefForm.service}
                    onChange={(e) => setBriefForm({ ...briefForm, service: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 border border-neutral-300 text-sm focus:outline-none focus:border-[#EC5200]"
                  >
                    <option value="Logo Designing">01. Logo Designing</option>
                    <option value="Visual Identity Development">02. Visual Identity Development</option>
                    <option value="Brand Strategy">03. Brand Strategy</option>
                    <option value="Rebranding Campaign">04. Rebranding Campaign</option>
                    <option value="Packaging Design">05. Packaging Design</option>
                    <option value="Brand Storytelling & Copywriting">
                      06. Brand Storytelling &amp; Copywriting
                    </option>
                    <option value="Complete Branding Ecosystem">
                      Complete Branding Ecosystem (All 6)
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1">
                    Project Vision &amp; Notes
                  </label>
                  <textarea
                    rows={3}
                    value={briefForm.notes}
                    onChange={(e) => setBriefForm({ ...briefForm, notes: e.target.value })}
                    placeholder="Share your industry, brand stage, or references..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 border border-neutral-300 text-sm focus:outline-none focus:border-[#EC5200]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-[#EC5200] hover:bg-[#FF620F] text-white text-sm font-bold transition-all shadow-lg shadow-[#EC5200]/25"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Branding Brief</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}