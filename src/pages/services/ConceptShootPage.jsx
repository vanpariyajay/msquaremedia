import React, { useState } from 'react';
import {
  Camera,
  Video,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Aperture,
  Layers,
  Palette,
  Sun,
  Wand2,
  CheckCircle2,
  Check,
  ArrowRight,
  ArrowDownRight,
  Maximize2,
  X,
  Send,
  ChevronDown,
  ShieldCheck,
  Clock,
  MapPin,
  Users,
  Film,
  Eye,
  Focus,
  Image as ImageIcon
} from 'lucide-react';

// ============================================================================
// DATA MODELS — MSQUAREMEDIA CONCEPT SHOOT PAGE (ZERO PRICING)
// ============================================================================

const STUDIO_BENCHMARKS = [
  {
    value: '100%',
    label: 'Bespoke Art Direction',
    sub: 'Zero recycled templates. Every backdrop, prop, shadow, and camera angle is storyboarded strictly around your brand DNA.',
    iconKey: 'palette'
  },
  {
    value: '4K & RAW',
    label: 'Editorial & Print Quality',
    sub: 'Captured on cinema cameras and high-resolution studio optics, retouched cleanly for billboards, web, and Instagram.',
    iconKey: 'aperture'
  },
  {
    value: 'Turnkey',
    label: 'End-to-End Production',
    sub: 'From moodboards, prop sourcing, and model casting to studio lighting and final color grading—all under one roof.',
    iconKey: 'layers'
  }
];

// Exact 4 Services from Screenshot 3 ("Our Concept Shoot Services")
const CONCEPT_SHOOT_SERVICES = [
  {
    id: 'product-concept-shoots',
    num: '01',
    title: 'Product Concept Shoots',
    tag: 'Signature Tabletop & Editorial',
    iconKey: 'camera',
    tagline: 'Turning everyday products into unmistakable luxury visual statements.',
    description:
      'We go far beyond plain packshots. Our art directors pair custom plinths, natural stone, glass refraction, bold shadows, and sculpted studio lighting to create campaign-grade hero imagery that elevates perceived product value in under a second.',
    image:
      'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=1100&q=85',
    fallback:
      'https://placehold.co/1000x700/141414/EC5200?text=Product+Concept+Shoots',
    idealFor: 'Hero Banners, Launch Campaigns, Print Ads & Brand Lookbooks',
    deliverables: [
      'Custom Concept Moodboard & Visual Storyboarding',
      'Bespoke Set Design, Textured Backdrops & Prop Styling',
      'Macro Detail, Texture & Sculptural Lighting Shots',
      'High-End Commercial Retouching & Color Calibration'
    ]
  },
  {
    id: 'video-shoots',
    num: '02',
    title: 'Video Shoots',
    tag: 'Brand Films & Motion Production',
    iconKey: 'video',
    tagline: 'Purpose-driven visual narratives filmed to captivate and convert.',
    description:
      'From sleek tabletop product commercials and founder films to architectural walkthroughs and lifestyle campaigns, our production crew handles scripting, cinema lighting, gimbal motion, and direction so every frame tells a compelling story.',
    image:
      'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1100&q=85',
    fallback:
      'https://placehold.co/1000x700/141414/EC5200?text=Video+Shoots',
    idealFor: 'Brand Films, Digital Commercials, Launch Trailers & Website Heroes',
    deliverables: [
      'Creative Scripting, Shot Lists & On-Set Direction',
      '4K Cinema Camera, Gimbal & Pro Studio Lighting Rig',
      'Studio Product Motion & On-Location Lifestyle Filming',
      'Synced Voiceover, Sound Design & Cinema Color Grade'
    ]
  },
  {
    id: 'ecommerce-shoots',
    num: '03',
    title: 'Ecommerce Shoots',
    tag: 'Conversion-Ready Catalogs',
    iconKey: 'shopping',
    tagline: 'Crisp, uniform SKU imagery engineered to boost add-to-cart confidence.',
    description:
      'Online shoppers cannot touch your product—your photos do the convincing. We shoot razor-sharp white-background cutouts, multi-angle SKU sets, ghost-mannequin apparel, and A+ infographic imagery compliant with Shopify, Amazon, Flipkart, and Myntra.',
    image:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1100&q=85',
    fallback:
      'https://placehold.co/1000x700/141414/EC5200?text=Ecommerce+Shoots',
    idealFor: 'Shopify Stores, Amazon A+ Content, Marketplaces & Catalogs',
    deliverables: [
      'Marketplace-Compliant Clean White & Neutral Packshots',
      'Multi-Angle, Packaging & Scale-Reference Catalog Sets',
      'Apparel Lookbook, Model & Flat-Lay Consistency',
      'Web-Optimized Crisp Exports & Exact True-to-Life Colors'
    ]
  },
  {
    id: 'social-media-shoots',
    num: '04',
    title: 'Social Media Shoots',
    tag: 'High-Velocity Feed & Reels Content',
    iconKey: 'smartphone',
    tagline: 'Scroll-stopping monthly photo & Reel banks built for modern algorithms.',
    description:
      'Social feeds demand fresh, aesthetic, and relatable visuals every week. We run agile shoot days producing cohesive 9:16 vertical Reels, lifestyle flat-lays, festive campaigns, and grid-ready carousels tailored directly to your content calendar.',
    image:
      'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=1100&q=85',
    fallback:
      'https://placehold.co/1000x700/141414/EC5200?text=Social+Media+Shoots',
    idealFor: 'Instagram Grids, Reels Pipelines, Festive Drops & Paid Social Ads',
    deliverables: [
      '9:16 Vertical Reels, Transitions & Trend-Ready Clips',
      'Cohesive Grid-Planned Lifestyle & Aesthetic Stills',
      'Festive, Seasonal & Product-Drop Campaign Visuals',
      'Multi-Ratio Exports Ready for Meta Ads & Stories'
    ]
  }
];

