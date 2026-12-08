import React, { useState, useRef } from 'react';
import {
  Sparkles,
  Image as ImageIcon,
  Video,
  Box,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  X,
  Zap,
  ShieldCheck,
  Play,
  MessageSquare,
  Maximize2,
  Wand2,
  Layers,
  Cpu,
  Clock,
  Sliders,
  Check
} from 'lucide-react';

// ============================================================================
// DATA MODELS — MSQUAREMEDIA AI GENERATION SERVICE PAGE (ZERO PRICING)
// ============================================================================

const CORE_AI_SERVICES = [
  {
    id: 'ai-product-image',
    num: '01',
    badge: 'Visual Commerce',
    title: 'AI Product Image Generation',
    tagline: 'Studio-Grade Commercial Product Photography Without Physical Set Bottlenecks.',
    summary:
      'Transform a single clean reference photo of your SKU into an entire library of hyper-realistic editorial, lifestyle, and macro studio visuals. We preserve 100% label typography and packaging fidelity while placing your product inside luxury environments.',
    iconKey: 'image',
    heroImage:
      'images/AiProductGeneration.jpeg',
    fallbackImage:
      'https://placehold.co/900x600/141414/EC5200?text=AI+Product+Image+Generation',
    challenge:
      'Traditional multi-location product shoots require weeks of prop sourcing, set construction, and reshoots every time a new season or campaign angle arrives.',
    m2Solution:
      'Msquaremedia combines proprietary AI lighting synthesis with manual art-director retouching—keeping your exact bottle geometry, texture, and brand logo razor-sharp across every frame.',
    deliverables: [
      'Hyper-Realistic Studio & Editorial Hero Shots',
      'Lifestyle & Contextual Environment Staging',
      '100% Label & Packaging Typography Preservation',
      'Festive & Seasonal Campaign Variations',
      'E-Commerce Marketplace & A+ Catalog Imagery',
      'Multi-Ratio Exports (1:1, 4:5, 9:16, 16:9)'
    ],
    idealFor: ['FMCG & Beverages', 'Skincare & Wellness', 'Jewellery', 'D2C E-Commerce'],
    highlights: [
      { value: '48–72h', label: 'Rapid Visual Turnaround' },
      { value: '100%', label: 'Packaging Fidelity Lock' },
      { value: 'Unlimited', label: 'Creative Set Worlds' }
    ]
  },
  {
    id: 'ai-video-generation',
    num: '02',
    badge: 'Motion & Reels Studio',
    title: 'AI Video Generation',
    tagline: 'Scroll-Stopping AI Commercial Reels & Ad Hooks Built for Watch-Time Retention.',
    summary:
      'Modern algorithms reward visual velocity. Our AI Motion Studio synthesizes cinematic product reveals, dynamic CGI camera glides, surreal transitions, and sound-designed short-form commercials engineered to slash ad CPMs and command feed attention.',
    iconKey: 'video',
    heroImage:
      'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1000&q=80',
    fallbackImage:
      'https://placehold.co/900x600/141414/EC5200?text=AI+Video+Generation',
    challenge:
      'Creative fatigue kills paid ad performance within days, yet shooting new high-budget commercial videos every week is logistically impossible for most brands.',
    m2Solution:
      'We blend generative AI motion models with pro post-production, kinetic typography, and crisp SFX—producing thumb-stopping 3-second visual hooks and full commercial Reels at scale.',
    deliverables: [
      'High-Retention AI Commercial Reels (15s–30s)',
      '3-Second Thumb-Stop Paid Ad Hook Variations',
      'Dynamic Product Morphs & Liquid/Macro CGI',
      'Architectural & Hospitality Fly-Through Synthesis',
      'Pro Color Grading, Sound Design & Voiceovers',
      'Meta Advantage+ & YouTube Shorts Ready Cuts'
    ],
    idealFor: ['Performance Ads', 'Real Estate', 'Hospitality', 'Brand Launches'],
    highlights: [
      { value: '3-Sec', label: 'Thumb-Stop Engineering' },
      { value: 'Lower CPM', label: 'Algorithm-Ready Motion' },
      { value: 'Multi-Hook', label: 'Rapid A/B Ad Variants' }
    ]
  },
  {
    id: 'digital-product-mockup',
    num: '03',
    badge: '3D & Packaging Lab',
    title: 'Digital Product Mockup',
    tagline: 'Photorealistic 3D Packaging, Merchandise & Digital Asset Visualizations.',
    summary:
      'Visualize your product before a single unit leaves the factory floor. We craft ultra-crisp digital mockups for boxes, bottles, pouches, apparel, billboards, and digital interfaces—perfect for pre-launch demand testing, investor pitch decks, and storefronts.',
    iconKey: 'box',
    heroImage:
      'images/Product3dmockup.jpg',
    fallbackImage:
      'https://placehold.co/900x600/141414/EC5200?text=Digital+Product+Mockup',
    challenge:
      'Flat 2D dielines and generic stock mockup templates fail to convey tactile finishes like matte embossing, metallic foil, glass refraction, or real-world shelf presence.',
    m2Solution:
      'Our digital mockup specialists engineer physically accurate materials, studio shadow falloff, and custom camera angles tailored strictly to your SKU dimensions and brand identity.',
    deliverables: [
      'Custom Packaging Mockups (Boxes, Bottles, Pouches)',
      'Tactile Finish Simulation (Foil, Matte, Emboss, Glass)',
      'E-Commerce Multi-Angle SKU Catalog Sets',
      'OOH Billboard, Retail Shelf & Standee Previews',
      'Digital SaaS, App & Device Screen Mockups',
      'High-Resolution Print & Pitch Deck Assets'
    ],
    idealFor: ['New SKU Launches', 'Packaging Rebrands', 'Retail & FMCG', 'Investor Decks'],
    highlights: [
      { value: '4K+', label: 'Print & Web Resolution' },
      { value: 'Pre-Launch', label: 'Validate Before Printing' },
      { value: 'Exact Fit', label: 'Custom SKU Proportions' }
    ]
  }
];

const BEFORE_AFTER_SCENES = [
  {
    id: 'product-image',
    label: 'AI Product Image',
    title: 'Botanical Serum — Raw Desk Photo to Editorial Campaign',
    beforeTag: 'Raw Smartphone Reference',
    afterTag: 'M² AI Studio Synthesis',
    beforeImage:
      'images/beforepic1.jpeg',
    afterImage:
      'images/afterpic1.jpeg',
    specs: 'Sculptural warm rim lighting, botanical shadow projection, glass refraction retouching.'
  },
  {
    id: 'digital-mockup',
    label: 'Digital Product Mockup',
    title: 'Luxury Packaging — Flat Dieline to Photorealistic 3D Mockup',
    beforeTag: 'Flat Brand Concept',
    afterTag: 'M² 4K Tactile Mockup',
    beforeImage:
      'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=1000&q=80',
    afterImage:
      'https://images.unsplash.com/photo-1634942537034-2531766767d1?auto=format&fit=crop&w=1000&q=80',
    specs: 'Micro-grain paper texture, metallic sheen specular highlights, studio depth-of-field.'
  },
  {
    id: 'ai-video',
    label: 'AI Video Generation',
    title: 'Fine Jewellery — Static Catalog Photo to Cinematic AI Reel',
    beforeTag: 'Static Catalog Cutout',
    afterTag: 'M² AI Motion Frame',
    beforeImage:
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1000&q=80',
    afterImage:
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1000&q=80',
    specs: 'Animated caustic diamond sparkles, slow macro dolly glide, warm velvet lighting sweep.'
  }
];

