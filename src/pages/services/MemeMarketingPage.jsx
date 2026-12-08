import React, { useState } from 'react';
import {
  Sparkles,
  Flame,
  Heart,
  MessageCircle,
  Send,
  Bookmark,
  Share2,
  TrendingUp,
  Smile,
  Zap,
  ShieldCheck,
  ArrowRight,
  ArrowDownRight,
  CheckCircle2,
  Maximize2,
  X,
  Wand2,
  Megaphone,
  Repeat,
  Eye,
  Clock,
  Film,
  Users
} from 'lucide-react';

// ============================================================================
// DATA MODELS — MSQUAREMEDIA MEME MARKETING PAGE (ZERO PRICING, 100% WIT)
// ============================================================================

const MEME_SERVICES = [
  {
    id: 'moment-marketing',
    num: '01',
    badge: 'Speed of Culture',
    title: 'Moment Marketing & Trend Hijacking',
    punchline: 'Posting a meme 2 weeks late is basically using Internet Explorer.',
    description:
      'When a cricket final, blockbuster trailer, or viral internet moment breaks the feed, our cultural desk ships brand-safe, laugh-out-loud creatives within hours—putting your brand right inside the conversation while everyone is actually watching.',
    iconKey: 'zap',
    theme: 'light',
    imageSide: 'left',
    deliverables: [
      'Real-Time Cultural & Pop-Culture Trend Radar',
      'Rapid Turnaround Topical Memes (Same-Day Drops)',
      'Sports, Festival & Viral Event Brand Integration',
      'Zero-Cringe Brand-Safety Approval Workflow'
    ],
    memePreview: {
      topCaption: 'Other brands waiting 14 days for approval on a trending meme:',
      bottomTag: 'Meanwhile M² clients already hit 400K shares.',
      templateType: 'split-compare',
      leftLabel: 'Normal Agency',
      leftText: '"Let us schedule a meeting next Thursday to discuss the trend."',
      rightLabel: 'Msquaremedia',
      rightText: 'Trend dropped at 2:00 PM. Brand meme live at 4:15 PM. Group chats on fire.',
      likes: '48.2K',
      shares: '19.4K',
      sector: 'Topical Moment Drop'
    }
  },
  {
    id: 'relatable-product-memes',
    num: '02',
    badge: 'Stealth Selling',
    title: 'Relatable Brand & Product Memes',
    punchline: 'People skip ads. People forward memes to 6 group chats.',
    description:
      'Instead of screaming "BUY NOW 20% OFF" into an empty feed, we turn your customer’s daily struggles, guilty pleasures, and unspoken thoughts into sharp, hilarious visual punchlines—where your product naturally arrives as the hero.',
    iconKey: 'smile',
    theme: 'dark',
    imageSide: 'right',
    deliverables: [
      'Customer Pain-Point to Punchline Storyboarding',
      'Static Carousel & Single-Frame Relatable Memes',
      'Subtle Product Placement That Never Feels Pushy',
      'Save-Worthy & DM-Forward Optimized Formats'
    ],
    memePreview: {
      topCaption: 'Me: "I am going to save money this month."',
      bottomTag: 'Me 12 seconds after seeing a brand with elite packaging & memes:',
      templateType: 'photo-meme',
      image:
        'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1000&q=85',
      fallback: 'https://placehold.co/1000x700/141414/EC5200?text=Add+To+Cart+Meme',
      overlayBadge: 'CHECKOUT SPEED: 0.4 SECONDS',
      likes: '62.9K',
      shares: '31.1K',
      sector: 'D2C & FMCG Stealth Ad'
    }
  },
  {
    id: 'meme-page-seeding',
    num: '03',
    badge: 'Viral Distribution',
    title: 'Meme Page Seeding & Network Waves',
    punchline: 'Why talk about yourself when 50 meme pages can hype you up?',
    description:
      'When your brand speaks from its own handle, audiences know it’s an ad. When 40+ curated national and regional meme pages organically drop jokes featuring your product in the same week, your brand becomes an overnight cultural sensation.',
    iconKey: 'megaphone',
    theme: 'light',
    imageSide: 'left',
    deliverables: [
      'Curated Indian, Regional & Niche Meme Page Networks',
      'Synchronized Product Launch Viral Hype Waves',
      'Authentic Page-Native Humor (Never Copy-Paste Spam)',
      'Reach, Share-Velocity & Brand Mention Tracking'
    ],
    memePreview: {
      topCaption: 'POV: You open Instagram and 5 different meme pages are talking about the same brand.',
      bottomTag: 'Brain: "Okay fine, let me Google them right now."',
      templateType: 'chat-bubble',
      messages: [
        { from: 'Friend 1', text: 'Bro did you see that meme about this brand? 💀' },
        { from: 'Friend 2', text: 'YES literally saw 3 reels today, their marketing team deserves a raise' },
        { from: 'You', text: 'Just checked their page… okay I’m buying it.' }
      ],
      likes: '91.4K',
      shares: '44.8K',
      sector: 'Network Seeding Wave'
    }
  },
  {
    id: 'video-meme-reels',
    num: '04',
    badge: 'Algorithm Fuel',
    title: 'Video Memes & Trending Reel Remixes',
    punchline: '3 seconds to make them laugh, 12 seconds to make them remember you.',
    description:
      'Short-form video memes are the fastest organic reach cheat code on Instagram and YouTube Shorts. We pair trending audio hooks, green-screen skits, iconic reaction templates, and snappy editing to turn passive scrollers into obsessed followers.',
    iconKey: 'film',
    theme: 'dark',
    imageSide: 'right',
    deliverables: [
      'Trending Audio & Reaction Template Reel Edits',
      'Office Skits, POV Videos & Founder-Led Comedy',
      'Kinetic Subtitles & Meme SFX Sound Design',
      'High-Retention 7s–15s Loopable Video Formats'
    ],
    memePreview: {
      topCaption: 'POV: Your boss says "Keep the Reels professional" vs. the Reel that got 1.2M views:',
      bottomTag: 'Algorithm status: 100% addicted.',
      templateType: 'photo-meme',
      image:
        'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1000&q=85',
      fallback: 'https://placehold.co/1000x700/141414/EC5200?text=Viral+Meme+Reel',
      overlayBadge: 'REEL LOOP: 1.2M ORGANIC VIEWS',
      likes: '118K',
      shares: '57.3K',
      sector: 'Short-Form Meme Reels'
    }
  },
  {
    id: 'comment-banter',
    num: '05',
    badge: 'Main Character Energy',
    title: 'Brand-Safe Savagery & Comment Banter',
    punchline: 'When your comment section is funnier than the actual post.',
    description:
      'The most beloved modern brands feel like your wittiest friend—not a stiff corporate brochure. We craft sharp captions, playful reply playbooks, and viral brand-to-brand banter that turns your comment section into free PR.',
    iconKey: 'users',
    theme: 'light',
    imageSide: 'left',
    deliverables: [
      'Custom Brand Humor & Wit Guidelines (Zero Cringe)',
      'Witty Caption Writing & Hook Engineering',
      'Active Comment-Section Community Banter',
      'Playful Creator & Viral Post Comment Drops'
    ],
    memePreview: {
      topCaption: 'Customer in comments: "Why should I buy from you?"',
      bottomTag: 'Brand Admin (trained by M²): "Because your ex had bad taste, not you."',
      templateType: 'comment-thread',
      comments: [
        { user: '@rohan.vibes', text: 'Admin needs a raise immediately 😭🔥', likes: '4.2K' },
        { user: '@priya_designs', text: 'Came for the product, stayed for the comment section.', likes: '2.9K' },
        { user: '@msquare.client', text: 'Add to cart before we drop another truth bomb 🧡', likes: '8.7K', isBrand: true }
      ],
      likes: '74.6K',
      shares: '26.0K',
      sector: 'Community Wit & PR'
    }
  }
];