// Curated Visual Lookbook Gallery across all 4 Concept Shoot Services
const LOOKBOOK_GALLERY = [
  {
    id: 'lb-1',
    category: 'Product Concept Shoots',
    title: 'Amber Botanical Editorial Suite',
    lighting: 'Hard Sculpted Sunlight + Travertine Plinths',
    ratio: 'Campaign Stills & Hero Banners',
    summary:
      'Editorial skincare shoot blending warm directional shadows, water droplets, and natural stone textures to establish instant luxury positioning.',
    image:
      'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=900&q=85',
    fallback: 'https://placehold.co/800x600/141414/EC5200?text=Botanical+Concept+Shoot',
    setNotes: [
      'Custom travertine stone & frosted acrylic staging',
      'Precision glass refraction lighting with zero glare',
      'Delivered 24 retouched hero & detail stills'
    ]
  },
  {
    id: 'lb-2',
    category: 'Product Concept Shoots',
    title: 'Heritage Fine Jewellery Macro',
    lighting: 'Soft Diffused Velvet Box + Specular Pin Lights',
    ratio: 'Hoardings, Bridal Lookbook & Catalog',
    summary:
      'Ultra-macro craftsmanship shoot capturing every polki facet and gold filigree detail with warm royal contrast.',
    image:
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=900&q=85',
    fallback: 'https://placehold.co/800x600/141414/EC5200?text=Jewellery+Concept+Shoot',
    setNotes: [
      'Focus-stacked macro optics for razor-sharp facets',
      'Custom silk drapery & heritage styling props',
      'Zero color shift on 22K gold and gemstone tones'
    ]
  },
  {
    id: 'lb-3',
    category: 'Video Shoots',
    title: 'Cinema Brand Film Production',
    lighting: '3-Point Cinema Tungsten & Haze Atmosphere',
    ratio: '4K Widescreen & 9:16 Cutdowns',
    summary:
      'Full-crew studio and lifestyle narrative film crafted to introduce a flagship brand relaunch across digital and showroom screens.',
    image:
      'https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&w=900&q=85',
    fallback: 'https://placehold.co/800x600/141414/EC5200?text=Cinema+Video+Shoot',
    setNotes: [
      '4K 10-bit cinema camera + motorized slider moves',
      'Dedicated art direction, stylist & lighting gaffer',
      'Mastered 60s brand film + 6 short-form ad hooks'
    ]
  },
  {
    id: 'lb-4',
    category: 'Ecommerce Shoots',
    title: 'Minimalist D2C Catalog System',
    lighting: 'Calibrated Cyclorama Strobe Array',
    ratio: 'Shopify PDP, Amazon A+ & Catalog',
    summary:
      'Uniform, color-accurate product catalog shoot spanning 25+ SKUs with consistent angles, shadow falloff, and lifestyle scale shots.',
    image:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85',
    fallback: 'https://placehold.co/800x600/141414/EC5200?text=Ecommerce+Catalog+Shoot',
    setNotes: [
      'Locked tripod geometry for seamless collection grids',
      'Pure #FFFFFF cutouts + contextual lifestyle pairs',
      'Ready-to-upload WebP and high-res print masters'
    ]
  },
  {
    id: 'lb-5',
    category: 'Social Media Shoots',
    title: 'Culinary & Café Vibe Bank',
    lighting: 'Moody Overhead Softbox + Practical Warmth',
    ratio: 'Instagram Grid, Reels & Story Ads',
    summary:
      'One consolidated shoot day yielding a full 30-day visual bank of pour shots, sizzling close-ups, and vibrant dining moments.',
    image:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=85',
    fallback: 'https://placehold.co/800x600/141414/EC5200?text=Social+Media+Shoot',
    setNotes: [
      'High-frame-rate 120fps slow-motion food & drink pours',
      'Consistent warm color palette matching feed aesthetic',
      '12 vertical Reels + 20 feed-ready lifestyle stills'
    ]
  },
  {
    id: 'lb-6',
    category: 'Social Media Shoots',
    title: 'Contemporary Fashion & Ethnic Lookbook',
    lighting: 'Editorial Key Light + Architectural Daylight',
    ratio: 'Festive Reels, Lookbooks & Paid Social',
    summary:
      'Expressive model-led concept shoot capturing fabric movement, festive energy, and bold contemporary silhouettes.',
    image:
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=900&q=85',
    fallback: 'https://placehold.co/800x600/141414/EC5200?text=Fashion+Lookbook+Shoot',
    setNotes: [
      'Curated model casting, wardrobe & HMUA coordination',
      'Simultaneous stills + vertical Reel capture unit',
      'Engineered for festive launch ads and Instagram grids'
    ]
  }
];

// Mandatory Concept Shoot Production Pillars
const PRODUCTION_PILLARS = [
  {
    num: '01',
    title: 'Concept & Moodboarding',
    desc: 'Before booking a studio, we build a clear visual deck defining color harmony, camera angles, lighting style, and story beats.',
    iconKey: 'palette'
  },
  {
    num: '02',
    title: 'Set Design & Prop Styling',
    desc: 'Custom plinths, acrylics, florals, fabrics, and real-world locations curated specifically so your product feels iconic.',
    iconKey: 'layers'
  },
  {
    num: '03',
    title: 'Cinema Lighting & Optics',
    desc: 'High-resolution optics, macro lenses, studio strobes, and cinema lighting rigs delivering crisp detail with zero noise.',
    iconKey: 'sun'
  },
  {
    num: '04',
    title: 'Retouching & Color Grade',
    desc: 'Pixel-level dust cleanup, reflection balancing, true-to-life product color matching, and multi-ratio delivery.',
    iconKey: 'wand'
  }
];

// 5-Step Concept Shoot Workflow
const SHOOT_WORKFLOW = [
  {
    step: '01',
    title: 'Discovery & Brief',
    desc: 'We study your brand identity, SKU catalog, target audience, and where every visual will be deployed.'
  },
  {
    step: '02',
    title: 'Moodboard & Script',
    desc: 'Receive a tailored visual concept deck, shot list, prop plan, and model/location options for upfront approval.'
  },
  {
    step: '03',
    title: 'Prep & Set Styling',
    desc: 'Products arrive at our studio; our stylists source props, build sets, and test lighting before roll time.'
  },
  {
    step: '04',
    title: 'Lights, Camera, Action',
    desc: 'Precision shoot execution with live tethered frame previews so you approve key visuals right on set.'
  },
  {
    step: '05',
    title: 'Retouch & Master Delivery',
    desc: 'Color-calibrated stills and edited motion cuts delivered cleanly in web, social, and print-ready formats.'
  }
];