const GALLERY_ITEMS = [
  {
    id: 'g1',
    category: 'AI Product Image',
    industry: 'FMCG & Wellness',
    title: 'Aurelia Amber Glass Hero Suite',
    metric: '4x Faster Campaign Rollout',
    image:
      'images/AiProductGeneration.jpeg',
    brief:
      'Generated 18 cohesive botanical lifestyle and wet-stone studio hero visuals from 3 raw phone snapshots without booking a physical studio.',
    workflow: [
      'SKU silhouette & label typography lock',
      'Custom golden-hour architectural backdrop synthesis',
      'Manual glass highlight & shadow color grading'
    ]
  },
  {
    id: 'g2',
    category: 'AI Video Generation',
    industry: 'Real Estate',
    title: 'Skyline Dusk-to-Dawn AI Reel',
    metric: '64% Avg. Watch-Through Rate',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80',
    brief:
      'Synthesized a seamless 15-second sunset lighting transition across luxury residential facades with kinetic typography and ambient sound design.',
    workflow: [
      'Elevation render depth-map extraction',
      'AI atmospheric lighting & cloud motion pass',
      'Rhythmic edit with 3-second thumb-stop hook'
    ]
  },
  {
    id: 'g3',
    category: 'Digital Product Mockup',
    industry: 'FMCG Packaging',
    title: 'Artisan Roast Matte Pouch Series',
    metric: '12 SKUs Visualized Pre-Print',
    image:
      'images/digitalProductMockup.jpeg',
    brief:
      'Built custom 3D matte-foil standing pouch mockups across 12 flavors for distributor pitch decks and Shopify pre-order launch pages.',
    workflow: [
      'Exact dieline mapping onto 3D pouch mesh',
      'Soft-touch matte & orange foil material shaders',
      'Consistent studio lighting rig across all 12 SKUs'
    ]
  },
  {
    id: 'g4',
    category: 'AI Video Generation',
    industry: 'Jewellery',
    title: 'Zaveri Macro Brilliance Commercial',
    metric: '2.8x Paid Reel Click-Through',
    image:
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=80',
    brief:
      'Turned high-resolution jewellery flat-lays into flowing macro motion Reels with realistic light refractions and bridal mood styling.',
    workflow: [
      'High-res gem detail preservation mask',
      'Controlled camera orbit & silk motion synthesis',
      'Bespoke luxury soundtrack & reel pacing'
    ]
  },
  {
    id: 'g5',
    category: 'AI Product Image',
    industry: 'Hospitality & Dining',
    title: 'Velvet Courtyard Culinary Key Visuals',
    metric: '3.1x Social Save Rate',
    image:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80',
    brief:
      'Produced moody editorial menu visuals and festive dining campaign scenes calibrated to the restaurant’s warm amber palette.',
    workflow: [
      'Signature dish lighting reference capture',
      'Editorial table-scape & ambient candlelight synthesis',
      'Color calibration for Instagram & outdoor banners'
    ]
  },
  {
    id: 'g6',
    category: 'Digital Product Mockup',
    industry: 'D2C Brand Launch',
    title: 'Minimalist Skincare Rigid Box Kit',
    metric: '100% Investor Pitch Ready',
    image:
      'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?auto=format&fit=crop&w=900&q=80',
    brief:
      'Created multi-angle rigid box, dropper bottle, and retail display mockups enabling the brand to secure retail partnerships ahead of manufacturing.',
    workflow: [
      'Structural rigid-box geometry & bevel accuracy',
      'Embossed logo normal-map detailing',
      'Catalog cutouts + editorial lifestyle mockup pair'
    ]
  }
];

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'SKU & Brand Ingestion',
    desc: 'You share raw product photos, dielines, or brand guidelines. We lock your exact colors, proportions, and logo integrity.'
  },
  {
    step: '02',
    title: 'Art Direction & Storyboard',
    desc: 'Our creative directors design lighting moodboards, mockup angles, and 3-second video hooks tailored to your buyer psychology.'
  },
  {
    step: '03',
    title: 'AI Synthesis & 3D Mockup',
    desc: 'We generate high-precision environments, cinematic motion passes, and physically accurate digital mockups in our hybrid studio.'
  },
  {
    step: '04',
    title: 'Human Polish & Retouching',
    desc: 'Zero raw AI artifacts. Senior designers manually refine label sharpness, shadows, skin/glass textures, and sound design.'
  },
  {
    step: '05',
    title: 'Omnichannel Deployment',
    desc: 'Delivered in ready-to-launch formats for Shopify, Amazon A+, Meta/IG Reels, print collateral, and pitch decks.'
  }
];

const COMPARISON_ROWS = [
  {
    dimension: 'Production Velocity',
    traditional: 'Weeks of studio booking, prop sourcing & set builds',
    m2Ai: 'Studio-ready visuals & mockups delivered in days'
  },
  {
    dimension: 'Creative Environments',
    traditional: 'Restricted to physical locations & weather',
    m2Ai: 'Limitless luxury, surreal, or seasonal worlds on demand'
  },
  {
    dimension: 'Ad Hook Testing (CRO)',
    traditional: 'Expensive reshoots for every new creative angle',
    m2Ai: 'Rapid multi-variant hooks to defeat creative fatigue'
  },
  {
    dimension: 'Pre-Launch Mockups',
    traditional: 'Wait for factory print runs before marketing begins',
    m2Ai: 'Photorealistic 3D mockups ready for pre-orders immediately'
  },
  {
    dimension: 'Brand Craftsmanship',
    traditional: 'High quality but rigid & slow to iterate',
    m2Ai: 'Art-directed AI + senior human retouching for 100% fidelity'
  }
];

const FAQ_ITEMS = [
  {
    q: 'Will my actual product packaging and brand text stay 100% accurate in AI Product Image Generation?',
    a: 'Yes. Raw AI tools often distort logos and small packaging text. At Msquaremedia, we never ship raw AI output—we lock your real product geometry and manually composite and retouch your exact label typography so every pixel is sharp and commercially compliant.'
  },
  {
    q: 'Can AI Video Generation be used safely for Meta Ads and Instagram Reels?',
    a: 'Absolutely. Every AI video we produce is engineered specifically around 9:16 vertical retention, clean 3-second visual hooks, smooth frame pacing, and crisp audio mixing so it blends naturally into feeds and performs strongly in Meta Advantage+ campaigns.'
  },
  {
    q: 'What do you need from us to create a Digital Product Mockup?',
    a: 'Simply send us your flat packaging artwork (PDF, AI, or high-res PNG), box or bottle dimensions, and finish notes (such as matte, gloss, or foil). Even if you are still finalizing branding, our Branding Design team can craft the artwork and mockup together.'
  },
  {
    q: 'Do we receive full commercial usage rights for all generated assets?',
    a: 'Yes. All final AI product images, videos, and digital product mockups delivered by Msquaremedia include full commercial rights for your website, e-commerce marketplaces, paid advertising, social media, and print materials.'
  }
];

// ============================================================================
// MAIN APPLICATION — MSQUAREMEDIA AI GENERATION SERVICE PAGE
// ============================================================================