const MEME_WALL_ITEMS = [
  {
    id: 'wall-1',
    industry: 'FMCG',
    brandTag: '@crunchcraft.in',
    format: 'Relatable Snack Joke',
    headline: 'Opening a snack pack at 11:47 PM silently like a secret agent.',
    punchline: 'The packet at 11:48 PM: *CRUNCHES AT 140 DECIBELS*',
    metric: '420K Organic Reach',
    whyItWorked:
      'Taps into a universal late-night snacking truth. Zero hard-selling, yet viewers immediately tag friends and check out the flavor range in bio.',
    bgStyle: 'dark',
    likes: '34.8K',
    shares: '18.2K'
  },
  {
    id: 'wall-2',
    industry: 'Real Estate',
    brandTag: '@skyline.spaces',
    format: 'POV Lifestyle Meme',
    headline: 'Friend: "Come over, my new balcony view is decent."',
    punchline: 'The balcony view: Literally looks like a luxury resort brochure.',
    metric: '3.4x Profile Visits',
    whyItWorked:
      'Replaces boring square-footage specs with aspirational humor—making high-ticket luxury real estate shareable among young homebuyers.',
    bgStyle: 'orange',
    likes: '28.5K',
    shares: '11.9K'
  },
  {
    id: 'wall-3',
    industry: 'Hospitality',
    brandTag: '@velvetcourtyard',
    format: 'Weekend Group Chat',
    headline: 'Group chat: "Let’s keep dinner light and budget-friendly tonight."',
    punchline: 'Us 20 minutes later: Ordering 4 starters, 2 mocktails & dessert.',
    metric: '92% Weekend Bookings',
    whyItWorked:
      'Gets forwarded straight into weekend WhatsApp planning groups—turning a funny post into actual Saturday night table reservations.',
    bgStyle: 'light',
    likes: '51.2K',
    shares: '29.4K'
  },
  {
    id: 'wall-4',
    industry: 'Jewellery',
    brandTag: '@zaveri.heritage',
    format: 'Wedding Season Wit',
    headline: 'Me: "I just want a simple, minimal wedding look."',
    punchline: 'Also me trying on the royal bridal choker: "Pack this one too."',
    metric: '1.1M Bridal Reach',
    whyItWorked:
      'Modernizes luxury jewellery marketing for Gen-Z and Millennial brides while keeping the aesthetic refined, classy, and aspirational.',
    bgStyle: 'dark',
    likes: '63.1K',
    shares: '33.7K'
  },
  {
    id: 'wall-5',
    industry: 'Health Sector',
    brandTag: '@vitalcare.clinic',
    format: 'Myth-Busting Humor',
    headline: 'Googling a minor headache at 2 AM vs. actually seeing a specialist.',
    punchline: 'Google: "Write your will." Our Doctor: "Drink water and sleep."',
    metric: '5.1x Share Velocity',
    whyItWorked:
      'Humanizes healthcare with safe, universally relatable humor—building warm trust and making patients far more comfortable booking an appointment.',
    bgStyle: 'light',
    likes: '45.9K',
    shares: '24.6K'
  },
  {
    id: 'wall-6',
    industry: 'FMCG',
    brandTag: '@brewbold.coffee',
    format: 'Monday Survival',
    headline: 'My personality before morning coffee vs. after one sip of BrewBold.',
    punchline: 'Before: "Per my last email." After: "Let’s conquer the quarter!"',
    metric: '380K Saves & Shares',
    whyItWorked:
      'Office humor drives massive Monday morning Story reshares—delivering free organic impressions to working professionals every single week.',
    bgStyle: 'orange',
    likes: '58.4K',
    shares: '35.2K'
  }
];

const ZERO_CRINGE_PROCESS = [
  {
    step: '01',
    title: '24/7 Trend Radar',
    desc: 'Our chronically-online strategists spot rising audio hooks, pop-culture moments, and meme templates before they peak.'
  },
  {
    step: '02',
    title: 'The "Zero Cringe" Filter',
    desc: 'Every punchline is vetted against your brand voice—sharp, clever, and culturally fluent without ever hurting brand prestige.'
  },
  {
    step: '03',
    title: 'Same-Day Meme Drops',
    desc: 'Trends expire in 48 hours. Our agile design & video editors ship topical static memes and Reels while the joke is still hot.'
  },
  {
    step: '04',
    title: 'Seeding & Viral Scale',
    desc: 'We seed top memes across curated meme networks and amplify organic winners so funny impressions convert into real customers.'
  }
];

// ============================================================================
// HELPER: DYNAMIC CUSTOM MEME COPY GENERATOR FOR LIVE CLIENT PLAYGROUND
// ============================================================================