const FAQ_ITEMS = [
  {
    q: 'How does the shoot process work if our business is located outside Ahmedabad?',
    a: 'Seamless remote production is built into our workflow. Simply courier your products to our Ahmedabad studio—we share moodboards upfront, provide live tethered review updates during the shoot, and deliver all final high-resolution assets via cloud links while safely returning your products.'
  },
  {
    q: 'Do you arrange models, makeup artists, props, and shoot locations?',
    a: 'Yes, 100%. Msquaremedia operates as a turnkey production studio. Depending on your approved concept, we coordinate vetted models (from our casting roster), wardrobe stylists, HMUA, custom studio props, and indoor/outdoor locations.'
  },
  {
    q: 'Can we combine both Photography and Video Reels in a single Concept Shoot day?',
    a: 'Absolutely. Combining high-resolution stills and short-form vertical Reels on the same styled sets is one of the smartest ways to maximize your shoot day—giving your website, catalogs, and Instagram feed a completely cohesive visual identity.'
  },
  {
    q: 'What file formats and resolutions do we receive after post-production?',
    a: 'You receive full commercial usage rights with high-resolution masters (print/hoarding ready TIFF/JPEG and 4K MP4 videos) alongside lightweight, web- and social-optimized exports framed cleanly for 1:1, 4:5, 9:16, and 16:9 placements.'
  }
];

// ============================================================================
// MAIN APPLICATION — MSQUAREMEDIA CONCEPT SHOOT PAGE
// ============================================================================