export default function AiGenerationPage() {
  // Navigation & UI States
  const [activeServiceTab, setActiveServiceTab] = useState('ai-product-image');

  // Before/After Interactive Slider State
  const [activeCompareIdx, setActiveCompareIdx] = useState(0);
  const [sliderPos, setSliderPos] = useState(52);
  const compareContainerRef = useRef(null);
  const isDraggingRef = useRef(false);

  // Interactive AI Concept Blueprint Lab State
  const [labService, setLabService] = useState('AI Product Image Generation');
  const [labIndustry, setLabIndustry] = useState('FMCG');
  const [labMood, setLabMood] = useState('Warm Editorial Luxury');
  const [labBrandName, setLabBrandName] = useState('');
  const [generatedBlueprint, setGeneratedBlueprint] = useState({
    title: 'FMCG — AI Product Image Generation',
    mood: 'Warm Editorial Luxury',
    visualDirection:
      'Macro architectural pedestal framed by soft golden-hour sunlight, natural ingredient accents suspended mid-motion, and crisp specular highlights preserving 100% label sharpness.',
    technicalSpec:
      '4K Commercial Retouch Pass • Locked SKU Typography • Multi-Ratio Exports (1:1 Catalog, 4:5 Feed, 9:16 Story)',
    commercialEdge:
      'Replaces multi-week studio shoots with a cohesive seasonal visual campaign ready for Shopify, Amazon A+, and high-CTR Meta Ads.'
  });

  // Showcase Gallery Filter & Lightbox Modal State
  const [galleryFilter, setGalleryFilter] = useState('All');
  const [selectedGalleryItem, setSelectedGalleryItem] = useState(null);

  // FAQ Accordion State
  const [openFaqIdx, setOpenFaqIdx] = useState(0);

  // Consultation Brief Form State
  const [formData, setFormData] = useState({
    name: '',
    brand: '',
    email: '',
    phone: '',
    service: 'AI Product Image Generation',
    brief: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Floating Strategy Desk Drawer State
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    {
      sender: 'bot',
      text: 'Welcome to Msquaremedia AI Studio. Interested in AI Product Image Generation, AI Video Generation, or Digital Product Mockups? Choose a quick prompt below.'
    }
  ]);

  // Smooth Scroll Helper
  const scrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Prefill Consultation Form & Scroll to Brief
  const jumpToBriefWithService = (serviceName, extraNote = '') => {
    setFormData((prev) => ({
      ...prev,
      service: serviceName,
      brief: extraNote ? extraNote : prev.brief
    }));
    setFormSubmitted(false);
    scrollToSection('consultation-brief');
  };

  // Before/After Slider Pointer & Touch Logic
  const updateSliderFromClientX = (clientX) => {
    const container = compareContainerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const rawPct = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(8, Math.min(92, rawPct));
    setSliderPos(Math.round(clamped));
  };

  const handleComparePointerDown = (e) => {
    isDraggingRef.current = true;
    if (e.touches && e.touches[0]) {
      updateSliderFromClientX(e.touches[0].clientX);
    } else {
      updateSliderFromClientX(e.clientX);
    }
  };

  const handleComparePointerMove = (e) => {
    if (!isDraggingRef.current) return;
    if (e.touches && e.touches[0]) {
      updateSliderFromClientX(e.touches[0].clientX);
    } else {
      updateSliderFromClientX(e.clientX);
    }
  };

  const handleComparePointerUp = () => {
    isDraggingRef.current = false;
  };

  // Generate Dynamic Concept Blueprint in Lab
  const handleGenerateBlueprint = () => {
    const brandLabel = labBrandName.trim() ? `${labBrandName.trim()} (${labIndustry})` : labIndustry;

    const directions = {
      'AI Product Image Generation': {
        FMCG: 'Dynamic studio splash of fresh ingredients orbiting your exact packaging on textured stone with sculpted rim lighting.',
        Jewellery: 'Ultra-macro velvet and warm marble editorial set with natural caustic highlights illuminating every facet.',
        Hospitality: 'Moody architectural dining ambiance with sunlit glassware, plated craftsmanship, and refined brand warmth.',
        'Health Sector': 'Pristine clinical minimalism with crisp diffused daylight, frosted glass accents, and reassuring visual purity.',
        'Real Estate': 'Golden-hour architectural lifestyle staging showcasing panoramic interiors with ultra-clean depth and scale.',
        'D2C Cosmetics': 'Sculptural botanical shadows across water-rippled travertine stone highlighting bottle refraction and luxury feel.'
      },
      'AI Video Generation': {
        FMCG: '0–3s Hook: High-speed macro burst of natural elements assembling seamlessly into your product silhouette with crisp SFX.',
        Jewellery: '0–3s Hook: Slow liquid-gold light sweep transitioning into a macro diamond sparkle reveal built for Reels retention.',
        Hospitality: '0–3s Hook: Continuous single-take camera glide from sunlit courtyard entrance into a steaming signature dish reveal.',
        'Health Sector': '0–3s Hook: Smooth 3D visual metaphor translating complex product efficacy into effortless 15-second clarity.',
        'Real Estate': '0–3s Hook: Aerial twilight-to-golden-hour morph seamlessly entering a furnished penthouse terrace.',
        'D2C Cosmetics': '0–3s Hook: Silky macro serum swirl morphing directly into the flagship bottle with rhythmic kinetic callouts.'
      },
      'Digital Product Mockup': {
        FMCG: 'Custom 3D matte pouch & carton family rendered on a calibrated studio grid with authentic crease, foil, and shelf perspective.',
        Jewellery: 'Embossed luxury presentation box and ribbon mockup rendered with velvet interior micro-textures and warm highlights.',
        Hospitality: 'Cohesive suite of menu folios, embossed coasters, takeaway packaging, and signage mockups in real-world lighting.',
        'Health Sector': 'Precision pharmaceutical bottle, blister pack, and outer box mockup set adhering strictly to clean typographic legibility.',
        'Real Estate': 'Hardcover architectural coffee-table brochure, OOH hoarding billboard, and interactive tablet presentation mockups.',
        'D2C Cosmetics': 'Multi-angle rigid box + frosted glass dropper mockup suite with specular reflections ready for Shopify & investor decks.'
      }
    };

    const specs = {
      'AI Product Image Generation':
        '4K Studio Resolution • 100% Label Typography Lock • Catalog + Lifestyle Pair Exports',
      'AI Video Generation':
        '9:16 Vertical Reels + 1:1 Ad Cuts • Pro Sound Design & Color Grade • 3 Hook Variants',
      'Digital Product Mockup':
        'Physically Accurate 3D Shaders • Foil/Emboss/Glass Materials • Print & Web Deliverables'
    };

    const edges = {
      'AI Product Image Generation':
        'Launch seasonal and performance-ready visual suites in days while maintaining luxury studio art direction.',
      'AI Video Generation':
        'Defeat paid-social creative fatigue with weekly scroll-stopping motion assets built to lower CPMs.',
      'Digital Product Mockup':
        'Validate SKU appeal, pitch distributors, and launch pre-order landing pages before physical manufacturing finishes.'
    };

    setGeneratedBlueprint({
      title: `${brandLabel} — ${labService}`,
      mood: labMood,
      visualDirection:
        (directions[labService] && directions[labService][labIndustry]) ||
        directions['AI Product Image Generation'].FMCG,
      technicalSpec: specs[labService] || specs['AI Product Image Generation'],
      commercialEdge: edges[labService] || edges['AI Product Image Generation']
    });
  };

  // Handle Contact Brief Submission
  const handleBriefSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
    setFormData({
      name: '',
      brand: '',
      email: '',
      phone: '',
      service: 'AI Product Image Generation',
      brief: ''
    });
  };

  // Handle Quick Chat Prompt
  const handleQuickChat = (topic) => {
    setChatMessages((prev) => [
      ...prev,
      { sender: 'user', text: topic },
      {
        sender: 'bot',
        text: `Our AI Creative Directors can craft a tailored ${topic} workflow for your SKUs. Tap below to pre-fill your project brief directly.`
      }
    ]);
    setFormData((prev) => ({
      ...prev,
      service: topic,
      brief: `Interested in ${topic} for our upcoming campaign.`
    }));
  };

  const activeServiceObj =
    CORE_AI_SERVICES.find((s) => s.id === activeServiceTab) || CORE_AI_SERVICES[0];
  const activeCompareObj = BEFORE_AFTER_SCENES[activeCompareIdx];
  const filteredGallery =
    galleryFilter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === galleryFilter);

  const renderServiceIcon = (key, className = 'w-5 h-5') => {
    if (key === 'image') return <ImageIcon className={className} />;
    if (key === 'video') return <Video className={className} />;
    return <Box className={className} />;
  };

  return (
    <div
      className="min-h-screen bg-white text-[#0A0A0A] antialiased selection:bg-[#EC5200] selection:text-white overflow-x-hidden"
      style={{ fontFamily: "'Inter', system-ui, -apple-system, sans-serif" }}
    >
      {/* Inline Keyframes & Typography Polish */}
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
          animation: m2Marquee 30s linear infinite;
        }
        .m2-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>

      {/* =====================================================================
          SECTION 1: EXECUTIVE UPPER HERO (DARK OBSIDIAN + ORANGE GLOW + PURE WHITE CARD)
      ===================================================================== */}
      <section
        id="hero"
        className="relative overflow-hidden bg-[#0A0A0A] border-b border-neutral-800"
      >
        {/* Signature Brand Orange Ambient Atmosphere */}
        <div className="pointer-events-none absolute -top-24 right-0 w-[560px] h-[560px] rounded-full bg-[#EC5200]/25 blur-[130px]" />
        <div className="pointer-events-none absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#EC5200] via-orange-400 to-[#EC5200]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Executive Copy */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#EC5200]/45 bg-[#EC5200]/15 text-[#EC5200] text-[11px] font-bold uppercase tracking-[0.18em]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>M² Next-Gen Creative Synthesis</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.06]">
                AI Generation Built for <span className="text-[#EC5200]">Commercial Dominance.</span>
              </h1>

              <p className="text-base sm:text-lg text-neutral-300 max-w-2xl leading-relaxed">
                Replace slow studio bottlenecks with art-directed creative velocity. Msquaremedia delivers hyper-realistic{' '}
                <strong className="text-white">AI Product Image Generation</strong>, scroll-stopping{' '}
                <strong className="text-white">AI Video Generation</strong>, and 4K{' '}
                <strong className="text-white">Digital Product Mockups</strong> engineered to convert.
              </p>

              <div className="flex flex-wrap gap-3.5 pt-2">
                <button
                  onClick={() => scrollToSection('consultation-brief')}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#EC5200] hover:bg-[#FF620F] text-white text-xs sm:text-sm font-bold tracking-wide transition-all shadow-lg shadow-[#EC5200]/30"
                >
                  <span>Initiate AI Creative Brief</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => scrollToSection('before-after')}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white hover:bg-neutral-100 text-[#0A0A0A] text-xs sm:text-sm font-bold tracking-wide transition-all"
                >
                  <Sliders className="w-4 h-4 text-[#EC5200]" />
                  <span>Inspect Before / After Lab</span>
                </button>
              </div>

              {/* Hero Metrics Strip */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10 max-w-xl">
                <div>
                  <p className="font-display text-2xl sm:text-3xl font-bold text-white">3 Pillars</p>
                  <p className="text-[11px] uppercase tracking-wider text-[#A3A3A3] mt-0.5">
                    Image, Video &amp; Mockup
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl sm:text-3xl font-bold text-[#EC5200]">100%</p>
                  <p className="text-[11px] uppercase tracking-wider text-[#A3A3A3] mt-0.5">
                    SKU Label Fidelity
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl sm:text-3xl font-bold text-white">4K+ Ready</p>
                  <p className="text-[11px] uppercase tracking-wider text-[#A3A3A3] mt-0.5">
                    Web, Ads &amp; Print
                  </p>
                </div>
              </div>
            </div>

            {/* Right Signature Pure White Interactive Service Switcher Card */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl bg-white text-[#0A0A0A] border border-neutral-200 p-7 sm:p-8 shadow-2xl">
                <div className="flex items-center justify-between mb-6 pb-5 border-b border-neutral-200">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[#EC5200] font-bold">
                      M² AI Service Suite
                    </p>
                    <h2 className="font-display text-xl font-bold text-[#0A0A0A] mt-1">
                      Three Core AI Capabilities
                    </h2>
                  </div>
                  <div className="relative w-14 h-14 flex items-center justify-center shrink-0">
                    <svg className="w-14 h-14 m2-spin-slow text-[#EC5200]" viewBox="0 0 100 100">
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
                    <span className="absolute font-display text-sm font-bold text-[#0A0A0A]">
                      M<sup className="text-[#EC5200]">2</sup>
                    </span>
                  </div>
                </div>

                <div className="space-y-3">
                  {CORE_AI_SERVICES.map((svc) => (
                    <button
                      key={svc.id}
                      onClick={() => {
                        setActiveServiceTab(svc.id);
                        scrollToSection('core-services');
                      }}
                      className="w-full group flex items-center justify-between p-4 rounded-2xl bg-neutral-50 hover:bg-orange-50 border border-neutral-200 hover:border-[#EC5200]/60 transition-all text-left"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div className="w-10 h-10 rounded-xl bg-white border border-neutral-200 group-hover:bg-[#EC5200] group-hover:text-white group-hover:border-[#EC5200] flex items-center justify-center text-[#EC5200] transition-colors shrink-0 shadow-sm">
                          {renderServiceIcon(svc.iconKey, 'w-5 h-5')}
                        </div>
                        <div className="min-w-0">
                          <span className="text-[10px] uppercase tracking-widest text-[#EC5200] font-bold block">
                            Capability {svc.num}
                          </span>
                          <span className="text-sm font-bold text-[#0A0A0A] block truncate">
                            {svc.title}
                          </span>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-neutral-400 group-hover:text-[#EC5200] group-hover:translate-x-1 transition-all shrink-0" />
                    </button>
                  ))}
                </div>

                <div className="mt-5 pt-4 border-t border-neutral-200 flex items-center justify-between text-xs text-neutral-500">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#0A0A0A]">
                    <ShieldCheck className="w-4 h-4 text-[#EC5200]" />
                    Art-Directed + Human Retouched
                  </span>
                  <button
                    onClick={() => scrollToSection('ai-lab')}
                    className="text-[#EC5200] font-bold hover:underline"
                  >
                    Try Simulator &rarr;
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
          <span>AI Product Image Generation</span>
          <span>&bull;</span>
          <span>AI Video Generation</span>
          <span>&bull;</span>
          <span>Digital Product Mockup</span>
          <span>&bull;</span>
          <span>3D Packaging Shaders</span>
          <span>&bull;</span>
          <span>Scroll-Stopping AI Reels</span>
          <span>&bull;</span>
          <span>100% Label Fidelity</span>
          <span>&bull;</span>
          <span>AI Product Image Generation</span>
          <span>&bull;</span>
          <span>AI Video Generation</span>
          <span>&bull;</span>
          <span>Digital Product Mockup</span>
          <span>&bull;</span>
          <span>3D Packaging Shaders</span>
          <span>&bull;</span>
          <span>Scroll-Stopping AI Reels</span>
          <span>&bull;</span>
          <span>100% Label Fidelity</span>
          <span>&bull;</span>
        </div>
      </div>

      {/* =====================================================================
          SECTION 2: THE 3 CORE AI GENERATION SERVICES (CRISP PURE WHITE)
      ===================================================================== */}
      <section id="core-services" className="py-20 sm:py-28 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.22em] text-[#EC5200] mb-3">
                Core AI Offerings
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0A0A0A] leading-tight">
                Three Specialized AI Engines Under One Roof.
              </h2>
            </div>
            <p className="text-sm sm:text-base text-neutral-600 max-w-md leading-relaxed">
              Explore each pillar below to inspect our exact deliverables, creative safeguards, and how we elevate your visual identity.
            </p>
          </div>

          {/* Interactive Pillar Selector Tabs */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
            {CORE_AI_SERVICES.map((svc) => {
              const isSelected = activeServiceTab === svc.id;
              return (
                <button
                  key={svc.id}
                  onClick={() => setActiveServiceTab(svc.id)}
                  className={`text-left rounded-2xl p-6 transition-all border-2 flex flex-col justify-between ${
                    isSelected
                      ? 'bg-orange-50/70 border-[#EC5200] shadow-lg shadow-[#EC5200]/10'
                      : 'bg-white border-neutral-200 hover:border-[#EC5200]/50 shadow-sm'
                  }`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center ${
                        isSelected
                          ? 'bg-[#EC5200] text-white'
                          : 'bg-neutral-100 text-[#0A0A0A]'
                      }`}
                    >
                      {renderServiceIcon(svc.iconKey, 'w-5 h-5')}
                    </div>
                    <span
                      className={`font-display text-xs font-bold px-2.5 py-1 rounded-full ${
                        isSelected
                          ? 'bg-[#EC5200] text-white'
                          : 'bg-neutral-100 text-neutral-500'
                      }`}
                    >
                      {svc.num} // {svc.badge}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#0A0A0A]">
                      {svc.title}
                    </h3>
                    <p className="text-xs text-neutral-600 mt-1.5 leading-relaxed line-clamp-2">
                      {svc.tagline}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Service Deep-Dive Spotlight Panel (Pure White + Orange Accent) */}
          <div className="rounded-3xl bg-white border border-neutral-200 shadow-xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Visual Column */}
              <div className="lg:col-span-5 relative min-h-[300px] bg-[#0A0A0A] overflow-hidden">
                <img
                  src={activeServiceObj.heroImage}
                  onError={(e) => {
                    e.currentTarget.src = activeServiceObj.fallbackImage;
                  }}
                  alt={activeServiceObj.title}
                  className="w-full h-full object-cover opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                <div className="absolute top-5 left-5">
                  <span className="px-3.5 py-1.5 rounded-full bg-[#EC5200] text-white text-[11px] font-bold uppercase tracking-wider shadow">
                    Service {activeServiceObj.num} &bull; {activeServiceObj.badge}
                  </span>
                </div>
                <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
                  <p className="font-editorial italic text-base sm:text-lg text-orange-300">
                    {activeServiceObj.tagline}
                  </p>
                  <div className="grid grid-cols-3 gap-2 pt-3 border-t border-white/15">
                    {activeServiceObj.highlights.map((h) => (
                      <div key={h.label}>
                        <p className="font-display text-lg sm:text-xl font-bold text-white">
                          {h.value}
                        </p>
                        <p className="text-[10px] uppercase tracking-wider text-neutral-300">
                          {h.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Detail Copy & Deliverables Column */}
              <div className="lg:col-span-7 p-7 sm:p-10 space-y-7">
                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0A0A0A]">
                    {activeServiceObj.title}
                  </h3>
                  <p className="text-sm sm:text-base text-neutral-600 mt-3 leading-relaxed">
                    {activeServiceObj.summary}
                  </p>
                </div>

                {/* Challenge vs M2 Standard */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-neutral-50 border border-neutral-200 p-5">
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400">
                      Traditional Bottleneck
                    </p>
                    <p className="text-xs sm:text-sm text-neutral-700 mt-2 leading-relaxed">
                      {activeServiceObj.challenge}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-white border-2 border-[#EC5200]/45 p-5 shadow-sm">
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#EC5200]">
                      The Msquaremedia Standard
                    </p>
                    <p className="text-xs sm:text-sm text-neutral-700 mt-2 leading-relaxed">
                      {activeServiceObj.m2Solution}
                    </p>
                  </div>
                </div>

                {/* Deliverables Checklist */}
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0A0A0A] mb-3">
                    Exact Deliverables Included
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {activeServiceObj.deliverables.map((item) => (
                      <div
                        key={item}
                        className="flex items-start gap-2.5 text-xs sm:text-sm font-medium text-neutral-800 bg-neutral-50 border border-neutral-200/80 rounded-xl px-3.5 py-2.5"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#EC5200] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Ideal Sectors & CTA */}
                <div className="pt-4 border-t border-neutral-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-1.5">
                    {activeServiceObj.idealFor.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-full bg-neutral-100 text-neutral-700 text-[11px] font-semibold"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <button
                    onClick={() => jumpToBriefWithService(activeServiceObj.title)}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#EC5200] hover:bg-[#FF620F] text-white text-xs font-bold transition-all shadow-md shadow-[#EC5200]/25 shrink-0"
                  >
                    <span>Request {activeServiceObj.title}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 3: INTERACTIVE BEFORE / AFTER VISUAL LAB (OBSIDIAN + WHITE CARD)
      ===================================================================== */}
      <section
        id="before-after"
        className="py-20 sm:py-28 bg-[#0A0A0A] text-white border-b border-neutral-800"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Copy & Scene Switcher */}
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#EC5200]">
                Interactive Visual Proof
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold leading-tight">
                Slide to Inspect the M² AI Transformation.
              </h2>
              <p className="text-sm sm:text-base text-[#A3A3A3] leading-relaxed">
                Drag the divider left or right to compare raw client references against our art-directed AI Product Images, Digital Mockups, and AI Video frames.
              </p>

              {/* Scene Selector Buttons */}
              <div className="space-y-2.5 pt-2">
                {BEFORE_AFTER_SCENES.map((scene, idx) => (
                  <button
                    key={scene.id}
                    onClick={() => {
                      setActiveCompareIdx(idx);
                      setSliderPos(52);
                    }}
                    className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center justify-between ${
                      activeCompareIdx === idx
                        ? 'bg-white text-[#0A0A0A] border-[#EC5200] shadow-lg'
                        : 'bg-white/5 text-white border-white/10 hover:border-[#EC5200]/60'
                    }`}
                  >
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-[#EC5200] block">
                        0{idx + 1} // {scene.label}
                      </span>
                      <span className="text-sm font-bold block mt-0.5">{scene.title}</span>
                    </div>
                    <ArrowRight
                      className={`w-4 h-4 shrink-0 ${
                        activeCompareIdx === idx ? 'text-[#EC5200]' : 'text-neutral-500'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Right Crisp White Frame Containing Interactive Comparison Slider */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl bg-white text-[#0A0A0A] p-4 sm:p-5 shadow-2xl border border-neutral-200">
                <div
                  ref={compareContainerRef}
                  onMouseDown={handleComparePointerDown}
                  onMouseMove={handleComparePointerMove}
                  onMouseUp={handleComparePointerUp}
                  onMouseLeave={handleComparePointerUp}
                  onTouchStart={handleComparePointerDown}
                  onTouchMove={handleComparePointerMove}
                  onTouchEnd={handleComparePointerUp}
                  className="relative h-72 sm:h-[420px] rounded-2xl overflow-hidden select-none cursor-ew-resize bg-[#0A0A0A]"
                >
                  {/* AFTER IMAGE (Full Layer) */}
                  <img
                    src={activeCompareObj.afterImage}
                    alt={activeCompareObj.afterTag}
                    draggable={false}
                    className="absolute inset-0 w-full h-full object-cover"
                  />

                  {/* BEFORE IMAGE (Clipped Layer) */}
                  <div
                    className="absolute inset-0 overflow-hidden"
                    style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                  >
                    <img
                      src={activeCompareObj.beforeImage}
                      alt={activeCompareObj.beforeTag}
                      draggable={false}
                      className="w-full h-full object-cover grayscale contrast-90 brightness-90"
                    />
                  </div>

                  {/* Labels */}
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/80 text-white text-[10px] font-bold uppercase tracking-wider pointer-events-none">
                    {activeCompareObj.beforeTag}
                  </span>
                  <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-[#EC5200] text-white text-[10px] font-bold uppercase tracking-wider pointer-events-none shadow">
                    {activeCompareObj.afterTag}
                  </span>

                  {/* Vertical Orange Handle Line */}
                  <div
                    className="absolute top-0 bottom-0 w-0.5 bg-[#EC5200] shadow-lg pointer-events-none"
                    style={{ left: `${sliderPos}%` }}
                  >
                    <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#EC5200] text-white border-2 border-white shadow-xl flex items-center justify-center">
                      <Sliders className="w-4 h-4" />
                    </div>
                  </div>
                </div>

                {/* Slider Control & Spec Readout */}
                <div className="pt-4 px-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <p className="text-xs text-neutral-600 leading-relaxed">
                    <strong className="text-[#0A0A0A]">Studio Pass:</strong>{' '}
                    {activeCompareObj.specs}
                  </p>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-[10px] font-bold uppercase text-neutral-400">Drag</span>
                    <input
                      type="range"
                      min="8"
                      max="92"
                      value={sliderPos}
                      onChange={(e) => setSliderPos(Number(e.target.value))}
                      aria-label="Comparison Slider"
                      className="w-28 accent-[#EC5200] cursor-pointer"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 4: INTERACTIVE M² AI CREATIVE CONCEPT SIMULATOR (PURE WHITE CARD)
      ===================================================================== */}
      <section id="ai-lab" className="py-20 sm:py-24 bg-neutral-50 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white text-[#0A0A0A] p-7 sm:p-11 border-2 border-[#EC5200]/45 shadow-xl">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#EC5200]">
                  <Wand2 className="w-4 h-4" />
                  <span>Interactive Art-Direction Simulator</span>
                </span>
                <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#0A0A0A] mt-2">
                  Build Your AI Creative Blueprint in Seconds
                </h2>
                <p className="text-sm text-neutral-600 mt-2 max-w-2xl">
                  Choose your AI service, target industry, and aesthetic mood to preview how Msquaremedia architects your visual campaign.
                </p>
              </div>
            </div>

            {/* Simulator Inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-neutral-500 font-bold mb-1.5">
                  AI Service Pillar
                </label>
                <select
                  value={labService}
                  onChange={(e) => setLabService(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm text-[#0A0A0A] focus:outline-none focus:border-[#EC5200]"
                >
                  <option value="AI Product Image Generation">AI Product Image Generation</option>
                  <option value="AI Video Generation">AI Video Generation</option>
                  <option value="Digital Product Mockup">Digital Product Mockup</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-neutral-500 font-bold mb-1.5">
                  Industry Vertical
                </label>
                <select
                  value={labIndustry}
                  onChange={(e) => setLabIndustry(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm text-[#0A0A0A] focus:outline-none focus:border-[#EC5200]"
                >
                  <option value="FMCG">FMCG &amp; Consumer Goods</option>
                  <option value="Jewellery">Fine Jewellery</option>
                  <option value="Hospitality">Hospitality &amp; Dining</option>
                  <option value="Health Sector">Health &amp; Wellness</option>
                  <option value="Real Estate">Luxury Real Estate</option>
                  <option value="D2C Cosmetics">D2C Skincare &amp; Cosmetics</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-neutral-500 font-bold mb-1.5">
                  Visual Mood &amp; Lighting
                </label>
                <select
                  value={labMood}
                  onChange={(e) => setLabMood(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm text-[#0A0A0A] focus:outline-none focus:border-[#EC5200]"
                >
                  <option value="Warm Editorial Luxury">Warm Editorial Luxury</option>
                  <option value="High-Contrast Studio Minimal">High-Contrast Studio Minimal</option>
                  <option value="Vibrant Festive Campaign">Vibrant Festive Campaign</option>
                  <option value="Architectural Daylight">Architectural Daylight</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-neutral-500 font-bold mb-1.5">
                  Brand Name (Optional)
                </label>
                <input
                  type="text"
                  value={labBrandName}
                  onChange={(e) => setLabBrandName(e.target.value)}
                  placeholder="e.g. Aurelia, Zaveri..."
                  className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm text-[#0A0A0A] focus:outline-none focus:border-[#EC5200]"
                />
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                onClick={handleGenerateBlueprint}
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#EC5200] hover:bg-[#FF620F] text-white text-xs sm:text-sm font-bold transition-all shadow-md shadow-[#EC5200]/25"
              >
                <Cpu className="w-4 h-4" />
                <span>Generate Production Blueprint</span>
              </button>
              <button
                onClick={() =>
                  jumpToBriefWithService(
                    labService,
                    `Generated AI Blueprint Request:\nService: ${labService}\nSector: ${labIndustry}\nMood: ${labMood}\nConcept: ${generatedBlueprint.visualDirection}`
                  )
                }
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-neutral-300 hover:border-[#EC5200] text-[#0A0A0A] hover:text-[#EC5200] text-xs sm:text-sm font-bold transition-colors"
              >
                <span>Send Blueprint to Strategy Desk</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Output Blueprint Box */}
            <div className="mt-7 rounded-2xl bg-neutral-50 border border-neutral-200 border-l-4 border-l-[#EC5200] p-6 sm:p-7 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#EC5200]">
                  Art Direction Output Sheet
                </span>
                <span className="px-3 py-1 rounded-full bg-white border border-neutral-200 text-[11px] font-semibold text-neutral-700">
                  Mood: {generatedBlueprint.mood}
                </span>
              </div>
              <h3 className="font-display text-xl font-bold text-[#0A0A0A]">
                {generatedBlueprint.title}
              </h3>
              <p className="text-sm text-neutral-700 leading-relaxed">
                <strong className="text-[#0A0A0A]">Creative Direction:</strong>{' '}
                {generatedBlueprint.visualDirection}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                <div className="rounded-xl bg-white border border-neutral-200 p-4">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#EC5200]">
                    Technical Specifications
                  </p>
                  <p className="text-xs text-neutral-700 mt-1 leading-relaxed">
                    {generatedBlueprint.technicalSpec}
                  </p>
                </div>
                <div className="rounded-xl bg-white border border-neutral-200 p-4">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#EC5200]">
                    Commercial Impact
                  </p>
                  <p className="text-xs text-neutral-700 mt-1 leading-relaxed">
                    {generatedBlueprint.commercialEdge}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 5: FILTERABLE AI VISUAL SHOWCASE GALLERY (PURE WHITE)
      ===================================================================== */}
      <section id="showcase-gallery" className="py-20 sm:py-28 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#EC5200]">
                Studio Output Showcase
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0A0A0A] mt-2">
                Selected AI Generation &amp; Mockup Work
              </h2>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {['All', 'AI Product Image', 'AI Video Generation', 'Digital Product Mockup'].map(
                (cat) => (
                  <button
                    key={cat}
                    onClick={() => setGalleryFilter(cat)}
                    className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                      galleryFilter === cat
                        ? 'bg-[#EC5200] text-white shadow-md shadow-[#EC5200]/25'
                        : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                    }`}
                  >
                    {cat}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredGallery.map((item) => (
              <div
                key={item.id}
                onClick={() => setSelectedGalleryItem(item)}
                className="cursor-pointer group rounded-3xl overflow-hidden bg-white border border-neutral-200 hover:border-[#EC5200]/60 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                <div className="relative h-60 bg-[#0A0A0A] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/95 text-[#0A0A0A] text-[10px] font-bold uppercase tracking-wider shadow-sm">
                    {item.category}
                  </span>
                  {item.category === 'AI Video Generation' && (
                    <span className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#EC5200] text-white flex items-center justify-center shadow-lg">
                      <Play className="w-4 h-4 fill-white" />
                    </span>
                  )}
                  <span className="absolute bottom-4 left-4 px-3 py-1 rounded-full bg-[#EC5200] text-white text-xs font-bold">
                    {item.metric}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-neutral-400">
                      {item.industry}
                    </p>
                    <h3 className="font-display text-xl font-bold text-[#0A0A0A] mt-1 group-hover:text-[#EC5200] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-neutral-600 mt-2 leading-relaxed">{item.brief}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-neutral-100 flex items-center justify-between text-xs font-bold text-[#0A0A0A] group-hover:text-[#EC5200]">
                    <span>Inspect Production Workflow</span>
                    <Maximize2 className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 6: TRADITIONAL SHOOT VS M² HYBRID AI STUDIO (LIGHT + WHITE TABLE)
      ===================================================================== */}
      <section className="py-20 bg-neutral-50 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#EC5200]">
              The Operational Edge
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0A0A0A] mt-2">
              Why High-Growth Brands Upgrade to M² AI Studio
            </h2>
          </div>

          <div className="rounded-3xl bg-white border border-neutral-200 shadow-md overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-neutral-200 bg-neutral-50">
                    <th className="py-4 px-6 text-xs font-bold uppercase tracking-wider text-neutral-500">
                      Capability Dimension
                    </th>
                    <th className="py-4 px-6 text-xs font-bold uppercase tracking-wider text-neutral-500">
                      Traditional Shoot Only
                    </th>
                    <th className="py-4 px-6 text-xs font-bold uppercase tracking-wider text-[#EC5200]">
                      Msquaremedia AI Generation Lab
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200 text-sm">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.dimension} className="hover:bg-orange-50/30 transition-colors">
                      <td className="py-4 px-6 font-display font-bold text-[#0A0A0A]">
                        {row.dimension}
                      </td>
                      <td className="py-4 px-6 text-neutral-500">{row.traditional}</td>
                      <td className="py-4 px-6 font-semibold text-[#0A0A0A]">
                        <span className="inline-flex items-start gap-2">
                          <Check className="w-4 h-4 text-[#EC5200] shrink-0 mt-0.5" />
                          <span>{row.m2Ai}</span>
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 7: 5-STEP AI PRODUCTION WORKFLOW (OBSIDIAN + PURE WHITE STEP CARDS)
      ===================================================================== */}
      <section id="workflow" className="py-20 sm:py-24 bg-[#0A0A0A] text-white border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#EC5200]">
              Execution Blueprint
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2">
              From Raw Product Reference to Launch-Ready Assets
            </h2>
            <p className="text-sm text-[#A3A3A3] mt-3 leading-relaxed">
              Every project pairs advanced generative AI with strict human creative direction—ensuring commercial accuracy and brand consistency.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {WORKFLOW_STEPS.map((item) => (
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
                  <p className="text-xs text-neutral-600 mt-2.5 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 8: AI GENERATION FAQ ACCORDION (LIGHT CANVAS + PURE WHITE CARDS)
      ===================================================================== */}
      <section id="faq" className="py-20 bg-neutral-50 border-b border-neutral-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#EC5200]">
              Clarity &amp; Standards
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
          SECTION 9: DEDICATED AI PROJECT CONSULTATION BRIEF (PURE WHITE)
      ===================================================================== */}
      <section id="consultation-brief" className="py-20 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left Pure White Brand Strategy Desk Card */}
            <div className="lg:col-span-5 rounded-3xl bg-white text-[#0A0A0A] p-8 sm:p-10 flex flex-col justify-between space-y-8 border border-neutral-200 border-t-4 border-t-[#EC5200] shadow-lg">
              <div className="space-y-4">
                <span className="inline-block px-3 py-1 rounded-full bg-[#EC5200] text-white text-[10px] font-bold uppercase tracking-widest">
                  M² AI Studio Desk
                </span>
                <h2 className="font-display text-3xl font-bold text-[#0A0A0A] leading-tight">
                  Stop Competing.<br />
                  Start <span className="text-[#EC5200]">Dominating.</span>
                </h2>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  Share your product category, number of SKUs, or upcoming campaign timeline. Our AI Creative Directors in Ahmedabad will review your assets and propose a custom visual execution roadmap.
                </p>
              </div>

              <div className="space-y-4 pt-6 border-t border-neutral-200">
                <div className="flex items-start gap-3">
                  <Zap className="w-5 h-5 text-[#EC5200] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold text-[#0A0A0A]">Fast Sample Concepting</p>
                    <p className="text-xs text-neutral-500">
                      Art-directed moodboards aligned with your brand guidelines.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Layers className="w-5 h-5 text-[#EC5200] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold text-[#0A0A0A]">Full Commercial Rights</p>
                    <p className="text-xs text-neutral-500">
                      Ready for Shopify, Amazon, Meta Ads, Reels &amp; Print.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#EC5200] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold text-[#0A0A0A]">Ahmedabad Studio HQ</p>
                    <p className="text-xs text-neutral-500">hello@msquaremedia.co &bull; www.msquaremedia.co</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Pure White Consultation Brief Form */}
            <div className="lg:col-span-7 rounded-3xl bg-white border border-neutral-200 shadow-lg p-7 sm:p-10">
              <h3 className="font-display text-2xl font-bold text-[#0A0A0A] mb-6">
                Initiate Your AI Generation Brief
              </h3>
              <form onSubmit={handleBriefSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your full name"
                      className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm text-[#0A0A0A] focus:outline-none focus:border-[#EC5200]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                      Brand / Company *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.brand}
                      onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                      placeholder="Brand name"
                      className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm text-[#0A0A0A] focus:outline-none focus:border-[#EC5200]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                      Work Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@brand.com"
                      className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm text-[#0A0A0A] focus:outline-none focus:border-[#EC5200]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 00000 00000"
                      className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm text-[#0A0A0A] focus:outline-none focus:border-[#EC5200]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                    Selected AI Service
                  </label>
                  <select
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm text-[#0A0A0A] focus:outline-none focus:border-[#EC5200]"
                  >
                    <option value="AI Product Image Generation">AI Product Image Generation</option>
                    <option value="AI Video Generation">AI Video Generation</option>
                    <option value="Digital Product Mockup">Digital Product Mockup</option>
                    <option value="Complete AI Visual Suite (All 3)">
                      Complete AI Visual Suite (Image + Video + Mockup)
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                    Project Context &amp; SKU Details
                  </label>
                  <textarea
                    rows={4}
                    value={formData.brief}
                    onChange={(e) => setFormData({ ...formData, brief: e.target.value })}
                    placeholder="Share your product type, number of SKUs, website/Instagram link, and campaign goals..."
                    className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm text-[#0A0A0A] focus:outline-none focus:border-[#EC5200]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-[#EC5200] hover:bg-[#FF620F] text-white text-sm font-bold tracking-wide transition-all shadow-lg shadow-[#EC5200]/25"
                >
                  Submit AI Creative Brief &rarr;
                </button>
              </form>

              {formSubmitted && (
                <div className="mt-6 rounded-2xl bg-neutral-50 border border-neutral-200 border-l-4 border-l-[#EC5200] p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#EC5200]">
                    Brief Logged Successfully
                  </p>
                  <h4 className="font-display text-base font-bold text-[#0A0A0A] mt-1">
                    Thank You for Connecting with Msquaremedia AI Studio.
                  </h4>
                  <p className="text-xs text-neutral-600 mt-1">
                    Our creative director will review your SKU requirements and respond shortly via email or WhatsApp.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          GALLERY LIGHTBOX MODAL (PURE WHITE)
      ===================================================================== */}
      {selectedGalleryItem && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedGalleryItem(null)}
        >
          <div
            className="bg-white text-[#0A0A0A] rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-neutral-200 p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <span className="px-3 py-1 rounded-full bg-[#EC5200] text-white text-[10px] font-bold uppercase tracking-wider">
                  {selectedGalleryItem.category}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0A0A0A] mt-2">
                  {selectedGalleryItem.title}
                </h3>
                <p className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mt-0.5">
                  {selectedGalleryItem.industry} &bull; {selectedGalleryItem.metric}
                </p>
              </div>
              <button
                onClick={() => setSelectedGalleryItem(null)}
                className="w-9 h-9 rounded-full bg-neutral-100 hover:bg-neutral-200 text-[#0A0A0A] flex items-center justify-center shrink-0"
                aria-label="Close Modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <img
              src={selectedGalleryItem.image}
              alt={selectedGalleryItem.title}
              className="w-full h-60 object-cover rounded-2xl mb-6"
            />

            <p className="text-sm text-neutral-700 leading-relaxed mb-5">
              {selectedGalleryItem.brief}
            </p>

            <div className="rounded-2xl bg-neutral-50 border border-neutral-200 p-5 mb-6">
              <p className="text-xs font-bold uppercase tracking-wider text-[#EC5200] mb-2.5">
                M² Studio Production Pipeline
              </p>
              <ul className="space-y-2">
                {selectedGalleryItem.workflow.map((step) => (
                  <li
                    key={step}
                    className="flex items-center gap-2 text-xs font-semibold text-[#0A0A0A]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#EC5200] shrink-0" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap justify-end gap-3 pt-4 border-t border-neutral-200">
              <button
                onClick={() => setSelectedGalleryItem(null)}
                className="px-5 py-2.5 rounded-full border border-neutral-300 text-xs font-bold text-[#0A0A0A]"
              >
                Close
              </button>
              <button
                onClick={() => {
                  const cat = selectedGalleryItem.category;
                  const title = selectedGalleryItem.title;
                  setSelectedGalleryItem(null);
                  jumpToBriefWithService(
                    cat === 'AI Product Image' ? 'AI Product Image Generation' : cat,
                    `Requesting similar AI visual execution to: ${title}`
                  );
                }}
                className="px-6 py-2.5 rounded-full bg-[#EC5200] hover:bg-[#FF620F] text-white text-xs font-bold"
              >
                Create Similar Visuals &rarr;
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          FLOATING M² STRATEGY DESK CHAT WIDGET
      ===================================================================== */}
      <div className="fixed bottom-5 right-5 z-40">
        {chatOpen && (
          <div className="mb-3 w-80 sm:w-96 rounded-2xl bg-white text-[#0A0A0A] shadow-2xl border border-neutral-200 overflow-hidden">
            <div className="bg-white border-b border-neutral-200 p-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#EC5200] animate-pulse" />
                <div>
                  <p className="font-display text-sm font-bold text-[#0A0A0A]">M² AI Studio Desk</p>
                  <p className="text-[11px] text-neutral-500">Quick Consultation</p>
                </div>
              </div>
              <button
                onClick={() => setChatOpen(false)}
                className="text-neutral-400 hover:text-[#0A0A0A] p-1"
                aria-label="Close Strategy Desk"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 space-y-3 max-h-60 overflow-y-auto bg-neutral-50 text-xs">
              {chatMessages.map((msg, i) => (
                <div
                  key={i}
                  className={
                    msg.sender === 'user'
                      ? 'bg-[#EC5200] text-white rounded-2xl rounded-tr-none p-3 ml-8'
                      : 'bg-white border border-neutral-200 rounded-2xl rounded-tl-none p-3 text-neutral-700 leading-relaxed shadow-sm'
                  }
                >
                  {msg.text}
                </div>
              ))}
            </div>

            <div className="p-3 bg-white border-t border-neutral-200 space-y-2">
              <div className="flex flex-wrap gap-1.5">
                <button
                  onClick={() => handleQuickChat('AI Product Image Generation')}
                  className="px-2.5 py-1.5 rounded-full bg-neutral-100 hover:bg-[#EC5200] hover:text-white text-[11px] font-semibold transition-colors"
                >
                  Product Images
                </button>
                <button
                  onClick={() => handleQuickChat('AI Video Generation')}
                  className="px-2.5 py-1.5 rounded-full bg-neutral-100 hover:bg-[#EC5200] hover:text-white text-[11px] font-semibold transition-colors"
                >
                  AI Videos
                </button>
                <button
                  onClick={() => handleQuickChat('Digital Product Mockup')}
                  className="px-2.5 py-1.5 rounded-full bg-neutral-100 hover:bg-[#EC5200] hover:text-white text-[11px] font-semibold transition-colors"
                >
                  3D Mockups
                </button>
              </div>
              <button
                onClick={() => {
                  setChatOpen(false);
                  scrollToSection('consultation-brief');
                }}
                className="w-full py-2.5 rounded-xl bg-[#EC5200] hover:bg-[#FF620F] text-white text-xs font-bold transition-colors"
              >
                Open AI Project Brief &rarr;
              </button>
            </div>
          </div>
        )}

        <button
          onClick={() => setChatOpen((prev) => !prev)}
          className="flex items-center gap-2.5 px-5 py-3.5 rounded-full bg-[#EC5200] hover:bg-[#FF620F] text-white shadow-xl shadow-[#EC5200]/30 text-xs font-bold tracking-wide transition-transform hover:scale-105"
        >
          <MessageSquare className="w-4 h-4" />
          <span>AI Studio Desk</span>
        </button>
      </div>
    </div>
  );
}