function buildLiveBrandMeme(brandInput, industry, format) {
  const brand = brandInput.trim() || 'Your Brand';
  const handle = '@' + brand.toLowerCase().replace(/[^a-z0-9]/g, '') + '.official';

  const templates = {
    'Expectation vs Reality': {
      FMCG: {
        setup: `Expectation: "I’ll just have one bite of ${brand}."`,
        punchline: `Reality: Staring at an empty pack 4 minutes later wondering who ate it.`,
        badge: 'ZERO REGRETS',
        caption: `Tag that friend who says "just one bite" and finishes the whole ${brand} pack. 😭🧡`
      },
      Jewellery: {
        setup: `Expectation: "I’m only window-shopping at ${brand} today."`,
        punchline: `Reality: Already planning 4 outfits around the necklace I just fell in love with.`,
        badge: 'MAIN CHARACTER',
        caption: `Just looking… respectfully… with my credit card out. ✨ Welcome to ${brand}.`
      },
      Hospitality: {
        setup: `Expectation: "Let’s have a quiet, quick dinner."`,
        punchline: `Reality: 3 hours deep at ${brand}, ordering round two of desserts.`,
        badge: 'WORTH EVERY BITE',
        caption: `Send this to the friend who always makes the best weekend plans. 📍 ${brand}`
      },
      'Real Estate': {
        setup: `Expectation: "A house is just four walls."`,
        punchline: `Reality: Stepping into ${brand} and immediately picking which corner gets the espresso machine.`,
        badge: 'UPGRADE UNLOCKED',
        caption: `Warning: Visiting ${brand} may cause sudden urges to upgrade your entire lifestyle. 🏡🔥`
      },
      'Health Sector': {
        setup: `Expectation: Diagnosing yourself on the internet at 2 AM.`,
        punchline: `Reality: Booking a 10-minute checkup at ${brand} and finally sleeping in peace.`,
        badge: 'REAL CARE',
        caption: `Stop asking the internet, ask real experts. Your peace of mind starts at ${brand}. 🧡`
      },
      'D2C / Startup': {
        setup: `Expectation: "I don’t need another online order this week."`,
        punchline: `Reality: Checking the ${brand} delivery tracker every 11 minutes like a hawk.`,
        badge: 'OUT FOR DELIVERY',
        caption: `Best text message in the English language: "Your ${brand} order is arriving today." 📦🔥`
      }
    },
    'POV: Customer': {
      FMCG: {
        setup: `POV: You brought ${brand} to the house party.`,
        punchline: `Instant promotion to "Everyone’s Favorite Human" for the rest of the night.`,
        badge: 'MVP ENERGY',
        caption: `How to win over the whole room in one move: show up with ${brand}. 🙌`
      },
      Jewellery: {
        setup: `POV: Someone asks "Where did you get that piece?"`,
        punchline: `You, glowing effortlessly: "Oh this? It’s ${brand}."`,
        badge: 'COMPLIMENT MAGNET',
        caption: `Wearing ${brand} comes with a side effect: nonstop compliments. ✨`
      },
      Hospitality: {
        setup: `POV: The waiter at ${brand} brings your sizzling order to the table.`,
        punchline: `Everyone suddenly forgets how to talk and reaches for their phone camera first.`,
        badge: 'CAMERA EATS FIRST',
        caption: `No phone left un-charged when the food at ${brand} lands on the table. 🍽️🔥`
      },
      'Real Estate': {
        setup: `POV: Hosting your relatives at your new ${brand} home.`,
        punchline: `Even the toughest uncle nods slowly and says, "Smart investment."`,
        badge: 'UNCLE APPROVED',
        caption: `The ultimate flex? Silence from the toughest critic in the family. 🏆 ${brand}`
      },
      'Health Sector': {
        setup: `POV: You finally stopped procrastinating your wellness checkup at ${brand}.`,
        punchline: `Walking out feeling like you just unlocked Peak Adulthood Level 100.`,
        badge: 'ADULTING PRO',
        caption: `Taking care of yourself is the coolest flex in 2026. Book easily with ${brand}. 💪`
      },
      'D2C / Startup': {
        setup: `POV: You unbox your first ${brand} order.`,
        punchline: `The packaging is so crisp you refuse to throw the box away for 6 months.`,
        badge: 'KEEPING THE BOX',
        caption: `Admit it—you have a whole shelf of boxes too pretty to recycle. 🧡 ${brand}`
      }
    },
    'Salary Credited': {
      FMCG: {
        setup: `Bank SMS: "Salary Credited."`,
        punchline: `My kitchen shelf 90 seconds later: Stocked exclusively with ${brand}.`,
        badge: 'PRIORITIES',
        caption: `Financial advisor: "Budget wisely." Me: "Stocking up on ${brand} IS wise." 😌`
      },
      Jewellery: {
        setup: `Bank SMS: "Salary Credited."`,
        punchline: `Me opening my saved ${brand} wishlist: "It’s an appreciating asset, right?"`,
        badge: 'SMART MATH',
        caption: `Girl math / Boy math: Buying ${brand} is basically investing in happiness. ✨`
      },
      Hospitality: {
        setup: `Bank SMS: "Salary Credited."`,
        punchline: `Me in the group chat: "Table for 6 at ${brand} tonight. No excuses."`,
        badge: 'PAYDAY VIBES',
        caption: `Payday + ${brand} = the exact therapy your week needed. 🥂`
      },
      'Real Estate': {
        setup: `Every month paying rent vs. planning your own space at ${brand}:`,
        punchline: `Rent receipts disappear. Keys to ${brand} stay forever.`,
        badge: 'BOSS MOVE',
        caption: `Ready to turn monthly rent jokes into actual homeownership? Explore ${brand}. 🔑`
      },
      'Health Sector': {
        setup: `Buying 14 gadgets when salary hits vs. investing in your actual health:`,
        punchline: `Reminder: ${brand} keeps the main hardware (YOU) running at 100%.`,
        badge: 'HEALTH FIRST',
        caption: `Your best asset isn’t in your wallet—it’s your health. Stay sharp with ${brand}. 🧡`
      },
      'D2C / Startup': {
        setup: `Bank SMS: "Salary Credited."`,
        punchline: `My ${brand} cart that has been patiently waiting since the 24th: "My time has come."`,
        badge: 'CART CLEARED',
        caption: `To every ${brand} cart waiting patiently all week—today is your day. 🛒🔥`
      }
    }
  };

  const chosen =
    (templates[format] && templates[format][industry]) ||
    templates['Expectation vs Reality'].FMCG;

  return {
    brand,
    handle,
    industry,
    format,
    ...chosen
  };
}

// ============================================================================
// MAIN APPLICATION — MSQUAREMEDIA MEME MARKETING PAGE (NO HEADER / NO FOOTER)
// ============================================================================