export default function ConceptShootPage() {
  // Active Service Selected Inside "Our Concept Shoot Services" (4 Exact Tiles from Screenshot 3)
  const [activeServiceId, setActiveServiceId] = useState('product-concept-shoots');

  // Visual Lookbook Filter & Lightbox State
  const [lookbookFilter, setLookbookFilter] = useState('All');
  const [lightboxItem, setLightboxItem] = useState(null);

  // Concept Shoot Booking & Requirement Brief Form State
  const [selectedShoots, setSelectedShoots] = useState([
    'Product Concept Shoots',
    'Social Media Shoots'
  ]);
  const [selectedAddOns, setSelectedAddOns] = useState([
    'Custom Set & Prop Styling',
    'Stills + Reels Combo Capture'
  ]);
  const [briefForm, setBriefForm] = useState({
    fullName: '',
    brandName: '',
    email: '',
    phone: '',
    locationType: 'Msquaremedia Studio (Product Ship-In / In-House)',
    skuCount: '5 – 15 Products / Looks',
    timeline: 'Within 2 – 3 Weeks',
    notes: ''
  });
  const [briefSubmitted, setBriefSubmitted] = useState(false);

  // FAQ State
  const [openFaqIdx, setOpenFaqIdx] = useState(0);

  // Smooth scroll utility
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Toggle shoot service in form
  const toggleShootService = (title) => {
    setSelectedShoots((prev) =>
      prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title]
    );
  };

  // Toggle production add-on in form
  const toggleAddOn = (addon) => {
    setSelectedAddOns((prev) =>
      prev.includes(addon) ? prev.filter((item) => item !== addon) : [...prev, addon]
    );
  };

  // Jump to brief prefilled with specific shoot service
  const jumpToBriefWithService = (serviceTitle, extraNote = '') => {
    if (serviceTitle && !selectedShoots.includes(serviceTitle)) {
      setSelectedShoots((prev) => [...prev, serviceTitle]);
    }
    if (extraNote) {
      setBriefForm((prev) => ({ ...prev, notes: extraNote }));
    }
    setBriefSubmitted(false);
    setLightboxItem(null);
    scrollToSection('concept-shoot-brief');
  };

  // Form submit handler
  const handleBriefSubmit = (e) => {
    e.preventDefault();
    setBriefSubmitted(true);
  };

  const activeServiceObj =
    CONCEPT_SHOOT_SERVICES.find((s) => s.id === activeServiceId) || CONCEPT_SHOOT_SERVICES[0];

  const filteredLookbook =
    lookbookFilter === 'All'
      ? LOOKBOOK_GALLERY
      : LOOKBOOK_GALLERY.filter((item) => item.category === lookbookFilter);

  // Icon helper
  const renderIcon = (key, cls = 'w-5 h-5') => {
    switch (key) {
      case 'camera':
        return <Camera className={cls} />;
      case 'video':
        return <Video className={cls} />;
      case 'shopping':
        return <ShoppingBag className={cls} />;
      case 'smartphone':
        return <Smartphone className={cls} />;
      case 'palette':
        return <Palette className={cls} />;
      case 'aperture':
        return <Aperture className={cls} />;
      case 'layers':
        return <Layers className={cls} />;
      case 'sun':
        return <Sun className={cls} />;
      case 'wand':
        return <Wand2 className={cls} />;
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
        /* Layered Architectural Offset Button Hover matching Screenshot CTA Accent in Brand Theme */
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
          SECTION 1: UPPER EXECUTIVE HERO (EXACT MSQUAREMEDIA UPPER THEME)
          Obsidian #0A0A0A + Brand Orange #EC5200 Glow + Crisp Pure White Right Card
      ===================================================================== */}
      <section className="relative overflow-hidden bg-[#0A0A0A] border-b border-neutral-800">
        <div className="pointer-events-none absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#EC5200] via-orange-400 to-[#EC5200]" />
        <div className="pointer-events-none absolute -top-24 right-0 w-[560px] h-[560px] rounded-full bg-[#EC5200]/25 blur-[130px]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#EC5200]/45 bg-[#EC5200]/15 text-[#EC5200] text-[11px] font-bold uppercase tracking-[0.18em]">
                <Camera className="w-3.5 h-3.5" />
                <span>Msquaremedia Visual Studio &bull; Concept Shoot</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.06]">
                Visual Narratives Crafted to Make Your Brand <span className="text-[#EC5200]">Unforgettable.</span>
              </h1>

              <p className="text-base sm:text-lg text-neutral-300 max-w-2xl leading-relaxed">
                Your visuals define your perceived value in under a second. From editorial{' '}
                <strong className="text-white">Product Concept Shoots</strong> and cinema{' '}
                <strong className="text-white">Video Shoots</strong> to high-converting{' '}
                <strong className="text-white">Ecommerce</strong> and{' '}
                <strong className="text-white">Social Media Shoots</strong>, Msquaremedia engineers purpose-driven imagery that elevates brand authority.
              </p>

              <div className="flex flex-wrap gap-3.5 pt-2">
                <button
                  onClick={() => scrollToSection('our-concept-shoot-services')}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#EC5200] hover:bg-[#FF620F] text-white text-xs sm:text-sm font-bold tracking-wide transition-all shadow-lg shadow-[#EC5200]/30"
                >
                  <span>Explore Concept Shoot Services</span>
                  <ArrowDownRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => scrollToSection('concept-shoot-brief')}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white hover:bg-neutral-100 text-[#0A0A0A] text-xs sm:text-sm font-bold tracking-wide transition-all"
                >
                  <span>Book Your Shoot</span>
                  <ArrowRight className="w-4 h-4 text-[#EC5200]" />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-5 border-t border-white/10 text-xs font-semibold text-neutral-300">
                <span className="inline-flex items-center gap-1.5">
                  <Aperture className="w-4 h-4 text-[#EC5200]" />
                  Editorial Art Direction
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Film className="w-4 h-4 text-[#EC5200]" />
                  Stills + 4K Video Production
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#EC5200]" />
                  Turnkey Studio &amp; Casting
                </span>
              </div>
            </div>

            {/* Right Crisp Pure White Studio Overview Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-white text-[#0A0A0A] border border-neutral-200 p-6 sm:p-8 shadow-2xl space-y-5">
                <div className="flex items-center justify-between pb-4 border-b border-neutral-200">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[#EC5200] font-bold">
                      M² Production Floor
                    </p>
                    <h2 className="font-display text-xl font-bold text-[#0A0A0A] mt-0.5">
                      Concept to Final Frame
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
                    onClick={() => scrollToSection('bring-to-life')}
                    className="w-full flex items-center justify-between p-3.5 rounded-2xl bg-neutral-50 hover:bg-orange-50 border border-neutral-200 hover:border-[#EC5200]/60 transition-all text-left"
                  >
                    <div>
                      <span className="text-[10px] uppercase tracking-widest text-[#EC5200] font-bold block">
                        01 // Our Philosophy
                      </span>
                      <span className="text-xs sm:text-sm font-bold text-[#0A0A0A]">
                        You Build the Brand, We Bring It to Life on Camera
                      </span>
                    </div>
                    <ArrowDownRight className="w-4 h-4 text-[#EC5200] shrink-0" />
                  </button>

                  <button
                    onClick={() => scrollToSection('our-concept-shoot-services')}
                    className="w-full flex items-center justify-between p-3.5 rounded-2xl bg-neutral-50 hover:bg-orange-50 border border-neutral-200 hover:border-[#EC5200]/60 transition-all text-left"
                  >
                    <div>
                      <span className="text-[10px] uppercase tracking-widest text-[#EC5200] font-bold block">
                        02 // 4 Core Shoot Formats
                      </span>
                      <span className="text-xs sm:text-sm font-bold text-[#0A0A0A]">
                        Product, Video, Ecommerce &amp; Social Media Shoots
                      </span>
                    </div>
                    <ArrowDownRight className="w-4 h-4 text-[#EC5200] shrink-0" />
                  </button>

                  <button
                    onClick={() => scrollToSection('concept-lookbook')}
                    className="w-full flex items-center justify-between p-3.5 rounded-2xl bg-orange-50 hover:bg-orange-100/80 border border-[#EC5200]/40 transition-all text-left"
                  >
                    <div>
                      <span className="text-[10px] uppercase tracking-widest text-[#EC5200] font-bold block">
                        03 // Editorial Lookbook
                      </span>
                      <span className="text-xs sm:text-sm font-bold text-[#0A0A0A]">
                        Inspect Recent Concept Shoots &amp; Set Lighting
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
          SIGNATURE BRAND ORANGE MARQUEE TICKER
      ===================================================================== */}
      <div className="bg-[#EC5200] text-white py-3.5 overflow-hidden border-y border-orange-500/40">
        <div className="m2-marquee flex items-center gap-8 text-xs font-bold uppercase tracking-[0.2em]">
          <span>Product Concept Shoots</span>
          <span>&bull;</span>
          <span>Video Shoots</span>
          <span>&bull;</span>
          <span>Ecommerce Shoots</span>
          <span>&bull;</span>
          <span>Social Media Shoots</span>
          <span>&bull;</span>
          <span>Editorial Art Direction</span>
          <span>&bull;</span>
          <span>Set Design &amp; Prop Styling</span>
          <span>&bull;</span>
          <span>Product Concept Shoots</span>
          <span>&bull;</span>
          <span>Video Shoots</span>
          <span>&bull;</span>
          <span>Ecommerce Shoots</span>
          <span>&bull;</span>
          <span>Social Media Shoots</span>
          <span>&bull;</span>
          <span>Editorial Art Direction</span>
          <span>&bull;</span>
          <span>Set Design &amp; Prop Styling</span>
          <span>&bull;</span>
        </div>
      </div>

      {/* =====================================================================
          SECTION 2: "YOU BUILD THE BRAND, WE BRING IT TO LIFE ON CAMERA"
          Directly built from Screenshot 1 (image_4e7fc0.png) styled in M² Upper Theme
          Pure White Canvas + Visual Creative Stage Left + Narrative & "LET'S TALK MORE!" Right
      ===================================================================== */}
      <section id="bring-to-life" className="py-20 sm:py-28 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left Creative Studio Visual Stage (Echoing Screenshot 1 Left Visual in M² Brand Palette) */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl bg-[#0A0A0A] p-5 sm:p-6 shadow-2xl border-2 border-neutral-200 overflow-hidden">
                <div className="pointer-events-none absolute -top-16 -right-16 w-56 h-56 rounded-full bg-[#EC5200]/30 blur-3xl" />

                {/* Editorial Photography + Production HUD Frame */}
                <div className="relative rounded-2xl overflow-hidden aspect-[4/4.3] bg-neutral-900">
                  <img
                    src="https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=900&q=85"
                    onError={(e) => {
                      e.currentTarget.src =
                        'https://placehold.co/800x860/141414/EC5200?text=Msquaremedia+Concept+Studio';
                    }}
                    alt="Msquaremedia Creative Concept Shoot Production"
                    className="w-full h-full object-cover opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/30" />

                  {/* Camera Viewfinder Corners */}
                  <div className="absolute top-4 left-4 w-5 h-5 border-t-2 border-l-2 border-[#EC5200]" />
                  <div className="absolute top-4 right-4 w-5 h-5 border-t-2 border-r-2 border-[#EC5200]" />
                  <div className="absolute bottom-4 left-4 w-5 h-5 border-b-2 border-l-2 border-[#EC5200]" />
                  <div className="absolute bottom-4 right-4 w-5 h-5 border-b-2 border-r-2 border-[#EC5200]" />

                  {/* Top REC / Camera Settings Pill */}
                  <div className="absolute top-6 left-6 right-6 flex items-center justify-between text-[10px] font-mono text-white">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-black/70 backdrop-blur">
                      <span className="w-2 h-2 rounded-full bg-[#EC5200] animate-pulse" />
                      <span>ON SET // CONCEPT SHOOT</span>
                    </span>
                    <span className="px-2 py-1 rounded bg-black/70 backdrop-blur text-orange-300">
                      ISO 100 &bull; f/2.8
                    </span>
                  </div>

                  {/* Bottom Studio Story Badge */}
                  <div className="absolute bottom-6 left-6 right-6 rounded-2xl bg-white/95 backdrop-blur p-4 text-[#0A0A0A] shadow-xl flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#EC5200]">
                        Msquaremedia Lens
                      </p>
                      <p className="font-display text-sm font-bold text-[#0A0A0A]">
                        Purpose-Driven Brand Shoots
                      </p>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-[#EC5200] text-white flex items-center justify-center shrink-0">
                      <Focus className="w-5 h-5" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Exact Narrative Content from Screenshot 1 */}
            <div className="lg:col-span-7 space-y-6">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.22em] text-[#EC5200]">
                Visual Brand Storytelling
              </span>

              <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#0A0A0A] leading-[1.1]">
                You Build the Brand, We Bring It to Life on Camera
              </h2>

              {/* Crisp Hairline Divider matching Screenshot 1 */}
              <div className="h-0.5 w-full bg-gradient-to-r from-[#EC5200] via-neutral-200 to-transparent" />

              <div className="space-y-4 text-sm sm:text-base text-neutral-600 leading-relaxed">
                <p>
                  From the timeless elegance of fine heritage jewellery to the bold spirit of contemporary ethnics and the calm minimalism of modern wellness brands, we bring brand stories to life through powerful visual narratives.
                </p>
                <p>
                  As a creative photo and video production studio, we craft purpose-driven brand shoots that go beyond visuals. Every concept shoot is designed to reflect your identity, connect with your audience, and make your brand unforgettable.
                </p>
              </div>

              {/* 3 Quick Highlight Chips */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                {STUDIO_BENCHMARKS.map((bm) => (
                  <div
                    key={bm.label}
                    className="rounded-2xl bg-neutral-50 border border-neutral-200 p-4"
                  >
                    <p className="font-display text-xl font-bold text-[#EC5200]">{bm.value}</p>
                    <p className="text-xs font-bold text-[#0A0A0A] mt-0.5">{bm.label}</p>
                  </div>
                ))}
              </div>

              {/* Exact CTA Label from Screenshot 1 with Layered Brand Button */}
              <div className="pt-3">
                <button
                  type="button"
                  onClick={() => scrollToSection('concept-shoot-brief')}
                  className="m2-layered-btn inline-flex items-center gap-2.5 px-8 py-4 rounded-xl bg-[#EC5200] hover:bg-[#FF620F] text-white font-display text-xs sm:text-sm font-bold uppercase tracking-[0.14em]"
                >
                  <span>LET&rsquo;S TALK MORE!</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 3: "OUR CONCEPT SHOOT SERVICES" (FROM SCREENSHOT 3: image_4e8003.png)
          Obsidian #0A0A0A + Exact 4-Column Service Row + Interactive White Deep-Dive Panel
          + Exact "LET'S WORK TOGETHER" CTA Button
      ===================================================================== */}
      <section
        id="our-concept-shoot-services"
        className="py-20 sm:py-28 bg-[#0A0A0A] text-white border-b border-neutral-800 relative overflow-hidden"
      >
        <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[620px] h-[340px] rounded-full bg-[#EC5200]/20 blur-[140px]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Exact Centered Title from Screenshot 3 */}
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#EC5200]">
              Studio &amp; On-Location Capabilities
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-white leading-tight">
              Our Concept Shoot Services
            </h2>
            <p className="text-sm sm:text-base text-[#A3A3A3]">
              Select any of our four specialized shoot formats below to inspect our creative direction, visual examples, and deliverables.
            </p>
          </div>

          {/* Exact 4-Column Row of Concept Shoot Service Tiles (Matching Screenshot 3 Layout in M² Theme) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            {CONCEPT_SHOOT_SERVICES.map((svc) => {
              const isSelected = activeServiceId === svc.id;
              return (
                <button
                  type="button"
                  key={svc.id}
                  onClick={() => setActiveServiceId(svc.id)}
                  className={`group text-left rounded-2xl px-6 py-6 transition-all duration-300 border-2 flex items-center justify-between gap-3 ${
                    isSelected
                      ? 'bg-[#EC5200] text-white border-[#EC5200] shadow-xl shadow-[#EC5200]/30 -translate-y-0.5'
                      : 'bg-white text-[#0A0A0A] border-neutral-200 hover:border-[#EC5200] hover:bg-orange-50'
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                        isSelected
                          ? 'bg-white/20 text-white'
                          : 'bg-orange-50 text-[#EC5200] group-hover:bg-[#EC5200] group-hover:text-white'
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
                        {svc.num}
                      </span>
                      <span className="font-display text-base sm:text-lg font-bold leading-snug block truncate">
                        {svc.title}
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

          {/* Crisp Pure White Interactive Service Detail Card */}
          <div className="rounded-3xl bg-white text-[#0A0A0A] border-2 border-[#EC5200]/50 overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12">
            {/* Visual Preview Left */}
            <div className="lg:col-span-5 relative min-h-[280px] bg-[#0A0A0A] overflow-hidden">
              <img
                src={activeServiceObj.image}
                onError={(e) => {
                  e.currentTarget.src = activeServiceObj.fallback;
                }}
                alt={activeServiceObj.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
              <span className="absolute top-5 left-5 px-3.5 py-1.5 rounded-full bg-[#EC5200] text-white text-[10px] font-bold uppercase tracking-wider shadow">
                Format {activeServiceObj.num} &bull; {activeServiceObj.tag}
              </span>
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <p className="text-[10px] font-bold uppercase tracking-widest text-orange-300">
                  Ideal Deployment
                </p>
                <p className="text-xs sm:text-sm font-semibold mt-0.5">
                  {activeServiceObj.idealFor}
                </p>
              </div>
            </div>

            {/* Service Details Right */}
            <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0A0A0A]">
                  {activeServiceObj.title}
                </h3>
                <p className="font-editorial italic text-lg text-[#EC5200]">
                  {activeServiceObj.tagline}
                </p>
                <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                  {activeServiceObj.description}
                </p>
              </div>

              <div className="rounded-2xl bg-neutral-50 border border-neutral-200 border-l-4 border-l-[#EC5200] p-5 space-y-2.5">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#EC5200]">
                  Included Production Deliverables
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {activeServiceObj.deliverables.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2 text-xs sm:text-sm font-semibold text-[#0A0A0A]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#EC5200] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => jumpToBriefWithService(activeServiceObj.title)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0A0A0A] hover:bg-[#EC5200] text-white text-xs font-bold transition-colors"
                >
                  <span>Add {activeServiceObj.title} to Brief</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setLookbookFilter(activeServiceObj.title);
                    scrollToSection('concept-lookbook');
                  }}
                  className="text-xs font-bold text-[#EC5200] hover:underline"
                >
                  View {activeServiceObj.title} Samples &rarr;
                </button>
              </div>
            </div>
          </div>

          {/* Exact Centered "LET'S WORK TOGETHER" Button from Screenshot 3 */}
          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={() => scrollToSection('concept-shoot-brief')}
              className="m2-layered-btn-dark inline-flex items-center gap-2.5 px-9 py-4 rounded-xl bg-[#EC5200] hover:bg-[#FF620F] text-white font-display text-xs sm:text-sm font-bold uppercase tracking-[0.16em]"
            >
              <span>LET&rsquo;S WORK TOGETHER</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 4: FILTERABLE CONCEPT SHOOT VISUAL LOOKBOOK (LIGHT + PURE WHITE)
      ===================================================================== */}
      <section
        id="concept-lookbook"
        className="py-20 sm:py-28 bg-neutral-50 border-b border-neutral-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.22em] text-[#EC5200]">
                <ImageIcon className="w-4 h-4" />
                <span>Studio Lookbook &amp; Set Craft</span>
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#0A0A0A] mt-2 leading-tight">
                Recent Concept Shoot Frames
              </h2>
            </div>

            {/* Filter Pills matching the 4 Services */}
            <div className="flex flex-wrap gap-2">
              {[
                'All',
                'Product Concept Shoots',
                'Video Shoots',
                'Ecommerce Shoots',
                'Social Media Shoots'
              ].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setLookbookFilter(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                    lookbookFilter === cat
                      ? 'bg-[#EC5200] text-white shadow-md shadow-[#EC5200]/25'
                      : 'bg-white border border-neutral-200 text-neutral-700 hover:border-[#EC5200]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredLookbook.map((item) => (
              <div
                key={item.id}
                onClick={() => setLightboxItem(item)}
                className="cursor-pointer group rounded-3xl overflow-hidden bg-white border border-neutral-200 hover:border-[#EC5200] shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-64 bg-[#0A0A0A] overflow-hidden">
                    <img
                      src={item.image}
                      onError={(e) => {
                        e.currentTarget.src = item.fallback;
                      }}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/95 text-[#0A0A0A] text-[10px] font-bold uppercase tracking-wider shadow">
                      {item.category}
                    </span>
                    <span className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/65 group-hover:bg-[#EC5200] text-white flex items-center justify-center transition-colors">
                      <Maximize2 className="w-3.5 h-3.5" />
                    </span>
                    <span className="absolute bottom-4 left-4 right-4 text-[11px] font-semibold text-orange-300 truncate">
                      Lighting: {item.lighting}
                    </span>
                  </div>

                  <div className="p-6 space-y-2">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                      {item.ratio}
                    </p>
                    <h3 className="font-display text-xl font-bold text-[#0A0A0A] group-hover:text-[#EC5200] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-neutral-600 leading-relaxed">{item.summary}</p>
                  </div>
                </div>

                <div className="px-6 pb-5 pt-3 border-t border-neutral-100 flex items-center justify-between text-xs font-bold text-[#0A0A0A] group-hover:text-[#EC5200]">
                  <span>Inspect Set Breakdown</span>
                  <Eye className="w-4 h-4" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 5: "LET'S NOT WASTE THE PERFECT SHOT" FULL-WIDTH CTA BANNER
          Directly built from Screenshot 2 (image_4e7fe1.png) adapted to M² Brand Orange
      ===================================================================== */}
      <section className="py-16 sm:py-20 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl bg-gradient-to-br from-[#EC5200] via-[#DF4B00] to-[#B83B00] p-10 sm:p-16 text-center space-y-5 shadow-2xl overflow-hidden">
            {/* Subtle Ambient Light Ring */}
            <div className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-white/10 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-black/20 blur-3xl" />

            <div className="relative z-10 space-y-5 max-w-3xl mx-auto">
              <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight">
                Let&rsquo;s Not Waste The Perfect Shot
              </h2>
              <p className="text-base sm:text-xl text-white/95 font-medium leading-relaxed">
                You&rsquo;ve got the product, the purpose and the passion. We&rsquo;ve got the lens to bring it all to life.
              </p>
              <div className="pt-3">
                <button
                  type="button"
                  onClick={() => scrollToSection('concept-shoot-brief')}
                  className="m2-layered-btn inline-flex items-center gap-2.5 px-10 py-4 rounded-xl bg-white hover:bg-neutral-100 text-[#0A0A0A] font-display text-xs sm:text-sm font-bold uppercase tracking-[0.18em]"
                >
                  <span>LET&rsquo;S TALK</span>
                  <ArrowRight className="w-4 h-4 text-[#EC5200]" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 6: MANDATORY PRODUCTION ARCHITECTURE (PURE WHITE)
      ===================================================================== */}
      <section className="py-20 sm:py-24 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#EC5200]">
              Behind Every Iconic Frame
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0A0A0A] mt-2 leading-tight">
              What Goes Into an Msquaremedia Concept Shoot
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PRODUCTION_PILLARS.map((pillar) => (
              <div
                key={pillar.num}
                className="rounded-3xl bg-neutral-50 border border-neutral-200 hover:border-[#EC5200]/60 p-6 transition-all space-y-3.5"
              >
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-2xl bg-white border border-neutral-200 text-[#EC5200] flex items-center justify-center shadow-sm">
                    {renderIcon(pillar.iconKey, 'w-5 h-5')}
                  </div>
                  <span className="font-display text-xs font-bold text-[#EC5200]">
                    {pillar.num}
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold text-[#0A0A0A]">{pillar.title}</h3>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 7: 5-STEP CONCEPT SHOOT WORKFLOW (OBSIDIAN + PURE WHITE CARDS)
      ===================================================================== */}
      <section className="py-20 bg-[#0A0A0A] text-white border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#EC5200]">
              Frictionless Studio Execution
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2">
              From First Moodboard to Final Retouched Masters
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {SHOOT_WORKFLOW.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl bg-white text-[#0A0A0A] border border-neutral-200 border-t-4 border-t-[#EC5200] p-6 shadow-lg"
              >
                <span className="font-display text-xs font-bold text-[#EC5200]">
                  STEP {item.step}
                </span>
                <h3 className="font-display text-base font-bold text-[#0A0A0A] mt-2">
                  {item.title}
                </h3>
                <p className="text-xs text-neutral-600 mt-2 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 8: CONCEPT SHOOT REQUIREMENT & BOOKING BRIEF (LIGHT + WHITE)
      ===================================================================== */}
      <section
        id="concept-shoot-brief"
        className="py-20 sm:py-28 bg-neutral-50 border-b border-neutral-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Pure White Shoot Planning Desk Card */}
            <div className="lg:col-span-4 rounded-3xl bg-white border border-neutral-200 border-t-4 border-t-[#EC5200] p-7 shadow-lg space-y-6 lg:sticky lg:top-8">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#EC5200]">
                  M² Concept Shoot Desk
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0A0A0A] mt-1 leading-tight">
                  Plan Your Next Brand Shoot
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 mt-2 leading-relaxed">
                  Select your shoot formats and production preferences below. Our creative director will share a custom moodboard direction and shoot plan.
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-neutral-200">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                    Selected Shoot Formats ({selectedShoots.length})
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {selectedShoots.length > 0 ? (
                      selectedShoots.map((s) => (
                        <span
                          key={s}
                          className="px-2.5 py-1 rounded-full bg-[#EC5200] text-white text-[10px] font-bold"
                        >
                          {s}
                        </span>
                      ))
                    ) : (
                      <span className="text-xs text-neutral-400 italic">None selected yet</span>
                    )}
                  </div>
                </div>

                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                    Production Add-Ons ({selectedAddOns.length})
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {selectedAddOns.length > 0 ? (
                      selectedAddOns.map((a) => (
                        <span
                          key={a}
                          className="px-2.5 py-1 rounded-full bg-[#0A0A0A] text-white text-[10px] font-bold"
                        >
                          {a}
                        </span>
                      ))
                    ) : (
                      <span className="text-xs text-neutral-400 italic">Standard studio capture</span>
                    )}
                  </div>
                </div>

                <div className="rounded-2xl bg-neutral-50 border border-neutral-200 p-4 space-y-2 text-xs text-neutral-600">
                  <div className="flex items-center gap-2 font-bold text-[#0A0A0A]">
                    <MapPin className="w-4 h-4 text-[#EC5200] shrink-0" />
                    <span>Ahmedabad Studio + Pan-India Remote Ship-In</span>
                  </div>
                  <div className="flex items-center gap-2 font-bold text-[#0A0A0A]">
                    <Clock className="w-4 h-4 text-[#EC5200] shrink-0" />
                    <span>Concept Deck Shared Within 24–48 Hours</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Pure White Shoot Brief Form */}
            <div className="lg:col-span-8 rounded-3xl bg-white border border-neutral-200 shadow-xl p-6 sm:p-10">
              {briefSubmitted ? (
                <div className="rounded-2xl bg-neutral-50 border border-neutral-200 border-l-4 border-l-[#EC5200] p-7 space-y-4">
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#EC5200]">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Concept Shoot Brief Received</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#0A0A0A]">
                    Our Art Director Will Connect With You Shortly!
                  </h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">
                    Thank you, <strong>{briefForm.fullName || 'Partner'}</strong>. We have logged your concept shoot requirements for{' '}
                    <strong>{briefForm.brandName || 'your brand'}</strong> covering{' '}
                    <strong>{selectedShoots.join(', ')}</strong>. Expect a creative direction call and shoot schedule via WhatsApp or Email.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setBriefSubmitted(false);
                      setBriefForm({
                        fullName: '',
                        brandName: '',
                        email: '',
                        phone: '',
                        locationType: 'Msquaremedia Studio (Product Ship-In / In-House)',
                        skuCount: '5 – 15 Products / Looks',
                        timeline: 'Within 2 – 3 Weeks',
                        notes: ''
                      });
                    }}
                    className="px-6 py-2.5 rounded-full bg-[#EC5200] hover:bg-[#FF620F] text-white text-xs font-bold"
                  >
                    Plan Another Concept Shoot
                  </button>
                </div>
              ) : (
                <form onSubmit={handleBriefSubmit} className="space-y-7">
                  {/* Step 1: Select From the 4 Concept Shoot Services */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-[0.16em] text-[#0A0A0A] mb-3">
                      1. Choose Concept Shoot Services Needed
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {CONCEPT_SHOOT_SERVICES.map((svc) => {
                        const checked = selectedShoots.includes(svc.title);
                        return (
                          <button
                            type="button"
                            key={svc.id}
                            onClick={() => toggleShootService(svc.title)}
                            className={`text-left px-4 py-3.5 rounded-xl border transition-all flex items-center gap-2.5 ${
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
                            <span className="text-xs sm:text-sm font-bold">{svc.title}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Step 2: Production Add-Ons */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-[0.16em] text-[#0A0A0A] mb-3">
                      2. Optional Production Support
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {[
                        'Custom Set & Prop Styling',
                        'Model Casting & HMUA',
                        'Stills + Reels Combo Capture',
                        'Outdoor / Architectural Location'
                      ].map((addon) => {
                        const active = selectedAddOns.includes(addon);
                        return (
                          <button
                            type="button"
                            key={addon}
                            onClick={() => toggleAddOn(addon)}
                            className={`px-4 py-2.5 rounded-full text-xs font-bold transition-all border ${
                              active
                                ? 'bg-[#0A0A0A] text-white border-[#EC5200]'
                                : 'bg-neutral-50 text-neutral-700 border-neutral-200 hover:border-[#EC5200]'
                            }`}
                          >
                            {addon}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Step 3: Contact & Shoot Logistics */}
                  <div className="pt-4 border-t border-neutral-200 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={briefForm.fullName}
                          onChange={(e) =>
                            setBriefForm({ ...briefForm, fullName: e.target.value })
                          }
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
                          value={briefForm.brandName}
                          onChange={(e) =>
                            setBriefForm({ ...briefForm, brandName: e.target.value })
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
                          value={briefForm.email}
                          onChange={(e) => setBriefForm({ ...briefForm, email: e.target.value })}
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
                          value={briefForm.phone}
                          onChange={(e) => setBriefForm({ ...briefForm, phone: e.target.value })}
                          placeholder="+91 00000 00000"
                          className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm focus:outline-none focus:border-[#EC5200]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                          Preferred Shoot Setup
                        </label>
                        <select
                          value={briefForm.locationType}
                          onChange={(e) =>
                            setBriefForm({ ...briefForm, locationType: e.target.value })
                          }
                          className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm focus:outline-none focus:border-[#EC5200]"
                        >
                          <option value="Msquaremedia Studio (Product Ship-In / In-House)">
                            Msquaremedia Studio (Product Ship-In / In-House)
                          </option>
                          <option value="On-Location at Client Showroom / Space">
                            On-Location at Client Showroom / Space
                          </option>
                          <option value="Curated Outdoor / Lifestyle Venue">
                            Curated Outdoor / Lifestyle Venue
                          </option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                          Estimated SKUs / Looks
                        </label>
                        <select
                          value={briefForm.skuCount}
                          onChange={(e) =>
                            setBriefForm({ ...briefForm, skuCount: e.target.value })
                          }
                          className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm focus:outline-none focus:border-[#EC5200]"
                        >
                          <option value="1 – 5 Hero Products / Looks">
                            1 – 5 Hero Products / Looks
                          </option>
                          <option value="5 – 15 Products / Looks">5 – 15 Products / Looks</option>
                          <option value="15 – 40+ Full Catalog / Collection">
                            15 – 40+ Full Catalog / Collection
                          </option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                        Concept Theme, References &amp; Launch Dates
                      </label>
                      <textarea
                        rows={3}
                        value={briefForm.notes}
                        onChange={(e) => setBriefForm({ ...briefForm, notes: e.target.value })}
                        placeholder="Tell us about your products, aesthetic mood (minimalist, bold, heritage, vibrant), or target launch date..."
                        className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm focus:outline-none focus:border-[#EC5200]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 py-4 rounded-full bg-[#EC5200] hover:bg-[#FF620F] text-white text-sm font-bold tracking-wide transition-all shadow-lg shadow-[#EC5200]/25"
                    >
                      <Send className="w-4 h-4" />
                      <span>Send Concept Shoot Requirement</span>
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
              Shoot Logistics &amp; Clarity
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

      {/* =====================================================================
          LOOKBOOK INSPECTION LIGHTBOX MODAL (PURE WHITE)
      ===================================================================== */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="bg-white text-[#0A0A0A] rounded-3xl max-w-2xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-neutral-200 border-t-4 border-t-[#EC5200] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <span className="px-3 py-1 rounded-full bg-[#EC5200] text-white text-[10px] font-bold uppercase tracking-wider">
                  {lightboxItem.category}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0A0A0A] mt-2">
                  {lightboxItem.title}
                </h3>
                <p className="text-xs font-semibold text-neutral-500 mt-0.5">
                  {lightboxItem.lighting} &bull; {lightboxItem.ratio}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                className="w-9 h-9 rounded-full bg-neutral-100 hover:bg-neutral-200 text-[#0A0A0A] flex items-center justify-center shrink-0"
                aria-label="Close Lookbook Lightbox"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="rounded-2xl overflow-hidden bg-[#0A0A0A] h-64 sm:h-80 mb-5">
              <img
                src={lightboxItem.image}
                onError={(e) => {
                  e.currentTarget.src = lightboxItem.fallback;
                }}
                alt={lightboxItem.title}
                className="w-full h-full object-cover"
              />
            </div>

            <p className="text-sm text-neutral-700 leading-relaxed mb-5">{lightboxItem.summary}</p>

            <div className="rounded-2xl bg-neutral-50 border border-neutral-200 border-l-4 border-l-[#EC5200] p-5 mb-6">
              <p className="text-xs font-bold uppercase tracking-wider text-[#EC5200] mb-2.5">
                On-Set Production Breakdown
              </p>
              <ul className="space-y-2">
                {lightboxItem.setNotes.map((note) => (
                  <li
                    key={note}
                    className="flex items-start gap-2 text-xs sm:text-sm font-semibold text-[#0A0A0A]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#EC5200] shrink-0 mt-0.5" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap justify-end gap-3 pt-4 border-t border-neutral-200">
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                className="px-5 py-2.5 rounded-full border border-neutral-300 text-xs font-bold text-[#0A0A0A]"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() =>
                  jumpToBriefWithService(
                    lightboxItem.category,
                    `Interested in a concept shoot inspired by: ${lightboxItem.title} (${lightboxItem.lighting}).`
                  )
                }
                className="px-6 py-2.5 rounded-full bg-[#EC5200] hover:bg-[#FF620F] text-white text-xs font-bold"
              >
                Book Similar Concept Shoot &rarr;
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}