export default function MemeMarketingPage() {
  // Interactive Hero Meme Like/Share State
  const [heroLiked, setHeroLiked] = useState(false);
  const [heroLikeCount, setHeroLikeCount] = useState(142890);

  // Boring Ad vs Meme Mode Interactive Toggle
  const [compareMode, setCompareMode] = useState('meme'); // 'boring' | 'meme'

  // Live Custom Brand Meme Generator State
  const [genBrandName, setGenBrandName] = useState('Aurelia');
  const [genIndustry, setGenIndustry] = useState('FMCG');
  const [genFormat, setGenFormat] = useState('Expectation vs Reality');
  const [genLiked, setGenLiked] = useState(false);
  const [genSaved, setGenSaved] = useState(false);

  // Filterable Meme Wall State
  const [wallFilter, setWallFilter] = useState('All');
  const [activeLightboxMeme, setActiveLightboxMeme] = useState(null);

  // Consultation Brief Modal State
  const [briefModalOpen, setBriefModalOpen] = useState(false);
  const [briefSubmitted, setBriefSubmitted] = useState(false);
  const [briefForm, setBriefForm] = useState({
    name: '',
    brand: '',
    email: '',
    phone: '',
    focus: 'Full Meme Marketing Engine',
    notes: ''
  });

  // Compute Live Generated Meme
  const liveMeme = buildLiveBrandMeme(genBrandName, genIndustry, genFormat);

  // Filtered Meme Wall
  const filteredWall =
    wallFilter === 'All'
      ? MEME_WALL_ITEMS
      : MEME_WALL_ITEMS.filter((item) => item.industry === wallFilter);

  // Smooth scroll helper
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Open Brief Modal prefilled
  const openBriefModal = (focusTopic, extraNotes = '') => {
    setBriefForm((prev) => ({
      ...prev,
      focus: focusTopic,
      notes: extraNotes || prev.notes
    }));
    setBriefSubmitted(false);
    setBriefModalOpen(true);
  };

  // Handle Brief Submit
  const handleBriefSubmit = (e) => {
    e.preventDefault();
    setBriefSubmitted(true);
    setBriefForm({
      name: '',
      brand: '',
      email: '',
      phone: '',
      focus: 'Full Meme Marketing Engine',
      notes: ''
    });
  };

  // Render Icon Helper
  const renderServiceIcon = (key, cls = 'w-5 h-5') => {
    switch (key) {
      case 'zap':
        return <Zap className={cls} />;
      case 'smile':
        return <Smile className={cls} />;
      case 'megaphone':
        return <Megaphone className={cls} />;
      case 'film':
        return <Film className={cls} />;
      case 'users':
        return <Users className={cls} />;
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
          animation: m2Marquee 30s linear infinite;
        }
        .m2-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>

      {/* =====================================================================
          SECTION 1: UPPER HERO — MSQUAREMEDIA MEME MARKETING (EXACT UPPER THEME)
          Obsidian #0A0A0A + Brand Orange #EC5200 Glow + Pure White Interactive Meme Card
      ===================================================================== */}
      <section className="relative overflow-hidden bg-[#0A0A0A] border-b border-neutral-800">
        {/* Signature Top Brand Orange Accent Bar & Radial Glow */}
        <div className="pointer-events-none absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#EC5200] via-orange-400 to-[#EC5200]" />
        <div className="pointer-events-none absolute -top-24 right-0 w-[560px] h-[560px] rounded-full bg-[#EC5200]/25 blur-[130px]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Witty Executive Copy */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#EC5200]/45 bg-[#EC5200]/15 text-[#EC5200] text-[11px] font-bold uppercase tracking-[0.18em]">
                <Flame className="w-3.5 h-3.5" />
                <span>Msquaremedia Cultural Lab &bull; Meme Marketing</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.06]">
                Boring Ads Get Skipped.<br />
                Funny Brands Get <span className="text-[#EC5200]">Shared.</span>
              </h1>

              <p className="text-base sm:text-lg text-neutral-300 max-w-2xl leading-relaxed">
                Nobody wakes up excited to watch a banner ad—but everyone forwards a killer meme to 6 group chats. Msquaremedia turns your brand into the{' '}
                <strong className="text-white">main character of the internet</strong> with sharp, brand-safe humor that drives massive organic recall and real sales.
              </p>

              <div className="flex flex-wrap gap-3.5 pt-2">
                <button
                  onClick={() => scrollToSection('live-meme-studio')}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#EC5200] hover:bg-[#FF620F] text-white text-xs sm:text-sm font-bold tracking-wide transition-all shadow-lg shadow-[#EC5200]/30"
                >
                  <Wand2 className="w-4 h-4" />
                  <span>Try Live Brand Meme Generator</span>
                </button>
                <button
                  onClick={() => scrollToSection('meme-services')}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white hover:bg-neutral-100 text-[#0A0A0A] text-xs sm:text-sm font-bold tracking-wide transition-all"
                >
                  <span>See How We Make You Viral</span>
                  <ArrowDownRight className="w-4 h-4 text-[#EC5200]" />
                </button>
              </div>

              {/* Fun Proof Metrics */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10 max-w-xl">
                <div>
                  <p className="font-display text-2xl sm:text-3xl font-bold text-white">5x+</p>
                  <p className="text-[11px] uppercase tracking-wider text-[#A3A3A3] mt-0.5">
                    Share-to-View Lift
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl sm:text-3xl font-bold text-[#EC5200]">0%</p>
                  <p className="text-[11px] uppercase tracking-wider text-[#A3A3A3] mt-0.5">
                    Corporate Cringe
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl sm:text-3xl font-bold text-white">100%</p>
                  <p className="text-[11px] uppercase tracking-wider text-[#A3A3A3] mt-0.5">
                    Group-Chat Forwardable
                  </p>
                </div>
              </div>
            </div>

            {/* Right Pure White Interactive Meme Post Preview Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-white text-[#0A0A0A] border border-neutral-200 p-5 sm:p-6 shadow-2xl">
                {/* Mock Social Handle Top Bar */}
                <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-neutral-200">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-full bg-[#0A0A0A] text-white flex items-center justify-center font-display text-xs font-bold ring-2 ring-[#EC5200]">
                      M<sup className="text-[#EC5200]">2</sup>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#0A0A0A] flex items-center gap-1">
                        <span>yourbrand.official</span>
                        <span className="inline-block w-3.5 h-3.5 rounded-full bg-[#EC5200] text-white text-[9px] leading-[14px] text-center">
                          &#10003;
                        </span>
                      </p>
                      <p className="text-[10px] text-neutral-500">Powered by Msquaremedia Meme Lab</p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-orange-50 text-[#EC5200] text-[10px] font-bold uppercase tracking-wider">
                    Trending
                  </span>
                </div>

                {/* Inner Meme Graphic Box */}
                <div className="rounded-2xl bg-[#0A0A0A] text-white p-5 sm:p-6 space-y-4 relative overflow-hidden">
                  <div className="pointer-events-none absolute -bottom-10 -right-10 w-40 h-40 rounded-full bg-[#EC5200]/30 blur-2xl" />
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#EC5200]">
                    POV: Audience Reaction
                  </p>

                  <div className="space-y-3 relative z-10">
                    {/* Row 1: Boring Ad */}
                    <div className="rounded-xl bg-white/5 border border-white/10 p-3.5">
                      <p className="text-[10px] uppercase tracking-wider text-neutral-400 font-bold">
                        Generic &ldquo;Buy Now!&rdquo; Ad:
                      </p>
                      <p className="text-xs sm:text-sm text-neutral-300 mt-1">
                        2 likes (one is your intern, one is your mom).
                      </p>
                    </div>

                    {/* Row 2: Msquaremedia Meme */}
                    <div className="rounded-xl bg-[#EC5200] text-white p-4 shadow-lg">
                      <p className="text-[10px] uppercase tracking-wider text-white/85 font-bold">
                        Msquaremedia Brand Meme:
                      </p>
                      <p className="font-display text-sm sm:text-base font-bold mt-1 leading-snug">
                        142K likes, 48K group-chat shares &amp; &ldquo;Admin deserves a raise!&rdquo; in the comments.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Interactive Social Action Bar */}
                <div className="mt-4 pt-3 border-t border-neutral-200 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => {
                        setHeroLiked((prev) => !prev);
                        setHeroLikeCount((c) => (heroLiked ? c - 1 : c + 1));
                      }}
                      className={`inline-flex items-center gap-1.5 text-xs font-bold transition-colors ${
                        heroLiked ? 'text-[#EC5200]' : 'text-[#0A0A0A] hover:text-[#EC5200]'
                      }`}
                    >
                      <Heart
                        className={`w-4 h-4 ${heroLiked ? 'fill-[#EC5200] text-[#EC5200]' : ''}`}
                      />
                      <span>{heroLikeCount.toLocaleString()}</span>
                    </button>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-neutral-600">
                      <MessageCircle className="w-4 h-4 text-[#0A0A0A]" />
                      <span>2,940</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-neutral-600">
                      <Send className="w-4 h-4 text-[#EC5200]" />
                      <span>48.1K</span>
                    </span>
                  </div>
                  <button
                    onClick={() => openBriefModal('Viral Meme Campaign')}
                    className="text-[11px] font-bold text-[#EC5200] hover:underline"
                  >
                    Want this reach? &rarr;
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SIGNATURE BRAND ORANGE MARQUEE TICKER (WITTY EDITION)
      ===================================================================== */}
      <div className="bg-[#EC5200] text-white py-3.5 overflow-hidden border-y border-orange-500/40">
        <div className="m2-marquee flex items-center gap-8 text-xs font-bold uppercase tracking-[0.2em]">
          <span>Stop Posting Boring Ads</span>
          <span>&bull;</span>
          <span>Moment Marketing</span>
          <span>&bull;</span>
          <span>Zero Cringe Guarantee</span>
          <span>&bull;</span>
          <span>Meme Page Seeding</span>
          <span>&bull;</span>
          <span>Gen-Z &amp; Millennial Fluency</span>
          <span>&bull;</span>
          <span>Comment Section Banter</span>
          <span>&bull;</span>
          <span>Stop Posting Boring Ads</span>
          <span>&bull;</span>
          <span>Moment Marketing</span>
          <span>&bull;</span>
          <span>Zero Cringe Guarantee</span>
          <span>&bull;</span>
          <span>Meme Page Seeding</span>
          <span>&bull;</span>
          <span>Gen-Z &amp; Millennial Fluency</span>
          <span>&bull;</span>
          <span>Comment Section Banter</span>
          <span>&bull;</span>
        </div>
      </div>

      {/* =====================================================================
          SECTION 2: INTERACTIVE "BORING AD vs. M² MEME" REALITY CHECK (PURE WHITE)
      ===================================================================== */}
      <section className="py-20 sm:py-24 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#EC5200]">
                The Scroll-Stop Experiment
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0A0A0A] mt-2 leading-tight">
                See What Happens When Your Brand Speaks Internet.
              </h2>
            </div>

            {/* Interactive Mode Switcher */}
            <div className="inline-flex p-1.5 rounded-full bg-neutral-100 border border-neutral-200 self-start lg:self-auto">
              <button
                onClick={() => setCompareMode('boring')}
                className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all ${
                  compareMode === 'boring'
                    ? 'bg-[#0A0A0A] text-white shadow'
                    : 'text-neutral-600 hover:text-[#0A0A0A]'
                }`}
              >
                😴 Old-School Boring Ad
              </button>
              <button
                onClick={() => setCompareMode('meme')}
                className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all ${
                  compareMode === 'meme'
                    ? 'bg-[#EC5200] text-white shadow-md shadow-[#EC5200]/25'
                    : 'text-neutral-600 hover:text-[#0A0A0A]'
                }`}
              >
                🔥 Msquaremedia Meme Mode
              </button>
            </div>
          </div>

          {/* Interactive Comparison Stage */}
          <div className="rounded-3xl bg-neutral-50 border border-neutral-200 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Live Mock Post */}
            <div className="lg:col-span-6">
              <div
                className={`rounded-2xl p-6 sm:p-8 border-2 transition-all duration-300 ${
                  compareMode === 'meme'
                    ? 'bg-white border-[#EC5200] shadow-xl'
                    : 'bg-neutral-100 border-neutral-300 opacity-90'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <span
                    className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      compareMode === 'meme'
                        ? 'bg-[#EC5200] text-white'
                        : 'bg-neutral-300 text-neutral-700'
                    }`}
                  >
                    {compareMode === 'meme' ? 'M² Viral Meme Angle' : 'Generic Corporate Post'}
                  </span>
                  <span className="text-xs font-bold text-neutral-400">
                    {compareMode === 'meme' ? 'Avg. Watch Time: 14.2s' : 'Scrolled Past in 0.3s'}
                  </span>
                </div>

                {compareMode === 'boring' ? (
                  <div className="rounded-xl bg-neutral-200 p-6 text-center space-y-3 border border-neutral-300">
                    <p className="font-display text-lg font-bold text-neutral-600">
                      &ldquo;HAPPY MONDAY! WE PROVIDE QUALITY SOLUTIONS FOR ALL YOUR NEEDS.&rdquo;
                    </p>
                    <p className="text-xs text-neutral-500">
                      Call us today! #Quality #BestService #MondayMotivation #PleaseLike
                    </p>
                  </div>
                ) : (
                  <div className="rounded-xl bg-[#0A0A0A] text-white p-6 space-y-3">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#EC5200]">
                      Monday 9:01 AM Mood:
                    </p>
                    <p className="font-display text-xl sm:text-2xl font-bold leading-snug">
                      &ldquo;Per my last email&rdquo; actually translates to &ldquo;Please read before I lose my last remaining brain cell.&rdquo;
                    </p>
                    <p className="text-xs text-orange-300 font-semibold pt-2 border-t border-white/10">
                      Anyway, here’s your smooth Monday rescue from [Your Brand]. 🧡
                    </p>
                  </div>
                )}

                {/* Engagement Readout */}
                <div className="grid grid-cols-3 gap-3 mt-5 pt-4 border-t border-neutral-200 text-center">
                  <div>
                    <p
                      className={`font-display text-lg sm:text-xl font-bold ${
                        compareMode === 'meme' ? 'text-[#EC5200]' : 'text-neutral-500'
                      }`}
                    >
                      {compareMode === 'meme' ? '42.6K' : '11'}
                    </p>
                    <p className="text-[10px] uppercase font-bold text-neutral-400">Organic Shares</p>
                  </div>
                  <div>
                    <p
                      className={`font-display text-lg sm:text-xl font-bold ${
                        compareMode === 'meme' ? 'text-[#0A0A0A]' : 'text-neutral-500'
                      }`}
                    >
                      {compareMode === 'meme' ? '1,840' : '0'}
                    </p>
                    <p className="text-[10px] uppercase font-bold text-neutral-400">Comments</p>
                  </div>
                  <div>
                    <p
                      className={`font-display text-lg sm:text-xl font-bold ${
                        compareMode === 'meme' ? 'text-[#EC5200]' : 'text-neutral-500'
                      }`}
                    >
                      {compareMode === 'meme' ? '6.4x' : '0.4x'}
                    </p>
                    <p className="text-[10px] uppercase font-bold text-neutral-400">Brand Recall</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Strategic Explanation */}
            <div className="lg:col-span-6 space-y-5">
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0A0A0A]">
                {compareMode === 'meme'
                  ? 'Humor Disarms Ad-Blindness Instantly.'
                  : 'Why Nobody Stops for Stock-Photo Ads Anymore.'}
              </h3>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                {compareMode === 'meme'
                  ? 'Modern buyers scroll past thousands of polished sales pitches every day. When your brand makes them genuinely laugh, their guard drops, they share your name with their friends for free, and algorithms reward your account with massive organic reach.'
                  : 'Generic corporate templates scream "ADVERTISEMENT" in under 300 milliseconds. Users swipe past automatically, algorithms throttle your organic visibility, and you end up paying double just to get noticed.'}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div className="rounded-xl bg-white border border-neutral-200 p-4">
                  <p className="text-xs font-bold text-[#EC5200] uppercase">Lower CPMs</p>
                  <p className="text-xs text-neutral-600 mt-1">
                    High shareability signals platforms to push your brand organically.
                  </p>
                </div>
                <div className="rounded-xl bg-white border border-neutral-200 p-4">
                  <p className="text-xs font-bold text-[#EC5200] uppercase">Human Connection</p>
                  <p className="text-xs text-neutral-600 mt-1">
                    People buy faster from brands that feel witty, confident, and alive.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 3: LIVE INTERACTIVE "TRY YOUR BRAND AS A MEME" STUDIO
          Obsidian #0A0A0A + Crisp Pure White Interactive Playground
      ===================================================================== */}
      <section
        id="live-meme-studio"
        className="py-20 sm:py-28 bg-[#0A0A0A] text-white border-b border-neutral-800 relative overflow-hidden"
      >
        <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[540px] h-[340px] rounded-full bg-[#EC5200]/20 blur-[120px]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#EC5200]/15 border border-[#EC5200]/45 text-[#EC5200] text-[11px] font-bold uppercase tracking-[0.2em]">
              <Wand2 className="w-3.5 h-3.5" />
              <span>Interactive Client Playground</span>
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold leading-tight">
              Preview <span className="text-[#EC5200]">Your Own Brand</span> as a Viral Meme.
            </h2>
            <p className="text-sm sm:text-base text-[#A3A3A3]">
              Type your brand name, select your sector, and switch meme formats to see how Msquaremedia makes your business effortlessly funny and public-ready.
            </p>
          </div>

          {/* Crisp Pure White Interactive Studio Container */}
          <div className="rounded-3xl bg-white text-[#0A0A0A] border-2 border-[#EC5200]/50 p-6 sm:p-10 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Controls (5 Cols) */}
            <div className="lg:col-span-5 space-y-5">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                  1. Enter Your Brand Name
                </label>
                <input
                  type="text"
                  value={genBrandName}
                  onChange={(e) => setGenBrandName(e.target.value)}
                  placeholder="e.g. Zaveri, ChaiCraft, Skyline..."
                  className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm font-semibold text-[#0A0A0A] focus:outline-none focus:border-[#EC5200]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                  2. Choose Your Industry
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {['FMCG', 'Jewellery', 'Hospitality', 'Real Estate', 'Health Sector', 'D2C / Startup'].map(
                    (ind) => (
                      <button
                        key={ind}
                        onClick={() => setGenIndustry(ind)}
                        className={`px-3 py-2.5 rounded-xl text-xs font-bold border transition-all text-left ${
                          genIndustry === ind
                            ? 'bg-[#EC5200] text-white border-[#EC5200] shadow-md shadow-[#EC5200]/20'
                            : 'bg-neutral-50 text-[#0A0A0A] border-neutral-200 hover:border-[#EC5200]/50'
                        }`}
                      >
                        {ind}
                      </button>
                    )
                  )}
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                  3. Pick a Viral Meme Format
                </label>
                <div className="flex flex-wrap gap-2">
                  {['Expectation vs Reality', 'POV: Customer', 'Salary Credited'].map((fmt) => (
                    <button
                      key={fmt}
                      onClick={() => setGenFormat(fmt)}
                      className={`px-3.5 py-2 rounded-full text-xs font-bold transition-all ${
                        genFormat === fmt
                          ? 'bg-[#0A0A0A] text-white'
                          : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                      }`}
                    >
                      {fmt}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() =>
                    openBriefModal(
                      `Custom Meme Campaign for ${liveMeme.brand}`,
                      `Loved the live preview!\nBrand: ${liveMeme.brand}\nIndustry: ${liveMeme.industry}\nFavorite Format: ${liveMeme.format}`
                    )
                  }
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-[#EC5200] hover:bg-[#FF620F] text-white text-xs sm:text-sm font-bold shadow-lg shadow-[#EC5200]/25 transition-all"
                >
                  <span>Build a Full Meme Calendar for {liveMeme.brand}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right Live Rendered Social Meme Card (7 Cols) */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl bg-neutral-50 border border-neutral-200 p-4 sm:p-6 shadow-inner">
                <div className="rounded-2xl bg-white border border-neutral-200 overflow-hidden shadow-lg max-w-lg mx-auto">
                  {/* Mock Instagram Header */}
                  <div className="px-4 py-3 flex items-center justify-between border-b border-neutral-100">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-[#EC5200] text-white font-display text-xs font-bold flex items-center justify-center">
                        {liveMeme.brand.slice(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <p className="text-xs font-bold text-[#0A0A0A] leading-none">
                          {liveMeme.handle}
                        </p>
                        <p className="text-[10px] text-neutral-400 mt-0.5">
                          {liveMeme.industry} &bull; {liveMeme.format}
                        </p>
                      </div>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-orange-50 text-[#EC5200] text-[10px] font-bold">
                      LIVE PREVIEW
                    </span>
                  </div>

                  {/* Meme Graphic Canvas */}
                  <div className="bg-[#0A0A0A] text-white p-6 sm:p-7 space-y-4 relative">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-1 rounded bg-[#EC5200] text-white text-[10px] font-bold uppercase tracking-widest">
                        {liveMeme.badge}
                      </span>
                      <span className="font-display text-xs font-bold text-neutral-400">
                        {liveMeme.brand.toUpperCase()} &times; M<sup className="text-[#EC5200]">2</sup>
                      </span>
                    </div>

                    {/* Top Setup Box */}
                    <div className="rounded-xl bg-white text-[#0A0A0A] p-4 shadow">
                      <p className="font-display text-sm sm:text-base font-bold leading-snug">
                        {liveMeme.setup}
                      </p>
                    </div>

                    {/* Punchline Highlight Box */}
                    <div className="rounded-xl bg-[#181818] border-l-4 border-l-[#EC5200] p-4">
                      <p className="text-sm sm:text-base font-semibold text-orange-200 leading-snug">
                        {liveMeme.punchline}
                      </p>
                    </div>
                  </div>

                  {/* Mock Social Caption & Buttons */}
                  <div className="p-4 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <button
                          onClick={() => setGenLiked((prev) => !prev)}
                          className="inline-flex items-center gap-1 text-xs font-bold text-[#0A0A0A] hover:text-[#EC5200]"
                        >
                          <Heart
                            className={`w-4 h-4 ${
                              genLiked ? 'fill-[#EC5200] text-[#EC5200]' : ''
                            }`}
                          />
                          <span>{genLiked ? '84.3K' : '84.2K'}</span>
                        </button>
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-neutral-600">
                          <MessageCircle className="w-4 h-4" />
                          <span>1,420</span>
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-neutral-600">
                          <Send className="w-4 h-4 text-[#EC5200]" />
                          <span>36.8K</span>
                        </span>
                      </div>
                      <button
                        onClick={() => setGenSaved((prev) => !prev)}
                        className="text-[#0A0A0A] hover:text-[#EC5200]"
                        aria-label="Bookmark Meme Preview"
                      >
                        <Bookmark
                          className={`w-4 h-4 ${
                            genSaved ? 'fill-[#EC5200] text-[#EC5200]' : ''
                          }`}
                        />
                      </button>
                    </div>
                    <p className="text-xs text-neutral-700 leading-relaxed">
                      <strong className="text-[#0A0A0A]">{liveMeme.handle}</strong>{' '}
                      {liveMeme.caption}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 4: FIVE MEME MARKETING SERVICES WITH VISUAL MEME SHOWCASES
          Alternating Pure White & Obsidian Sections
      ===================================================================== */}
      <div id="meme-services">
        {MEME_SERVICES.map((svc) => {
          const isDark = svc.theme === 'dark';
          const isLeft = svc.imageSide === 'left';
          const mp = svc.memePreview;

          return (
            <section
              key={svc.id}
              className={`py-20 sm:py-24 border-b ${
                isDark
                  ? 'bg-[#0A0A0A] text-white border-neutral-800'
                  : 'bg-white text-[#0A0A0A] border-neutral-200'
              }`}
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                  {/* VISUAL MEME SHOWCASE FRAME (7 COLS) — ALWAYS CRISP PURE WHITE FRAME */}
                  <div className={`lg:col-span-7 ${isLeft ? 'lg:order-1' : 'lg:order-2'}`}>
                    <div className="rounded-3xl bg-white text-[#0A0A0A] border border-neutral-200 p-4 sm:p-6 shadow-2xl">
                      {/* Top Frame Header */}
                      <div className="flex items-center justify-between pb-3 mb-4 border-b border-neutral-200">
                        <span className="px-3 py-1 rounded-full bg-[#EC5200] text-white text-[10px] font-bold uppercase tracking-wider">
                          {svc.num} &bull; {mp.sector}
                        </span>
                        <div className="flex items-center gap-3 text-[11px] font-bold text-neutral-500">
                          <span className="inline-flex items-center gap-1">
                            <Heart className="w-3.5 h-3.5 text-[#EC5200] fill-[#EC5200]" />
                            {mp.likes}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Share2 className="w-3.5 h-3.5 text-[#0A0A0A]" />
                            {mp.shares}
                          </span>
                        </div>
                      </div>

                      {/* Meme Top Caption Strip */}
                      <div className="mb-3 px-1">
                        <p className="font-display text-base sm:text-lg font-bold text-[#0A0A0A] leading-snug">
                          {mp.topCaption}
                        </p>
                      </div>

                      {/* Template-Specific Visual Meme Viewport */}
                      {mp.templateType === 'split-compare' && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div className="rounded-2xl bg-neutral-100 border border-neutral-200 p-5 flex flex-col justify-between min-h-[190px]">
                            <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-500">
                              🐢 {mp.leftLabel}
                            </span>
                            <p className="text-sm font-semibold text-neutral-600 italic my-3">
                              {mp.leftText}
                            </p>
                            <span className="text-[10px] font-bold text-neutral-400">
                              Status: Trend already expired.
                            </span>
                          </div>
                          <div className="rounded-2xl bg-[#0A0A0A] text-white border-2 border-[#EC5200] p-5 flex flex-col justify-between min-h-[190px]">
                            <span className="text-[10px] font-bold uppercase tracking-widest text-[#EC5200]">
                              ⚡ {mp.rightLabel}
                            </span>
                            <p className="font-display text-sm sm:text-base font-bold text-white my-3">
                              {mp.rightText}
                            </p>
                            <span className="text-[10px] font-bold text-orange-300">
                              Status: Top of Explore Page.
                            </span>
                          </div>
                        </div>
                      )}

                      {mp.templateType === 'photo-meme' && (
                        <div className="relative h-64 sm:h-72 rounded-2xl overflow-hidden bg-[#0A0A0A]">
                          <img
                            src={mp.image}
                            onError={(e) => {
                              e.currentTarget.src = mp.fallback;
                            }}
                            alt={svc.title}
                            className="w-full h-full object-cover opacity-85"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                          <span className="absolute bottom-4 left-4 right-4 px-4 py-2.5 rounded-xl bg-[#EC5200] text-white font-display text-xs sm:text-sm font-bold tracking-wider uppercase text-center shadow-lg">
                            {mp.overlayBadge}
                          </span>
                        </div>
                      )}

                      {mp.templateType === 'chat-bubble' && (
                        <div className="rounded-2xl bg-[#0A0A0A] p-5 space-y-3">
                          <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 text-center pb-2 border-b border-white/10">
                            The Group Chat &bull; 3 Members Online
                          </p>
                          {mp.messages.map((m, idx) => (
                            <div
                              key={idx}
                              className={`flex flex-col ${
                                m.from === 'You' ? 'items-end' : 'items-start'
                              }`}
                            >
                              <span className="text-[10px] text-neutral-400 mb-1 px-1">
                                {m.from}
                              </span>
                              <div
                                className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs sm:text-sm font-medium ${
                                  m.from === 'You'
                                    ? 'bg-[#EC5200] text-white rounded-tr-none'
                                    : 'bg-white/10 text-white rounded-tl-none'
                                }`}
                              >
                                {m.text}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {mp.templateType === 'comment-thread' && (
                        <div className="rounded-2xl bg-neutral-50 border border-neutral-200 p-4 sm:p-5 space-y-3">
                          {mp.comments.map((c, idx) => (
                            <div
                              key={idx}
                              className={`rounded-xl p-3.5 flex items-start justify-between gap-3 ${
                                c.isBrand
                                  ? 'bg-[#0A0A0A] text-white border-l-4 border-l-[#EC5200]'
                                  : 'bg-white border border-neutral-200 text-[#0A0A0A]'
                              }`}
                            >
                              <div>
                                <p
                                  className={`text-[11px] font-bold ${
                                    c.isBrand ? 'text-[#EC5200]' : 'text-[#0A0A0A]'
                                  }`}
                                >
                                  {c.user} {c.isBrand ? '• Verified Brand Admin' : ''}
                                </p>
                                <p
                                  className={`text-xs sm:text-sm mt-1 ${
                                    c.isBrand ? 'text-white font-semibold' : 'text-neutral-700'
                                  }`}
                                >
                                  {c.text}
                                </p>
                              </div>
                              <span className="text-[10px] font-bold text-[#EC5200] shrink-0">
                                &#9829; {c.likes}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Bottom Punchline Strip */}
                      <div className="mt-4 pt-3 border-t border-neutral-200 flex items-center justify-between gap-3">
                        <p className="text-xs font-semibold text-neutral-700 italic">
                          {mp.bottomTag}
                        </p>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#EC5200] shrink-0">
                          M² Meme Format
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* CONTENT & DELIVERABLES COLUMN (5 COLS) */}
                  <div className={`lg:col-span-5 space-y-6 ${isLeft ? 'lg:order-2' : 'lg:order-1'}`}>
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-2xl bg-[#EC5200] text-white flex items-center justify-center shadow-lg shadow-[#EC5200]/25 shrink-0">
                        {renderServiceIcon(svc.iconKey, 'w-5 h-5')}
                      </div>
                      <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#EC5200]">
                        Pillar {svc.num} // {svc.badge}
                      </span>
                    </div>

                    <div>
                      <h2
                        className={`font-display text-3xl sm:text-4xl font-bold leading-tight ${
                          isDark ? 'text-white' : 'text-[#0A0A0A]'
                        }`}
                      >
                        {svc.title}
                      </h2>
                      <p
                        className={`font-editorial italic text-lg sm:text-xl mt-2.5 leading-snug ${
                          isDark ? 'text-orange-300' : 'text-[#EC5200]'
                        }`}
                      >
                        &ldquo;{svc.punchline}&rdquo;
                      </p>
                    </div>

                    <p
                      className={`text-sm sm:text-base leading-relaxed ${
                        isDark ? 'text-neutral-300' : 'text-neutral-600'
                      }`}
                    >
                      {svc.description}
                    </p>

                    {/* Pure White Deliverables Rectangle */}
                    <div className="rounded-2xl bg-white text-[#0A0A0A] border border-neutral-200 border-l-4 border-l-[#EC5200] p-5 shadow-md space-y-2.5">
                      <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#EC5200]">
                        What We Deliver
                      </p>
                      <ul className="space-y-2">
                        {svc.deliverables.map((d) => (
                          <li
                            key={d}
                            className="flex items-start gap-2.5 text-xs sm:text-sm font-medium text-neutral-800"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#EC5200] shrink-0 mt-0.5" />
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      onClick={() => openBriefModal(svc.title)}
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#EC5200] hover:bg-[#FF620F] text-white text-xs sm:text-sm font-bold transition-all shadow-lg shadow-[#EC5200]/25"
                    >
                      <span>Launch {svc.title}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* =====================================================================
          SECTION 5: FILTERABLE "HALL OF VIRAL FAME" MEME WALL (PURE WHITE)
      ===================================================================== */}
      <section className="py-20 sm:py-28 bg-neutral-50 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#EC5200]">
                Public Brand Humor Showcase
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0A0A0A] mt-2">
                How Different Industries Win With Memes
              </h2>
            </div>

            {/* Industry Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {['All', 'FMCG', 'Real Estate', 'Hospitality', 'Jewellery', 'Health Sector'].map(
                (cat) => (
                  <button
                    key={cat}
                    onClick={() => setWallFilter(cat)}
                    className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                      wallFilter === cat
                        ? 'bg-[#EC5200] text-white shadow-md shadow-[#EC5200]/25'
                        : 'bg-white border border-neutral-200 text-neutral-700 hover:border-[#EC5200]'
                    }`}
                  >
                    {cat}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredWall.map((item) => (
              <div
                key={item.id}
                onClick={() => setActiveLightboxMeme(item)}
                className="cursor-pointer group rounded-3xl bg-white border border-neutral-200 hover:border-[#EC5200] shadow-sm hover:shadow-xl transition-all p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3.5">
                    <span className="text-xs font-bold text-[#0A0A0A]">{item.brandTag}</span>
                    <span className="px-2.5 py-1 rounded-full bg-orange-50 text-[#EC5200] text-[10px] font-bold uppercase">
                      {item.industry}
                    </span>
                  </div>

                  {/* Stylized Meme Card Canvas */}
                  <div
                    className={`rounded-2xl p-5 min-h-[195px] flex flex-col justify-between ${
                      item.bgStyle === 'dark'
                        ? 'bg-[#0A0A0A] text-white'
                        : item.bgStyle === 'orange'
                        ? 'bg-[#EC5200] text-white'
                        : 'bg-neutral-100 text-[#0A0A0A] border border-neutral-200'
                    }`}
                  >
                    <span
                      className={`text-[10px] font-bold uppercase tracking-widest ${
                        item.bgStyle === 'orange'
                          ? 'text-white/80'
                          : 'text-[#EC5200]'
                      }`}
                    >
                      {item.format}
                    </span>
                    <div className="space-y-2.5 my-3">
                      <p className="font-display text-sm sm:text-base font-bold leading-snug">
                        {item.headline}
                      </p>
                      <p
                        className={`text-xs sm:text-sm font-medium leading-snug pt-2 border-t ${
                          item.bgStyle === 'light'
                            ? 'border-neutral-300 text-neutral-700'
                            : 'border-white/15 text-white/90'
                        }`}
                      >
                        {item.punchline}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Card Footer */}
                <div className="mt-4 pt-3 border-t border-neutral-100 flex items-center justify-between text-xs">
                  <span className="font-bold text-[#EC5200] inline-flex items-center gap-1">
                    <TrendingUp className="w-3.5 h-3.5" />
                    {item.metric}
                  </span>
                  <span className="font-bold text-[#0A0A0A] group-hover:text-[#EC5200] inline-flex items-center gap-1">
                    <span>Why It Worked</span>
                    <Maximize2 className="w-3 h-3" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 6: THE "ZERO CRINGE" 4-STEP PROCESS (OBSIDIAN + WHITE CARDS)
      ===================================================================== */}
      <section className="py-20 bg-[#0A0A0A] text-white border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.22em] text-[#EC5200]">
              <ShieldCheck className="w-4 h-4" />
              <span>Our Brand-Safe Comedy Engine</span>
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2">
              Funny Enough to Go Viral. Smart Enough to Protect Your Brand.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ZERO_CRINGE_PROCESS.map((p) => (
              <div
                key={p.step}
                className="rounded-2xl bg-white text-[#0A0A0A] border border-neutral-200 border-t-4 border-t-[#EC5200] p-6 shadow-lg"
              >
                <span className="font-display text-xs font-bold text-[#EC5200]">
                  STEP {p.step}
                </span>
                <h3 className="font-display text-lg font-bold text-[#0A0A0A] mt-2">{p.title}</h3>
                <p className="text-xs sm:text-sm text-neutral-600 mt-2 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 7: CLOSING CTA BANNER (PURE WHITE SURROUND + ORANGE BANNER)
      ===================================================================== */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-br from-[#EC5200] to-orange-700 p-8 sm:p-14 text-center space-y-5 shadow-2xl">
            <span className="inline-block px-3.5 py-1 rounded-full bg-white/15 text-white text-[11px] font-bold uppercase tracking-[0.22em]">
              Msquaremedia Meme Lab
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-white max-w-3xl mx-auto leading-tight">
              Ready to Turn Your Brand Into Everyone&rsquo;s Favorite Group Chat Forward?
            </h2>
            <p className="text-sm sm:text-base text-white/90 max-w-xl mx-auto leading-relaxed">
              Let our cultural strategists pitch 5 hilarious, brand-safe meme concepts tailored specifically to your products and audience.
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-3">
              <button
                onClick={() => openBriefModal('Full Meme Marketing Engine')}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white hover:bg-neutral-100 text-[#0A0A0A] text-xs sm:text-sm font-bold tracking-wide transition-all shadow-xl"
              >
                <span>Make My Brand Famous &amp; Funny</span>
                <ArrowRight className="w-4 h-4 text-[#EC5200]" />
              </button>
              <button
                onClick={() => scrollToSection('live-meme-studio')}
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-white/15 hover:bg-white/25 text-white text-xs sm:text-sm font-bold tracking-wide transition-all"
              >
                <Repeat className="w-4 h-4" />
                <span>Test Another Meme</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          MEME BREAKDOWN LIGHTBOX MODAL (PURE WHITE)
      ===================================================================== */}
      {activeLightboxMeme && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveLightboxMeme(null)}
        >
          <div
            className="bg-white text-[#0A0A0A] rounded-3xl max-w-xl w-full shadow-2xl border border-neutral-200 p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <span className="px-3 py-1 rounded-full bg-[#EC5200] text-white text-[10px] font-bold uppercase tracking-wider">
                  {activeLightboxMeme.industry} &bull; {activeLightboxMeme.format}
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0A0A0A] mt-2">
                  {activeLightboxMeme.brandTag}
                </h3>
              </div>
              <button
                onClick={() => setActiveLightboxMeme(null)}
                className="w-9 h-9 rounded-full bg-neutral-100 hover:bg-neutral-200 text-[#0A0A0A] flex items-center justify-center shrink-0"
                aria-label="Close Breakdown"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="rounded-2xl bg-[#0A0A0A] text-white p-6 space-y-3 mb-5">
              <p className="font-display text-base sm:text-lg font-bold leading-snug">
                {activeLightboxMeme.headline}
              </p>
              <p className="text-sm text-orange-300 font-semibold pt-2 border-t border-white/15">
                {activeLightboxMeme.punchline}
              </p>
            </div>

            <div className="rounded-2xl bg-neutral-50 border border-neutral-200 border-l-4 border-l-[#EC5200] p-5 mb-6 space-y-1.5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#EC5200]">
                Why This Meme Converted ({activeLightboxMeme.metric})
              </p>
              <p className="text-sm text-neutral-700 leading-relaxed">
                {activeLightboxMeme.whyItWorked}
              </p>
            </div>

            <div className="flex flex-wrap justify-between items-center gap-3">
              <div className="flex items-center gap-4 text-xs font-bold text-neutral-500">
                <span className="inline-flex items-center gap-1">
                  <Heart className="w-4 h-4 text-[#EC5200] fill-[#EC5200]" />
                  {activeLightboxMeme.likes}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Share2 className="w-4 h-4 text-[#0A0A0A]" />
                  {activeLightboxMeme.shares}
                </span>
              </div>
              <button
                onClick={() => {
                  const ind = activeLightboxMeme.industry;
                  setActiveLightboxMeme(null);
                  openBriefModal(
                    `${ind} Meme Marketing Campaign`,
                    `Loved the ${ind} meme showcase. Let's brainstorm funny public campaigns for our brand!`
                  );
                }}
                className="px-6 py-2.5 rounded-full bg-[#EC5200] hover:bg-[#FF620F] text-white text-xs font-bold"
              >
                Create This For My Brand &rarr;
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          INTERACTIVE MEME MARKETING BRIEF MODAL (PURE WHITE, ZERO ALERT())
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
                  Msquaremedia Meme Lab Desk
                </span>
                <h3 className="font-display text-2xl font-bold text-[#0A0A0A] mt-1">
                  Let&rsquo;s Make Your Brand Go Viral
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
                  Brief Received — Meme Brainstorm Initiated!
                </p>
                <h4 className="font-display text-lg font-bold text-[#0A0A0A]">
                  Our Cultural Strategists Are Already Cooking.
                </h4>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                  Thank you for connecting with Msquaremedia. We will review your brand voice and get back shortly with funny, brand-safe campaign ideas.
                </p>
                <button
                  onClick={() => setBriefModalOpen(false)}
                  className="mt-2 px-6 py-2.5 rounded-full bg-[#EC5200] text-white text-xs font-bold"
                >
                  Back to Meme Marketing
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
                      Brand / Instagram Handle *
                    </label>
                    <input
                      type="text"
                      required
                      value={briefForm.brand}
                      onChange={(e) => setBriefForm({ ...briefForm, brand: e.target.value })}
                      placeholder="@yourbrand"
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
                    Meme Campaign Focus
                  </label>
                  <select
                    value={briefForm.focus}
                    onChange={(e) => setBriefForm({ ...briefForm, focus: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 border border-neutral-300 text-sm focus:outline-none focus:border-[#EC5200]"
                  >
                    <option value="Full Meme Marketing Engine">Full Meme Marketing Engine</option>
                    <option value="Moment Marketing & Trend Hijacking">
                      01. Moment Marketing &amp; Trend Hijacking
                    </option>
                    <option value="Relatable Brand & Product Memes">
                      02. Relatable Brand &amp; Product Memes
                    </option>
                    <option value="Meme Page Seeding & Network Waves">
                      03. Meme Page Seeding &amp; Network Waves
                    </option>
                    <option value="Video Memes & Trending Reel Remixes">
                      04. Video Memes &amp; Trending Reel Remixes
                    </option>
                    <option value="Brand-Safe Savagery & Comment Banter">
                      05. Brand-Safe Savagery &amp; Comment Banter
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1">
                    What Does Your Brand Sell &amp; How Bold Can We Go?
                  </label>
                  <textarea
                    rows={3}
                    value={briefForm.notes}
                    onChange={(e) => setBriefForm({ ...briefForm, notes: e.target.value })}
                    placeholder="Tell us your vibe (playful, witty, savage-yet-classy) and key products..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 border border-neutral-300 text-sm focus:outline-none focus:border-[#EC5200]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-[#EC5200] hover:bg-[#FF620F] text-white text-sm font-bold transition-all shadow-lg shadow-[#EC5200]/25"
                >
                  <Send className="w-4 h-4" />
                  <span>Send My Meme Brief</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}