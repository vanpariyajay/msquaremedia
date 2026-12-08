import React, { useState, useEffect, useRef } from 'react';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Heart,
  MessageCircle,
  Share2,
  Users,
  TrendingUp,
  Eye,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  ArrowDownRight,
  Send,
  Star,
  Award,
  Video,
  Camera,
  MapPin,
  ChevronDown,
  X,
  Check,
  Target,
  Megaphone,
  Briefcase,
  Layers,
  Clock
} from 'lucide-react';

// ============================================================================
// DATA MODELS — MSQUAREMEDIA INFLUENCER MARKETING PAGE (ZERO PRICING)
// ============================================================================

const IMPACT_METRICS = [
  {
    value: '25K+',
    label: 'Verified Influencers',
    sub: 'Vetted nano, micro, macro & celebrity creators across India with zero fake-follower inflation.',
    iconKey: 'users'
  },
  {
    value: '10M+',
    label: 'Reach for Brands',
    sub: 'Cumulative high-intent organic, regional, and ad-whitelisted views engineered for recall.',
    iconKey: 'eye'
  },
  {
    value: '5x',
    label: 'Sales Growth',
    sub: 'Average revenue and store-footfall velocity lift through conversion-scripted creator funnels.',
    iconKey: 'trending'
  }
];

const WHY_INFLUENCER_MATTERS = [
  {
    num: '01',
    title: 'Trust Outperforms Banner Ads',
    desc: 'Modern buyers scroll past polished corporate ads in under a second. When a creator they follow and admire recommends your product, buyer skepticism drops immediately.'
  },
  {
    num: '02',
    title: 'Hyper-Local & Vernacular Persuasion',
    desc: 'From metro luxury audiences to Tier-2 and Tier-3 regional markets, local creators speak your customer’s exact language, cultural context, and buying triggers.'
  },
  {
    num: '03',
    title: 'Creator Reels Fuel Paid Ad ROAS',
    desc: 'We secure full ad-whitelisting rights so top-performing influencer Reels run as targeted Meta Partnership Ads—consistently slashing acquisition costs.'
  },
  {
    num: '04',
    title: 'Faster Discovery-to-Purchase Cycle',
    desc: 'Seeing real demonstrations, unboxings, try-ons, and showroom tours answers buyer questions visually—turning passive viewers into WhatsApp inquiries and orders.'
  }
];

// Playable Influencer Reels Showcase Data
const INFLUENCER_REELS = [
  {
    id: 'reel-1',
    creatorName: 'Ananya Mehta',
    handle: '@ananya.luxe',
    followers: '285K',
    industry: 'Jewellery',
    city: 'Ahmedabad & Mumbai',
    campaignTitle: 'Bridal Heritage Collection Try-On',
    views: '1.4M',
    likes: '89.2K',
    shares: '24.6K',
    resultBadge: '3.9x Showroom Visits',
    durationSec: 15,
    captionOverlay: 'POV: Finding the bridal choker that steals the entire sangeet.',
    poster:
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=85',
    fallbackPoster:
      'https://placehold.co/600x1060/141414/EC5200?text=Jewellery+Creator+Reel',
    videoUrl:
      'https://assets.mixkit.co/videos/preview/mixkit-woman-modeling-jewelry-in-a-studio-34487-large.mp4'
  },
  {
    id: 'reel-2',
    creatorName: 'Rohan Kapoor',
    handle: '@rohan.eats',
    followers: '162K',
    industry: 'Hospitality',
    city: 'Ahmedabad & Surat',
    campaignTitle: 'Fine-Dining Courtyard Tasting Tour',
    views: '940K',
    likes: '61.5K',
    shares: '31.8K',
    resultBadge: '94% Weekend Bookings',
    durationSec: 18,
    captionOverlay: 'This hidden courtyard cafe just upgraded Ahmedabad weekend plans.',
    poster:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=85',
    fallbackPoster:
      'https://placehold.co/600x1060/141414/EC5200?text=Hospitality+Creator+Reel',
    videoUrl:
      'https://assets.mixkit.co/videos/preview/mixkit-waiter-serving-food-in-a-restaurant-43375-large.mp4'
  },
  {
    id: 'reel-3',
    creatorName: 'Kavya Deshmukh',
    handle: '@kavya.glows',
    followers: '410K',
    industry: 'FMCG',
    city: 'Pan-India',
    campaignTitle: 'Morning Routine Botanical Drop',
    views: '2.1M',
    likes: '134K',
    shares: '48.2K',
    resultBadge: '5.2x Storefront ROAS',
    durationSec: 15,
    captionOverlay: '30-second honest test of the botanical serum everyone is talking about.',
    poster:
      'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=800&q=85',
    fallbackPoster:
      'https://placehold.co/600x1060/141414/EC5200?text=FMCG+Creator+Reel',
    videoUrl:
      'https://assets.mixkit.co/videos/preview/mixkit-woman-applying-cream-to-her-face-42651-large.mp4'
  },
  {
    id: 'reel-4',
    creatorName: 'Dr. Siddharth Rao',
    handle: '@dr.sidwellness',
    followers: '95K',
    industry: 'Healthcare Industries',
    city: 'Gujarat & Maharashtra',
    campaignTitle: 'Preventive Care Myth-Busting Series',
    views: '620K',
    likes: '42.8K',
    shares: '29.1K',
    resultBadge: '4.1x Clinic Appointments',
    durationSec: 20,
    captionOverlay: 'Stop guessing symptoms online — 3 checkups every adult needs yearly.',
    poster:
      'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=85',
    fallbackPoster:
      'https://placehold.co/600x1060/141414/EC5200?text=Healthcare+Creator+Reel',
    videoUrl:
      'https://assets.mixkit.co/videos/preview/mixkit-doctor-talking-on-a-video-call-42597-large.mp4'
  },
  {
    id: 'reel-5',
    creatorName: 'Devansh Joshi',
    handle: '@devansh.styles',
    followers: '78K',
    industry: 'Retail Shop',
    city: 'Rajkot & Ahmedabad',
    campaignTitle: 'Flagship Retail Festive Walk-In Reel',
    views: '510K',
    likes: '33.4K',
    shares: '19.5K',
    resultBadge: '320+ Weekend Walk-Ins',
    durationSec: 15,
    captionOverlay: 'Under-the-radar festive collection drop you need to visit this week.',
    poster:
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=85',
    fallbackPoster:
      'https://placehold.co/600x1060/141414/EC5200?text=Retail+Shop+Reel',
    videoUrl:
      'https://assets.mixkit.co/videos/preview/mixkit-young-woman-shopping-for-clothes-in-a-store-43568-large.mp4'
  }
];

// Exact Follower Criteria Tiers (0 to 1K continuously up to 500K to 1M+)
const FOLLOWER_CRITERIA_TIERS = [
  {
    id: '0-1k',
    range: '0 to 1K',
    tierName: 'Seed & UGC Creators',
    bestFor: 'Authentic product reviews, hyper-local seeding & mass UGC volume'
  },
  {
    id: '1k-10k',
    range: '1K to 10K',
    tierName: 'Nano Influencers',
    bestFor: 'High-trust community engagement & local retail footfall'
  },
  {
    id: '10k-50k',
    range: '10K to 50K',
    tierName: 'Micro Influencers',
    bestFor: 'Niche authority, high conversion rates & targeted Reels'
  },
  {
    id: '50k-100k',
    range: '50K to 100K',
    tierName: 'Mid-Tier Creators',
    bestFor: 'Regional category dominance & whitelisted performance ads'
  },
  {
    id: '100k-500k',
    range: '100K to 500K',
    tierName: 'Macro Influencers',
    bestFor: 'Major brand launches, showroom openings & viral reach'
  },
  {
    id: '500k-1m+',
    range: '500K to 1M+',
    tierName: 'Mega & Celebrity Talent',
    bestFor: 'National prestige, festive campaigns & mass recall'
  }
];

// Exact Required Industries
const REQUIRED_INDUSTRIES = [
  { id: 'FMCG', label: 'FMCG', sub: 'Food, Beverages & Daily Essentials' },
  { id: 'Retail Shop', label: 'Retail Shop', sub: 'Showrooms, Boutiques & Local Outlets' },
  { id: 'Hospitality', label: 'Hospitality', sub: 'Hotels, Resorts, Cafes & Dining' },
  { id: 'Healthcare Industries', label: 'Healthcare Industries', sub: 'Hospitals, Clinics & Wellness' },
  { id: 'Jewellery', label: 'Jewellery', sub: 'Gold, Diamond & Heritage Luxury' }
];

// Exact 6 Model Showcase Categories & Curated Talent Profiles
const MODEL_CATEGORIES = [
  {
    id: 'Jewellery',
    label: 'Jewellery',
    tagline: 'Graceful bridal, ethnic & macro luxury models engineered for fine gold and diamond shoots.'
  },
  {
    id: 'Business Showcase',
    label: 'Business Showcase',
    tagline: 'Confident corporate presenters and walkthrough talent for factories, real estate, and retail tours.'
  },
  {
    id: 'Front Model',
    label: 'Front Model',
    tagline: 'High-impact visual faces for store hoardings, hero banners, e-commerce catalogs, and ads.'
  },
  {
    id: 'Anchor',
    label: 'Anchor',
    tagline: 'Articulate bilingual hosts for showroom launches, podcast reels, corporate events, and live coverage.'
  },
  {
    id: 'Magazine',
    label: 'Magazine',
    tagline: 'Editorial high-fashion talent tailored for luxury lookbooks, cover features, and couture campaigns.'
  },
  {
    id: 'Brand Face',
    label: 'Brand Face',
    tagline: 'Exclusive long-term brand ambassadors who embody your identity across digital, print, and OOH.'
  }
];

const MODEL_ROSTER = [
  // Jewellery
  {
    id: 'm-jewel-1',
    category: 'Jewellery',
    name: 'Meera Rathore',
    role: 'Bridal & Heritage Jewellery Model',
    city: 'Ahmedabad / Jaipur',
    specs: 'Close-Up Macro Ready • Ethnic & Couture',
    experience: '45+ Jewellery Campaigns',
    image:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=700&q=85',
    fallback: 'https://placehold.co/600x760/141414/EC5200?text=Jewellery+Model+01'
  },
  {
    id: 'm-jewel-2',
    category: 'Jewellery',
    name: 'Diya Malhotra',
    role: 'Contemporary Diamond & Fine Luxury Model',
    city: 'Mumbai / Surat',
    specs: 'Studio & Daylight Lookbooks • Hand Macro',
    experience: '30+ Luxury Showrooms',
    image:
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=700&q=85',
    fallback: 'https://placehold.co/600x760/141414/EC5200?text=Jewellery+Model+02'
  },
  {
    id: 'm-jewel-3',
    category: 'Jewellery',
    name: 'Rhea Chauhan',
    role: 'Festive & Gold Collection Showcase Model',
    city: 'Rajkot / Ahmedabad',
    specs: 'Reels & Hoarding Specialist • Festive Styling',
    experience: '28+ Bridal Films',
    image:
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=700&q=85',
    fallback: 'https://placehold.co/600x760/141414/EC5200?text=Jewellery+Model+03'
  },

  // Business Showcase
  {
    id: 'm-biz-1',
    category: 'Business Showcase',
    name: 'Aarav Patel',
    role: 'Corporate & Retail Walkthrough Presenter',
    city: 'Ahmedabad',
    specs: 'English / Hindi / Gujarati • Teleprompter Pro',
    experience: '60+ Business Films',
    image:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=700&q=85',
    fallback: 'https://placehold.co/600x760/141414/EC5200?text=Business+Showcase+01'
  },
  {
    id: 'm-biz-2',
    category: 'Business Showcase',
    name: 'Naina Kulkarni',
    role: 'Hospitality, Clinic & Commercial Host',
    city: 'Ahmedabad / Pune',
    specs: 'Brand Walkthroughs • Founder Interviews',
    experience: '40+ Brand Explainers',
    image:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=700&q=85',
    fallback: 'https://placehold.co/600x760/141414/EC5200?text=Business+Showcase+02'
  },
  {
    id: 'm-biz-3',
    category: 'Business Showcase',
    name: 'Kabir Shah',
    role: 'Real Estate & Industrial Showcase Talent',
    city: 'Gujarat / Pan-India',
    specs: 'Site Tours • Drone & Lifestyle Integration',
    experience: '35+ Project Launches',
    image:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=700&q=85',
    fallback: 'https://placehold.co/600x760/141414/EC5200?text=Business+Showcase+03'
  },

  // Front Model
  {
    id: 'm-front-1',
    category: 'Front Model',
    name: 'Tara Oberoi',
    role: 'Hero Campaign & E-Commerce Front Model',
    city: 'Mumbai / Ahmedabad',
    specs: 'Website Hero Banners • Storefront Hoardings',
    experience: '50+ D2C Catalogs',
    image:
      'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=700&q=85',
    fallback: 'https://placehold.co/600x760/141414/EC5200?text=Front+Model+01'
  },
  {
    id: 'm-front-2',
    category: 'Front Model',
    name: 'Vihaan Nair',
    role: 'Apparel, FMCG & Lifestyle Lead Model',
    city: 'Ahmedabad / Bangalore',
    specs: 'High-Contrast Studio & Outdoor Campaigns',
    experience: '38+ National Ads',
    image:
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=700&q=85',
    fallback: 'https://placehold.co/600x760/141414/EC5200?text=Front+Model+02'
  },
  {
    id: 'm-front-3',
    category: 'Front Model',
    name: 'Sanya Verma',
    role: 'Commercial Packaging & Ad Lead Face',
    city: 'Delhi / Gujarat',
    specs: 'Expressive Product Holding • Reels & Print',
    experience: '42+ Commercial Shoots',
    image:
      'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=700&q=85',
    fallback: 'https://placehold.co/600x760/141414/EC5200?text=Front+Model+03'
  },

  // Anchor
  {
    id: 'm-anchor-1',
    category: 'Anchor',
    name: 'Priyanka Joshi',
    role: 'Corporate, Launch & Reels Anchor',
    city: 'Ahmedabad / Rajkot',
    specs: 'Fluent English, Hindi & Gujarati • High Energy',
    experience: '120+ Live Events & Reels',
    image:
      'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=700&q=85',
    fallback: 'https://placehold.co/600x760/141414/EC5200?text=Anchor+01'
  },
  {
    id: 'm-anchor-2',
    category: 'Anchor',
    name: 'Raghav Trivedi',
    role: 'Showroom Opening & Vox-Pop Host',
    city: 'Surat / Ahmedabad',
    specs: 'Street Interviews • Brand Launch Hosting',
    experience: '85+ Brand Activations',
    image:
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=700&q=85',
    fallback: 'https://placehold.co/600x760/141414/EC5200?text=Anchor+02'
  },
  {
    id: 'm-anchor-3',
    category: 'Anchor',
    name: 'Isha Sengupta',
    role: 'Luxury Hospitality & Podcast Anchor',
    city: 'Mumbai / Pan-India',
    specs: 'Editorial Interviews • VIP Event Hosting',
    experience: '70+ Executive Shows',
    image:
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=700&q=85',
    fallback: 'https://placehold.co/600x760/141414/EC5200?text=Anchor+03'
  },

  // Magazine
  {
    id: 'm-mag-1',
    category: 'Magazine',
    name: 'Alisha Kapoor',
    role: 'High-Fashion & Editorial Magazine Model',
    city: 'Mumbai / Delhi',
    specs: 'Couture Lookbooks • Architectural Posing',
    experience: '22+ Print Editorials',
    image:
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=700&q=85',
    fallback: 'https://placehold.co/600x760/141414/EC5200?text=Magazine+Model+01'
  },
  {
    id: 'm-mag-2',
    category: 'Magazine',
    name: 'Zoya Merchant',
    role: 'Cover Feature & Luxury Lifestyle Talent',
    city: 'Ahmedabad / Mumbai',
    specs: 'Editorial Lighting • High-Art Direction',
    experience: '19+ Magazine Spreads',
    image:
      'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=700&q=85',
    fallback: 'https://placehold.co/600x760/141414/EC5200?text=Magazine+Model+02'
  },
  {
    id: 'm-mag-3',
    category: 'Magazine',
    name: 'Arjun Malhotra',
    role: 'Menswear & Luxury Watch Editorial Model',
    city: 'Delhi / Bangalore',
    specs: 'Monochrome & Editorial Print Campaigns',
    experience: '25+ Editorial Shoots',
    image:
      'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=700&q=85',
    fallback: 'https://placehold.co/600x760/141414/EC5200?text=Magazine+Model+03'
  },

  // Brand Face
  {
    id: 'm-face-1',
    category: 'Brand Face',
    name: 'Niharika Jadeja',
    role: 'Exclusive Regional & National Brand Face',
    city: 'Gujarat / Mumbai',
    specs: 'Annual Retainer • OOH, Digital & TVC Ready',
    experience: '12+ Long-Term Brand Deals',
    image:
      'https://images.unsplash.com/photo-1524502397800-2eeaad7c3fe5?auto=format&fit=crop&w=700&q=85',
    fallback: 'https://placehold.co/600x760/141414/EC5200?text=Brand+Face+01'
  },
  {
    id: 'm-face-2',
    category: 'Brand Face',
    name: 'Siddhant Bhatt',
    role: 'Lifestyle & Modern D2C Brand Ambassador',
    city: 'Ahmedabad / Pan-India',
    specs: 'Consistent Face Across Reels, Web & Packaging',
    experience: '15+ Flagship Campaigns',
    image:
      'https://images.unsplash.com/photo-1504257432389-52343af06ae3?auto=format&fit=crop&w=700&q=85',
    fallback: 'https://placehold.co/600x760/141414/EC5200?text=Brand+Face+02'
  },
  {
    id: 'm-face-3',
    category: 'Brand Face',
    name: 'Kiara Solanki',
    role: 'Beauty, Jewellery & Hospitality Brand Face',
    city: 'Mumbai / Gujarat',
    specs: 'Multi-Quarter Exclusivity • Full Usage Rights',
    experience: '18+ Signature Brand Deals',
    image:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=700&q=85',
    fallback: 'https://placehold.co/600x760/141414/EC5200?text=Brand+Face+03'
  }
];

const EXECUTION_WORKFLOW = [
  {
    step: '01',
    title: 'Audience Authenticity Audit',
    desc: 'We vet every creator for real engagement, regional demographic match, and zero bot followers before shortlisting.'
  },
  {
    step: '02',
    title: 'Hook & Conversion Scripting',
    desc: 'Instead of awkward robotic reads, our strategists craft natural 3-second hooks and buyer-focused narratives.'
  },
  {
    step: '03',
    title: 'Contracting & ASCI Compliance',
    desc: 'Complete legal management covering deliverables, timelines, exclusivity, ASCI guidelines, and ad-usage rights.'
  },
  {
    step: '04',
    title: 'Production & Synchronized Launch',
    desc: 'End-to-end shoot coordination, creative quality checks, and timed publishing waves to dominate local feeds.'
  },
  {
    step: '05',
    title: 'Paid Whitelisting & ROI Report',
    desc: 'We amplify top-performing Reels via Meta Partnership Ads and deliver transparent reach, click, and sales reporting.'
  }
];

const FAQ_ITEMS = [
  {
    q: 'How does Msquaremedia guarantee that the 25K+ influencers are genuinely verified?',
    a: 'Every influencer in our ecosystem passes a multi-point audit checking audience geography, comment quality, view-to-follower consistency, and historical brand performance—eliminating fake-follower accounts before a single rupee is committed.'
  },
  {
    q: 'Can we run a hyper-local campaign for a single city retail shop or showroom?',
    a: 'Yes. Selecting our 0–1K, 1K–10K, and 10K–50K local creator tiers combined with city-specific anchors and showroom walk-in Reels is one of the fastest ways to drive real weekend footfall for Retail Shops, Jewellery showrooms, and Hospitality outlets.'
  },
  {
    q: 'Can we use the influencer Reels and model shoots in our paid Meta and Google ads?',
    a: 'Absolutely. We negotiate clean digital usage and Meta ad-whitelisting rights upfront so your winning creator videos and model showcase shoots can be scaled directly into high-ROI paid performance campaigns.'
  },
  {
    q: 'What is the difference between hiring an Influencer and booking a Showcase Model?',
    a: 'Influencers bring both content creation and their own built-in audience distribution. Showcase Models (Jewellery, Front Model, Anchor, Magazine, Brand Face) are cast specifically to represent your brand in professional photo shoots, ad films, hoardings, and events with full brand ownership.'
  }
];

// ============================================================================
// REUSABLE PLAYABLE INFLUENCER REEL CARD COMPONENT
// Supports Real HTML5 <video> Playback + Automatic Animated Reel Fallback
// ============================================================================

const PlayableReelCard = ({
  reel,
  isPlaying,
  isMuted,
  onTogglePlay,
  onToggleMute,
  onBookSimilar
}) => {
  const videoRef = useRef(null);
  const [videoFailed, setVideoFailed] = useState(false);
  const [progress, setProgress] = useState(0);
  const [liked, setLiked] = useState(false);

  // Sync HTML5 video element with active playing state
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || videoFailed) return;

    if (isPlaying) {
      const playPromise = vid.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // If browser/sandbox blocks direct MP4 playback, seamlessly switch to animated simulation
          setVideoFailed(true);
        });
      }
    } else {
      vid.pause();
    }
  }, [isPlaying, videoFailed]);

  // Keep mute status synchronized
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
    }
  }, [isMuted]);

  // Smooth progress ticker (works both for animated fallback & as visual scrubber)
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      if (videoRef.current && !videoFailed && videoRef.current.duration) {
        const pct = (videoRef.current.currentTime / videoRef.current.duration) * 100;
        setProgress(isNaN(pct) ? 0 : pct);
      } else {
        setProgress((prev) => (prev >= 100 ? 0 : prev + 100 / (reel.durationSec * 10)));
      }
    }, 100);
    return () => clearInterval(interval);
  }, [isPlaying, videoFailed, reel.durationSec]);

  const currentSeconds = Math.min(
    reel.durationSec,
    Math.floor((progress / 100) * reel.durationSec)
  );

  return (
    <div className="rounded-3xl bg-white text-[#0A0A0A] border border-neutral-200 p-3 shadow-xl flex flex-col justify-between group transition-all hover:border-[#EC5200]">
      {/* 9:16 Vertical Reel Viewport */}
      <div
        onClick={onTogglePlay}
        className="relative aspect-[9/15] rounded-2xl overflow-hidden bg-[#0A0A0A] cursor-pointer select-none"
      >
        {/* Top Progress Bar */}
        <div className="absolute top-2.5 left-3 right-3 h-1 bg-white/25 rounded-full overflow-hidden z-30">
          <div
            className="h-full bg-[#EC5200] transition-all duration-100"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Real HTML5 Video Layer (with graceful fallback to animated motion poster) */}
        {!videoFailed ? (
          <video
            ref={videoRef}
            src={reel.videoUrl}
            poster={reel.poster}
            playsInline
            loop
            muted={isMuted}
            onError={() => setVideoFailed(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <img
            src={reel.poster}
            onError={(e) => {
              e.currentTarget.src = reel.fallbackPoster;
            }}
            alt={reel.campaignTitle}
            className={`w-full h-full object-cover transition-transform duration-[6000ms] ease-linear ${
              isPlaying ? 'scale-110 brightness-105' : 'scale-100'
            }`}
          />
        )}

        {/* Cinematic Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/15 to-black/45 pointer-events-none z-10" />

        {/* Top Badges: Industry + Audio Mute Toggle */}
        <div className="absolute top-5 left-3 right-3 flex items-center justify-between z-20">
          <span className="px-2.5 py-1 rounded-full bg-[#EC5200] text-white text-[10px] font-bold uppercase tracking-wider shadow">
            {reel.industry}
          </span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleMute();
            }}
            className="w-8 h-8 rounded-full bg-black/65 hover:bg-[#EC5200] text-white flex items-center justify-center backdrop-blur transition-colors"
            aria-label={isMuted ? 'Unmute Reel' : 'Mute Reel'}
          >
            {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
          </button>
        </div>

        {/* Center Play/Pause Button Overlay */}
        <div
          className={`absolute inset-0 flex items-center justify-center z-20 transition-opacity duration-200 ${
            isPlaying ? 'opacity-0 group-hover:opacity-100' : 'opacity-100'
          }`}
        >
          <div className="w-14 h-14 rounded-full bg-[#EC5200]/95 text-white flex items-center justify-center shadow-2xl ring-4 ring-white/25 transition-transform group-hover:scale-105">
            {isPlaying ? (
              <Pause className="w-6 h-6 fill-white" />
            ) : (
              <Play className="w-6 h-6 fill-white ml-0.5" />
            )}
          </div>
        </div>

        {/* Live Playing Kinetic Subtitle + Audio Bars */}
        {isPlaying && (
          <div className="absolute bottom-28 left-3 right-3 z-20 pointer-events-none">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-black/75 backdrop-blur border border-[#EC5200]/60 text-[10px] text-white font-semibold mb-1.5">
              <span className="flex items-end gap-0.5 h-2.5">
                <span className="w-0.5 bg-[#EC5200] h-full animate-pulse" />
                <span className="w-0.5 bg-white h-2/3 animate-pulse" />
                <span className="w-0.5 bg-[#EC5200] h-full animate-pulse" />
              </span>
              <span>
                Playing Reel &bull; 0:{String(currentSeconds).padStart(2, '0')} / 0:{reel.durationSec}
              </span>
            </div>
            <p className="text-xs font-bold text-white bg-black/60 backdrop-blur px-2.5 py-1.5 rounded-lg leading-snug">
              &ldquo;{reel.captionOverlay}&rdquo;
            </p>
          </div>
        )}

        {/* Bottom Creator Info + Right Social Rail */}
        <div className="absolute bottom-3 left-3 right-3 z-20 flex items-end justify-between gap-2 text-white">
          <div className="min-w-0">
            <span className="inline-block px-2 py-0.5 rounded bg-white text-[#0A0A0A] text-[9px] font-bold uppercase tracking-wider mb-1.5">
              {reel.resultBadge}
            </span>
            <p className="font-display text-sm font-bold leading-tight truncate">
              {reel.creatorName}
            </p>
            <p className="text-[11px] text-orange-300 font-semibold truncate">
              {reel.handle} &bull; {reel.followers}
            </p>
          </div>

          <div className="flex flex-col items-center gap-2 shrink-0">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setLiked((prev) => !prev);
              }}
              className="flex flex-col items-center text-[10px] font-bold"
              aria-label="Like Reel"
            >
              <Heart
                className={`w-4 h-4 ${
                  liked ? 'fill-[#EC5200] text-[#EC5200]' : 'text-white'
                }`}
              />
              <span>{reel.likes}</span>
            </button>
            <div className="flex flex-col items-center text-[10px] font-bold">
              <Eye className="w-4 h-4 text-white" />
              <span>{reel.views}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Card Footer Under Reel */}
      <div className="pt-3 px-1 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <p className="font-display text-xs font-bold text-[#0A0A0A] truncate">
            {reel.campaignTitle}
          </p>
          <span className="text-[10px] font-semibold text-neutral-500 shrink-0">
            {reel.city.split('&')[0]}
          </span>
        </div>
        <button
          onClick={() => onBookSimilar(reel)}
          className="w-full py-2 rounded-xl bg-neutral-100 hover:bg-[#EC5200] text-[#0A0A0A] hover:text-white text-[11px] font-bold transition-colors"
        >
          Book Similar Creator &rarr;
        </button>
      </div>
    </div>
  );
};

// ============================================================================
// MAIN APPLICATION — MSQUAREMEDIA INFLUENCER MARKETING PAGE
// ============================================================================

export default function InfluencerMarketingPage() {
  // Playable Reels State
  const [reelFilter, setReelFilter] = useState('All');
  const [activeReelId, setActiveReelId] = useState('reel-1');
  const [isReelsMuted, setIsReelsMuted] = useState(true);

  // Middle Client Campaign Requirement Form State
  const [selectedFollowerTiers, setSelectedFollowerTiers] = useState(['10k-50k', '50k-100k']);
  const [selectedIndustries, setSelectedIndustries] = useState(['Jewellery']);
  const [campaignForm, setCampaignForm] = useState({
    fullName: '',
    brandName: '',
    email: '',
    phone: '',
    city: '',
    creatorCount: '5 – 15 Creators',
    objective: 'Sales Growth & Direct Conversions',
    notes: ''
  });
  const [campaignSubmitted, setCampaignSubmitted] = useState(false);
  const [campaignError, setCampaignError] = useState('');

  // Business Showcase Model Casting Section State
  const [activeModelCategory, setActiveModelCategory] = useState('Jewellery');
  const [shortlistedModels, setShortlistedModels] = useState(['Meera Rathore']);
  const [modelReqForm, setModelReqForm] = useState({
    fullName: '',
    brandName: '',
    email: '',
    phone: '',
    shootLocation: '',
    shootType: 'Product & Brand Video Shoot',
    notes: ''
  });
  const [modelReqSubmitted, setModelReqSubmitted] = useState(false);

  // FAQ State
  const [openFaqIdx, setOpenFaqIdx] = useState(0);

  // Smooth Scroll Utility
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Toggle Follower Tier Selection (Multi-Select)
  const toggleFollowerTier = (tierId) => {
    setCampaignError('');
    setSelectedFollowerTiers((prev) =>
      prev.includes(tierId) ? prev.filter((id) => id !== tierId) : [...prev, tierId]
    );
  };

  // Toggle Industry Selection (Multi-Select)
  const toggleIndustry = (indId) => {
    setCampaignError('');
    setSelectedIndustries((prev) =>
      prev.includes(indId) ? prev.filter((id) => id !== indId) : [...prev, indId]
    );
  };

  // Toggle Shortlisted Model
  const toggleModelShortlist = (modelName) => {
    setShortlistedModels((prev) =>
      prev.includes(modelName)
        ? prev.filter((m) => m !== modelName)
        : [...prev, modelName]
    );
  };

  // Pre-fill Middle Campaign Form from Reel CTA
  const handleBookSimilarCreator = (reel) => {
    setSelectedIndustries([reel.industry]);
    setCampaignForm((prev) => ({
      ...prev,
      notes: `Requesting creators similar to ${reel.creatorName} (${reel.handle}, ${reel.followers}) for a ${reel.industry} Reel campaign.`
    }));
    setCampaignSubmitted(false);
    scrollToSection('campaign-requirement-form');
  };

  // Submit Middle Campaign Requirement Form
  const handleCampaignSubmit = (e) => {
    e.preventDefault();
    if (selectedFollowerTiers.length === 0) {
      setCampaignError('Please select at least one Follower Criteria bracket.');
      return;
    }
    if (selectedIndustries.length === 0) {
      setCampaignError('Please select at least one Required Industry.');
      return;
    }
    setCampaignError('');
    setCampaignSubmitted(true);
  };

  // Submit Business Showcase Model Requirements Form
  const handleModelReqSubmit = (e) => {
    e.preventDefault();
    setModelReqSubmitted(true);
  };

  // Filtered Reels
  const filteredReels =
    reelFilter === 'All'
      ? INFLUENCER_REELS
      : INFLUENCER_REELS.filter((r) => r.industry === reelFilter);

  // Filtered Models for Active Showcase Category
  const activeModels = MODEL_ROSTER.filter((m) => m.category === activeModelCategory);
  const activeCategoryObj =
    MODEL_CATEGORIES.find((c) => c.id === activeModelCategory) || MODEL_CATEGORIES[0];

  // Helper to get human-readable selected follower tier ranges
  const selectedTierLabels = FOLLOWER_CRITERIA_TIERS.filter((t) =>
    selectedFollowerTiers.includes(t.id)
  ).map((t) => t.range);

  // Render Impact Metric Icon
  const renderMetricIcon = (key) => {
    if (key === 'users') return <Users className="w-6 h-6 text-[#EC5200]" />;
    if (key === 'eye') return <Eye className="w-6 h-6 text-[#EC5200]" />;
    return <TrendingUp className="w-6 h-6 text-[#EC5200]" />;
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
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#EC5200]/45 bg-[#EC5200]/15 text-[#EC5200] text-[11px] font-bold uppercase tracking-[0.18em]">
                <Megaphone className="w-3.5 h-3.5" />
                <span>Msquaremedia Flagship Pillar &bull; Influencer Marketing</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.06]">
                People Trust People.<br />
                Scale Your Brand With <span className="text-[#EC5200]">Verified Creators.</span>
              </h1>

              <p className="text-base sm:text-lg text-neutral-300 max-w-2xl leading-relaxed">
                Paid ads buy temporary eyeballs—<strong className="text-white">Influencer Marketing</strong> earns human conviction. Msquaremedia connects ambitious brands with{' '}
                <strong className="text-white">25K+ vetted influencers</strong> and commercial showcase models to drive authentic social proof, regional authority, and{' '}
                <strong className="text-white">5x sales growth</strong>.
              </p>

              <div className="flex flex-wrap gap-3.5 pt-2">
                <button
                  onClick={() => scrollToSection('campaign-requirement-form')}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#EC5200] hover:bg-[#FF620F] text-white text-xs sm:text-sm font-bold tracking-wide transition-all shadow-lg shadow-[#EC5200]/30"
                >
                  <span>Build Your Creator Campaign</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => scrollToSection('playable-reels')}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white hover:bg-neutral-100 text-[#0A0A0A] text-xs sm:text-sm font-bold tracking-wide transition-all"
                >
                  <Play className="w-4 h-4 text-[#EC5200] fill-[#EC5200]" />
                  <span>Watch Influencer Reels</span>
                </button>
              </div>

              {/* Quick Anchor Pills */}
              <div className="flex flex-wrap items-center gap-4 pt-5 border-t border-white/10 text-xs font-semibold text-neutral-300">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#EC5200]" />
                  100% Vetted Audiences
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#EC5200]" />
                  ASCI Compliant Contracting
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-[#EC5200]" />
                  Paid Ad Whitelisting Included
                </span>
              </div>
            </div>

            {/* Right Crisp Pure White Ecosystem Highlight Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-white text-[#0A0A0A] border border-neutral-200 p-6 sm:p-8 shadow-2xl space-y-5">
                <div className="flex items-center justify-between pb-4 border-b border-neutral-200">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[#EC5200] font-bold">
                      M² Creator Ecosystem
                    </p>
                    <h2 className="font-display text-xl font-bold text-[#0A0A0A] mt-0.5">
                      Verified Scale &amp; Talent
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

                {/* Snapshot Stats Inside White Card */}
                <div className="grid grid-cols-3 gap-2.5 text-center">
                  <div className="rounded-2xl bg-neutral-50 border border-neutral-200 p-3.5">
                    <p className="font-display text-xl sm:text-2xl font-bold text-[#EC5200]">25K+</p>
                    <p className="text-[10px] font-bold uppercase text-neutral-600 mt-0.5">
                      Influencers
                    </p>
                  </div>
                  <div className="rounded-2xl bg-neutral-50 border border-neutral-200 p-3.5">
                    <p className="font-display text-xl sm:text-2xl font-bold text-[#0A0A0A]">10M+</p>
                    <p className="text-[10px] font-bold uppercase text-neutral-600 mt-0.5">
                      Brand Reach
                    </p>
                  </div>
                  <div className="rounded-2xl bg-orange-50 border border-[#EC5200]/40 p-3.5">
                    <p className="font-display text-xl sm:text-2xl font-bold text-[#EC5200]">5x</p>
                    <p className="text-[10px] font-bold uppercase text-neutral-700 mt-0.5">
                      Sales Growth
                    </p>
                  </div>
                </div>

                {/* Quick Jump Cards */}
                <div className="space-y-2.5">
                  <button
                    onClick={() => scrollToSection('campaign-requirement-form')}
                    className="w-full flex items-center justify-between p-3.5 rounded-2xl bg-neutral-50 hover:bg-orange-50 border border-neutral-200 hover:border-[#EC5200]/60 transition-all text-left"
                  >
                    <div>
                      <span className="text-[10px] uppercase tracking-widest text-[#EC5200] font-bold block">
                        01 // Influencer Campaigns
                      </span>
                      <span className="text-xs sm:text-sm font-bold text-[#0A0A0A]">
                        Select Follower Tier (0–1K to 1M+) &amp; Industry
                      </span>
                    </div>
                    <ArrowDownRight className="w-4 h-4 text-[#EC5200] shrink-0" />
                  </button>

                  <button
                    onClick={() => scrollToSection('model-showcase')}
                    className="w-full flex items-center justify-between p-3.5 rounded-2xl bg-neutral-50 hover:bg-orange-50 border border-neutral-200 hover:border-[#EC5200]/60 transition-all text-left"
                  >
                    <div>
                      <span className="text-[10px] uppercase tracking-widest text-[#EC5200] font-bold block">
                        02 // Model &amp; Talent Casting
                      </span>
                      <span className="text-xs sm:text-sm font-bold text-[#0A0A0A]">
                        Choose Your Model (Jewellery, Anchor, Brand Face...)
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
          <span>25K+ Verified Influencers</span>
          <span>&bull;</span>
          <span>10M+ Reach for Brands</span>
          <span>&bull;</span>
          <span>5x Sales Growth</span>
          <span>&bull;</span>
          <span>Creator Reels &amp; UGC</span>
          <span>&bull;</span>
          <span>Jewellery &amp; Front Models</span>
          <span>&bull;</span>
          <span>Anchors &amp; Brand Faces</span>
          <span>&bull;</span>
          <span>25K+ Verified Influencers</span>
          <span>&bull;</span>
          <span>10M+ Reach for Brands</span>
          <span>&bull;</span>
          <span>5x Sales Growth</span>
          <span>&bull;</span>
          <span>Creator Reels &amp; UGC</span>
          <span>&bull;</span>
          <span>Jewellery &amp; Front Models</span>
          <span>&bull;</span>
          <span>Anchors &amp; Brand Faces</span>
          <span>&bull;</span>
        </div>
      </div>

      {/* =====================================================================
          SECTION 2: MANDATORY SCALE NUMBERS — 25K+ / 10M+ / 5X (PURE WHITE)
      ===================================================================== */}
      <section className="py-20 sm:py-24 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#EC5200]">
                Our Proven Creator Network
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0A0A0A] mt-2 leading-tight">
                Engineered for Reach. Built for Revenue.
              </h2>
            </div>
            <p className="text-sm sm:text-base text-neutral-600 max-w-md leading-relaxed">
              We don&rsquo;t guess with random creator DMs. Msquaremedia deploys an audited, high-velocity creator ecosystem built to convert attention into measurable business growth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {IMPACT_METRICS.map((item) => (
              <div
                key={item.label}
                className="rounded-3xl bg-white border border-neutral-200 border-t-4 border-t-[#EC5200] p-8 shadow-lg hover:shadow-xl transition-all flex flex-col justify-between space-y-5"
              >
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-orange-50 border border-[#EC5200]/25 flex items-center justify-center">
                    {renderMetricIcon(item.iconKey)}
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400">
                    M² Verified Metric
                  </span>
                </div>
                <div>
                  <p className="font-display text-5xl sm:text-6xl font-bold text-[#0A0A0A] tracking-tight">
                    <span className="text-[#EC5200]">{item.value}</span>
                  </p>
                  <h3 className="font-display text-xl font-bold text-[#0A0A0A] mt-2">
                    {item.label}
                  </h3>
                  <p className="text-sm text-neutral-600 mt-2 leading-relaxed">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 3: WHY INFLUENCER MARKETING MATTERS FOR BRANDS (LIGHT + WHITE CARDS)
      ===================================================================== */}
      <section className="py-20 bg-neutral-50 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-10">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#EC5200]">
                Why Brands Need Creators Today
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0A0A0A] leading-tight">
                Social Proof Is Your Fastest Shortcut to Category Dominance.
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                With ad costs rising across Meta and Google, audiences increasingly rely on real faces, honest reviews, and relatable demonstrations before buying. Influencer marketing bridges the trust gap instantly—whether you run a local retail showroom or a national D2C brand.
              </p>
              <div className="rounded-2xl bg-white border border-neutral-200 border-l-4 border-l-[#EC5200] p-5 shadow-sm">
                <p className="font-editorial italic text-base text-[#0A0A0A] leading-relaxed">
                  &ldquo;Customers rarely remember another banner ad—they remember the creator who made them want your product in 15 seconds.&rdquo;
                </p>
                <p className="text-[11px] font-bold uppercase tracking-widest text-[#EC5200] mt-2">
                  &mdash; Msquaremedia Strategy Desk
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {WHY_INFLUENCER_MATTERS.map((pt) => (
                <div
                  key={pt.num}
                  className="rounded-2xl bg-white border border-neutral-200 hover:border-[#EC5200]/60 p-6 shadow-sm hover:shadow-md transition-all space-y-3"
                >
                  <span className="inline-block font-display text-xs font-bold text-[#EC5200] bg-orange-50 px-2.5 py-1 rounded-lg">
                    PILLAR {pt.num}
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#0A0A0A]">{pt.title}</h3>
                  <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">{pt.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 4: PLAYABLE INFLUENCER REELS SHOWCASE (OBSIDIAN DARK + WHITE FRAMES)
      ===================================================================== */}
      <section
        id="playable-reels"
        className="py-20 sm:py-28 bg-[#0A0A0A] text-white border-b border-neutral-800 relative overflow-hidden"
      >
        <div className="pointer-events-none absolute -top-24 left-1/3 w-[500px] h-[360px] rounded-full bg-[#EC5200]/20 blur-[120px]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.22em] text-[#EC5200]">
                <Video className="w-4 h-4" />
                <span>Live Playable Creator Reels</span>
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-bold mt-2 leading-tight">
                Watch Our Creators Drive <span className="text-[#EC5200]">Real Demand.</span>
              </h2>
              <p className="text-sm sm:text-base text-[#A3A3A3] mt-3">
                Tap any Reel below to play or pause directly on the page. Filter by industry to see how Msquaremedia scripts high-retention creator content.
              </p>
            </div>

            {/* Industry Filter Bar for Reels */}
            <div className="flex flex-wrap gap-2">
              {['All', 'Jewellery', 'FMCG', 'Hospitality', 'Retail Shop', 'Healthcare Industries'].map(
                (cat) => (
                  <button
                    key={cat}
                    onClick={() => setReelFilter(cat)}
                    className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                      reelFilter === cat
                        ? 'bg-[#EC5200] text-white shadow-md shadow-[#EC5200]/25'
                        : 'bg-white/10 text-neutral-300 hover:bg-white hover:text-[#0A0A0A]'
                    }`}
                  >
                    {cat}
                  </button>
                )
              )}
            </div>
          </div>

          {/* Responsive Playable Reels Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
            {filteredReels.map((reel) => (
              <PlayableReelCard
                key={reel.id}
                reel={reel}
                isPlaying={activeReelId === reel.id}
                isMuted={isReelsMuted}
                onTogglePlay={() =>
                  setActiveReelId((prev) => (prev === reel.id ? null : reel.id))
                }
                onToggleMute={() => setIsReelsMuted((prev) => !prev)}
                onBookSimilar={handleBookSimilarCreator}
              />
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 5: MIDDLE CLIENT REQUIREMENT FORM
          Follower Criteria (0 to 1K -> 500K to 1M+) + Exact 5 Industries
      ===================================================================== */}
      <section
        id="campaign-requirement-form"
        className="py-20 sm:py-28 bg-neutral-50 border-b border-neutral-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-orange-50 border border-[#EC5200]/40 text-[#EC5200] text-[11px] font-bold uppercase tracking-[0.2em]">
              <Target className="w-3.5 h-3.5" />
              <span>Custom Influencer Campaign Builder</span>
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#0A0A0A] leading-tight">
              Tell Us Your Exact <span className="text-[#EC5200]">Creator Requirements.</span>
            </h2>
            <p className="text-sm sm:text-base text-neutral-600">
              Choose your preferred follower brackets (from 0–1K up to 500K–1M+) and industry sector below. Our talent strategists will curate a vetted shortlist tailored to your campaign goals.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Live Summary & Guidance Panel (Pure White with Brand Orange Top Bar) */}
            <div className="lg:col-span-4 rounded-3xl bg-white border border-neutral-200 border-t-4 border-t-[#EC5200] p-7 shadow-lg space-y-6 lg:sticky lg:top-8">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#EC5200]">
                  Live Campaign Blueprint
                </span>
                <h3 className="font-display text-2xl font-bold text-[#0A0A0A] mt-1">
                  Your Selected Mix
                </h3>
                <p className="text-xs text-neutral-500 mt-1">
                  Select multiple follower tiers or industries to combine mass reach with local trust.
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-neutral-200">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                    Selected Follower Criteria ({selectedFollowerTiers.length})
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {selectedTierLabels.length > 0 ? (
                      selectedTierLabels.map((lbl) => (
                        <span
                          key={lbl}
                          className="px-2.5 py-1 rounded-full bg-[#EC5200] text-white text-[11px] font-bold"
                        >
                          {lbl}
                        </span>
                      ))
                    ) : (
                      <span className="text-xs text-neutral-400 italic">None selected yet</span>
                    )}
                  </div>
                </div>

                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                    Selected Industries ({selectedIndustries.length})
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {selectedIndustries.length > 0 ? (
                      selectedIndustries.map((ind) => (
                        <span
                          key={ind}
                          className="px-2.5 py-1 rounded-full bg-[#0A0A0A] text-white text-[11px] font-bold"
                        >
                          {ind}
                        </span>
                      ))
                    ) : (
                      <span className="text-xs text-neutral-400 italic">None selected yet</span>
                    )}
                  </div>
                </div>

                <div className="rounded-2xl bg-neutral-50 border border-neutral-200 p-4 space-y-2">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#EC5200]">
                    What Happens Next?
                  </p>
                  <ul className="space-y-1.5 text-xs text-neutral-700">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#EC5200] shrink-0 mt-0.5" />
                      <span>We audit &amp; shortlist matching creators from our 25K+ roster.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#EC5200] shrink-0 mt-0.5" />
                      <span>Receive real audience demographics &amp; Reel concepts within 24 hrs.</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Right Interactive Campaign Requirement Form (Pure White Card) */}
            <div className="lg:col-span-8 rounded-3xl bg-white border border-neutral-200 shadow-xl p-6 sm:p-10">
              {campaignSubmitted ? (
                <div className="rounded-2xl bg-neutral-50 border border-neutral-200 border-l-4 border-l-[#EC5200] p-7 space-y-4">
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#EC5200]">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Campaign Requirement Received</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#0A0A0A]">
                    Our Talent Strategists Are Curating Your Creator Shortlist!
                  </h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">
                    Thank you, <strong>{campaignForm.fullName || 'Partner'}</strong>. We have logged your requirements for{' '}
                    <strong>{selectedIndustries.join(', ')}</strong> across{' '}
                    <strong>{selectedTierLabels.join(', ')}</strong> follower brackets. Our team will connect with you shortly via WhatsApp or Email.
                  </p>
                  <button
                    onClick={() => {
                      setCampaignSubmitted(false);
                      setCampaignForm({
                        fullName: '',
                        brandName: '',
                        email: '',
                        phone: '',
                        city: '',
                        creatorCount: '5 – 15 Creators',
                        objective: 'Sales Growth & Direct Conversions',
                        notes: ''
                      });
                    }}
                    className="px-6 py-2.5 rounded-full bg-[#EC5200] hover:bg-[#FF620F] text-white text-xs font-bold"
                  >
                    Submit Another Campaign Requirement
                  </button>
                </div>
              ) : (
                <form onSubmit={handleCampaignSubmit} className="space-y-7">
                  {/* STEP 1: FOLLOWER CRITERIA (0 TO 1K CONTINUOUSLY TO 500K TO 1M+) */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <label className="text-xs font-bold uppercase tracking-[0.16em] text-[#0A0A0A]">
                        1. Choose Follower Criteria *{' '}
                        <span className="text-neutral-400 font-medium normal-case">
                          (Select one or more tiers)
                        </span>
                      </label>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                      {FOLLOWER_CRITERIA_TIERS.map((tier) => {
                        const active = selectedFollowerTiers.includes(tier.id);
                        return (
                          <button
                            type="button"
                            key={tier.id}
                            onClick={() => toggleFollowerTier(tier.id)}
                            className={`text-left p-4 rounded-2xl border-2 transition-all flex flex-col justify-between ${
                              active
                                ? 'bg-orange-50/75 border-[#EC5200] shadow-md shadow-[#EC5200]/10'
                                : 'bg-neutral-50 border-neutral-200 hover:border-[#EC5200]/50'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2 mb-1.5">
                              <span
                                className={`font-display text-base font-bold ${
                                  active ? 'text-[#EC5200]' : 'text-[#0A0A0A]'
                                }`}
                              >
                                {tier.range}
                              </span>
                              <span
                                className={`w-5 h-5 rounded-full flex items-center justify-center border ${
                                  active
                                    ? 'bg-[#EC5200] border-[#EC5200] text-white'
                                    : 'bg-white border-neutral-300'
                                }`}
                              >
                                {active && <Check className="w-3 h-3" />}
                              </span>
                            </div>
                            <p className="text-xs font-bold text-[#0A0A0A]">{tier.tierName}</p>
                            <p className="text-[11px] text-neutral-500 mt-1 leading-snug">
                              {tier.bestFor}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* STEP 2: REQUIRED INDUSTRIES (EXACT 5 INDUSTRIES) */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-[0.16em] text-[#0A0A0A] mb-3">
                      2. Select Required Industry *{' '}
                      <span className="text-neutral-400 font-medium normal-case">
                        (Choose your sector)
                      </span>
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                      {REQUIRED_INDUSTRIES.map((ind) => {
                        const active = selectedIndustries.includes(ind.id);
                        return (
                          <button
                            type="button"
                            key={ind.id}
                            onClick={() => toggleIndustry(ind.id)}
                            className={`text-left px-4 py-3.5 rounded-2xl border-2 transition-all flex items-start justify-between gap-2 ${
                              active
                                ? 'bg-[#0A0A0A] text-white border-[#EC5200] shadow-md'
                                : 'bg-neutral-50 text-[#0A0A0A] border-neutral-200 hover:border-[#EC5200]/50'
                            }`}
                          >
                            <div>
                              <p className="text-xs sm:text-sm font-bold">{ind.label}</p>
                              <p
                                className={`text-[10px] mt-0.5 ${
                                  active ? 'text-neutral-300' : 'text-neutral-500'
                                }`}
                              >
                                {ind.sub}
                              </p>
                            </div>
                            <span
                              className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                                active ? 'bg-[#EC5200] text-white' : 'border border-neutral-300'
                              }`}
                            >
                              {active && <Check className="w-2.5 h-2.5" />}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* STEP 3: CAMPAIGN DETAILS & CONTACT FIELDS */}
                  <div className="pt-4 border-t border-neutral-200 space-y-4">
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0A0A0A]">
                      3. Brand &amp; Campaign Details
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={campaignForm.fullName}
                          onChange={(e) =>
                            setCampaignForm({ ...campaignForm, fullName: e.target.value })
                          }
                          placeholder="Your name"
                          className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm focus:outline-none focus:border-[#EC5200]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                          Brand / Shop Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={campaignForm.brandName}
                          onChange={(e) =>
                            setCampaignForm({ ...campaignForm, brandName: e.target.value })
                          }
                          placeholder="Your brand or showroom name"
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
                          value={campaignForm.email}
                          onChange={(e) =>
                            setCampaignForm({ ...campaignForm, email: e.target.value })
                          }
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
                          value={campaignForm.phone}
                          onChange={(e) =>
                            setCampaignForm({ ...campaignForm, phone: e.target.value })
                          }
                          placeholder="+91 00000 00000"
                          className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm focus:outline-none focus:border-[#EC5200]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                          Target City / Region
                        </label>
                        <input
                          type="text"
                          value={campaignForm.city}
                          onChange={(e) =>
                            setCampaignForm({ ...campaignForm, city: e.target.value })
                          }
                          placeholder="e.g. Ahmedabad, Pan-India"
                          className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm focus:outline-none focus:border-[#EC5200]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                          Estimated Creators
                        </label>
                        <select
                          value={campaignForm.creatorCount}
                          onChange={(e) =>
                            setCampaignForm({ ...campaignForm, creatorCount: e.target.value })
                          }
                          className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm focus:outline-none focus:border-[#EC5200]"
                        >
                          <option value="1 – 5 Creators">1 – 5 Creators</option>
                          <option value="5 – 15 Creators">5 – 15 Creators</option>
                          <option value="15 – 30 Creators">15 – 30 Creators</option>
                          <option value="30+ Mega Seeding Wave">30+ Mega Seeding Wave</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                          Primary Goal
                        </label>
                        <select
                          value={campaignForm.objective}
                          onChange={(e) =>
                            setCampaignForm({ ...campaignForm, objective: e.target.value })
                          }
                          className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm focus:outline-none focus:border-[#EC5200]"
                        >
                          <option value="Sales Growth & Direct Conversions">
                            Sales Growth &amp; Direct Conversions
                          </option>
                          <option value="Showroom / Retail Footfall">
                            Showroom / Retail Footfall
                          </option>
                          <option value="Brand Awareness & Viral Reach">
                            Brand Awareness &amp; Viral Reach
                          </option>
                          <option value="UGC Content & Paid Ad Whitelisting">
                            UGC Content &amp; Paid Ad Whitelisting
                          </option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                        Campaign Brief &amp; Special Instructions
                      </label>
                      <textarea
                        rows={3}
                        value={campaignForm.notes}
                        onChange={(e) =>
                          setCampaignForm({ ...campaignForm, notes: e.target.value })
                        }
                        placeholder="Share your product link, launch date, preferred language, or specific campaign angle..."
                        className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm focus:outline-none focus:border-[#EC5200]"
                      />
                    </div>

                    {campaignError && (
                      <div className="rounded-xl bg-orange-50 border border-[#EC5200] px-4 py-3 text-xs font-bold text-[#EC5200]">
                        {campaignError}
                      </div>
                    )}

                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 py-4 rounded-full bg-[#EC5200] hover:bg-[#FF620F] text-white text-sm font-bold tracking-wide transition-all shadow-lg shadow-[#EC5200]/25"
                    >
                      <Send className="w-4 h-4" />
                      <span>Submit Influencer Requirements</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 6: CHOOSE THE MODEL FOR YOUR BUSINESS SHOWCASE
          Exact 6 Categories: Jewellery, Business Showcase, Front Model, Anchor, Magazine, Brand Face
          + Integrated "Send Requirements" Casting Panel
      ===================================================================== */}
      <section
        id="model-showcase"
        className="py-20 sm:py-28 bg-[#0A0A0A] text-white border-b border-neutral-800 relative overflow-hidden"
      >
        <div className="pointer-events-none absolute -bottom-24 right-0 w-[520px] h-[520px] rounded-full bg-[#EC5200]/20 blur-[130px]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#EC5200]/15 border border-[#EC5200]/45 text-[#EC5200] text-[11px] font-bold uppercase tracking-[0.2em]">
              <Camera className="w-3.5 h-3.5" />
              <span>M² Talent &amp; Model Casting Desk</span>
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold leading-tight">
              Choose the Model for Your <span className="text-[#EC5200]">Business Showcase.</span>
            </h2>
            <p className="text-sm sm:text-base text-[#A3A3A3]">
              Pick your showcase category below, shortlist preferred faces for your shoot or brand campaign, and send your casting requirements directly to our studio desk.
            </p>
          </div>

          {/* Exact 6 Category Tabs */}
          <div className="flex flex-wrap justify-center gap-2.5 mb-8">
            {MODEL_CATEGORIES.map((cat) => {
              const isActive = activeModelCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveModelCategory(cat.id)}
                  className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all ${
                    isActive
                      ? 'bg-[#EC5200] text-white shadow-lg shadow-[#EC5200]/30'
                      : 'bg-white text-[#0A0A0A] hover:bg-neutral-200'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Category Description Bar */}
          <div className="max-w-2xl mx-auto text-center mb-10">
            <p className="font-editorial italic text-base sm:text-lg text-orange-300">
              {activeCategoryObj.tagline}
            </p>
          </div>

          {/* 3 Curated Model Cards for Selected Category (Pure White Frames) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {activeModels.map((model) => {
              const isShortlisted = shortlistedModels.includes(model.name);
              return (
                <div
                  key={model.id}
                  className={`rounded-3xl bg-white text-[#0A0A0A] overflow-hidden border-2 transition-all shadow-xl flex flex-col justify-between ${
                    isShortlisted
                      ? 'border-[#EC5200] ring-2 ring-[#EC5200]/30'
                      : 'border-neutral-200 hover:border-[#EC5200]/60'
                  }`}
                >
                  <div>
                    <div className="relative h-72 sm:h-80 bg-[#141414] overflow-hidden">
                      <img
                        src={model.image}
                        onError={(e) => {
                          e.currentTarget.src = model.fallback;
                        }}
                        alt={`${model.name} — ${model.category}`}
                        className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                      <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#EC5200] text-white text-[10px] font-bold uppercase tracking-wider shadow">
                        {model.category}
                      </span>
                      {isShortlisted && (
                        <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-white text-[#0A0A0A] text-[10px] font-bold uppercase tracking-wider shadow inline-flex items-center gap-1">
                          <Check className="w-3 h-3 text-[#EC5200]" />
                          Selected
                        </span>
                      )}
                      <div className="absolute bottom-4 left-4 right-4 text-white">
                        <h3 className="font-display text-xl font-bold leading-tight">
                          {model.name}
                        </h3>
                        <p className="text-xs text-orange-300 font-semibold mt-0.5">{model.role}</p>
                      </div>
                    </div>

                    <div className="p-5 space-y-2.5">
                      <div className="flex items-center gap-2 text-xs text-neutral-600 font-medium">
                        <MapPin className="w-3.5 h-3.5 text-[#EC5200] shrink-0" />
                        <span>{model.city}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-neutral-600 font-medium">
                        <Award className="w-3.5 h-3.5 text-[#EC5200] shrink-0" />
                        <span>{model.experience}</span>
                      </div>
                      <p className="text-[11px] text-neutral-500 pt-1 border-t border-neutral-100">
                        {model.specs}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 pb-5">
                    <button
                      type="button"
                      onClick={() => toggleModelShortlist(model.name)}
                      className={`w-full py-2.5 rounded-full text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                        isShortlisted
                          ? 'bg-[#EC5200] text-white shadow-md shadow-[#EC5200]/25'
                          : 'bg-neutral-100 hover:bg-[#0A0A0A] text-[#0A0A0A] hover:text-white'
                      }`}
                    >
                      {isShortlisted ? (
                        <>
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Shortlisted for Showcase</span>
                        </>
                      ) : (
                        <>
                          <Star className="w-3.5 h-3.5" />
                          <span>Select This Model</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* INTEGRATED "SEND REQUIREMENTS" MODEL CASTING FORM (CRISP PURE WHITE RECTANGLE) */}
          <div className="rounded-3xl bg-white text-[#0A0A0A] border-2 border-[#EC5200]/50 p-6 sm:p-10 shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Casting Summary */}
              <div className="lg:col-span-5 space-y-5">
                <span className="inline-block px-3 py-1 rounded-full bg-orange-50 text-[#EC5200] text-[10px] font-bold uppercase tracking-widest">
                  Business Showcase Casting Desk
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0A0A0A] leading-tight">
                  Send Your Model Showcase Requirements
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  Need a dedicated face for your Jewellery collection, Business Showcase video, Front Model hoardings, live Anchor hosting, Magazine spread, or annual Brand Face? Send your casting brief below.
                </p>

                {/* Active Category & Shortlisted Chips */}
                <div className="rounded-2xl bg-neutral-50 border border-neutral-200 p-5 space-y-4">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                      Selected Showcase Category
                    </p>
                    <span className="inline-block mt-1.5 px-3 py-1 rounded-full bg-[#EC5200] text-white text-xs font-bold">
                      {activeModelCategory}
                    </span>
                  </div>

                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                      Shortlisted Talent ({shortlistedModels.length})
                    </p>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {shortlistedModels.length > 0 ? (
                        shortlistedModels.map((name) => (
                          <span
                            key={name}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0A0A0A] text-white text-[11px] font-semibold"
                          >
                            <span>{name}</span>
                            <button
                              type="button"
                              onClick={() => toggleModelShortlist(name)}
                              className="hover:text-[#EC5200]"
                              aria-label={`Remove ${name}`}
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </span>
                        ))
                      ) : (
                        <span className="text-xs text-neutral-500 italic">
                          No specific model clicked — our casting director will recommend top faces.
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Send Requirements Form */}
              <div className="lg:col-span-7">
                {modelReqSubmitted ? (
                  <div className="rounded-2xl bg-neutral-50 border border-neutral-200 border-l-4 border-l-[#EC5200] p-7 space-y-3">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#EC5200]">
                      Model Requirements Sent!
                    </p>
                    <h4 className="font-display text-xl font-bold text-[#0A0A0A]">
                      Casting Desk Has Received Your Showcase Brief.
                    </h4>
                    <p className="text-sm text-neutral-600 leading-relaxed">
                      Our Talent Director will share full model portfolios, availability dates, and studio shoot plans for the{' '}
                      <strong>{activeModelCategory}</strong> category shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setModelReqSubmitted(false);
                        setModelReqForm({
                          fullName: '',
                          brandName: '',
                          email: '',
                          phone: '',
                          shootLocation: '',
                          shootType: 'Product & Brand Video Shoot',
                          notes: ''
                        });
                      }}
                      className="mt-2 px-6 py-2.5 rounded-full bg-[#EC5200] text-white text-xs font-bold"
                    >
                      Send Another Casting Request
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleModelReqSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={modelReqForm.fullName}
                          onChange={(e) =>
                            setModelReqForm({ ...modelReqForm, fullName: e.target.value })
                          }
                          placeholder="Full name"
                          className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm focus:outline-none focus:border-[#EC5200]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1">
                          Business / Brand Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={modelReqForm.brandName}
                          onChange={(e) =>
                            setModelReqForm({ ...modelReqForm, brandName: e.target.value })
                          }
                          placeholder="Company or showroom name"
                          className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm focus:outline-none focus:border-[#EC5200]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={modelReqForm.email}
                          onChange={(e) =>
                            setModelReqForm({ ...modelReqForm, email: e.target.value })
                          }
                          placeholder="you@company.com"
                          className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm focus:outline-none focus:border-[#EC5200]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1">
                          Phone / WhatsApp *
                        </label>
                        <input
                          type="tel"
                          required
                          value={modelReqForm.phone}
                          onChange={(e) =>
                            setModelReqForm({ ...modelReqForm, phone: e.target.value })
                          }
                          placeholder="+91 00000 00000"
                          className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm focus:outline-none focus:border-[#EC5200]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1">
                          Showcase Category
                        </label>
                        <select
                          value={activeModelCategory}
                          onChange={(e) => setActiveModelCategory(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm focus:outline-none focus:border-[#EC5200]"
                        >
                          {MODEL_CATEGORIES.map((c) => (
                            <option key={c.id} value={c.id}>
                              {c.label}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1">
                          Shoot / Usage Format
                        </label>
                        <select
                          value={modelReqForm.shootType}
                          onChange={(e) =>
                            setModelReqForm({ ...modelReqForm, shootType: e.target.value })
                          }
                          className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm focus:outline-none focus:border-[#EC5200]"
                        >
                          <option value="Product & Brand Video Shoot">
                            Product &amp; Brand Video Shoot
                          </option>
                          <option value="Catalogue & Lookbook Photography">
                            Catalogue &amp; Lookbook Photography
                          </option>
                          <option value="Event / Showroom Launch Anchoring">
                            Event / Showroom Launch Anchoring
                          </option>
                          <option value="Long-Term Brand Face / Hoardings">
                            Long-Term Brand Face / Hoardings
                          </option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1">
                        Shoot City, Dates &amp; Requirement Details
                      </label>
                      <textarea
                        rows={3}
                        value={modelReqForm.notes}
                        onChange={(e) =>
                          setModelReqForm({ ...modelReqForm, notes: e.target.value })
                        }
                        placeholder="Mention preferred shoot city, tentative dates, male/female model count, and styling theme..."
                        className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm focus:outline-none focus:border-[#EC5200]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 py-4 rounded-full bg-[#EC5200] hover:bg-[#FF620F] text-white text-sm font-bold tracking-wide transition-all shadow-lg shadow-[#EC5200]/25"
                    >
                      <Send className="w-4 h-4" />
                      <span>Send Requirements</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 7: MANDATORY EXECUTION PROCESS — 5-STEP GOVERNANCE (WHITE)
      ===================================================================== */}
      <section className="py-20 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#EC5200]">
              End-to-End Campaign Governance
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0A0A0A] mt-2">
              How Msquaremedia Runs Frictionless Creator Campaigns
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {EXECUTION_WORKFLOW.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl bg-neutral-50 border border-neutral-200 border-t-4 border-t-[#EC5200] p-6 shadow-sm flex flex-col justify-between"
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
              Clarity &amp; Compliance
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
              Msquaremedia Creator &amp; Talent Ecosystem
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-white max-w-3xl mx-auto leading-tight">
              Ready to Unlock 25K+ Creators &amp; 5x Brand Sales Velocity?
            </h2>
            <p className="text-sm sm:text-base text-white/90 max-w-xl mx-auto leading-relaxed">
              Submit your follower criteria or model casting brief today and receive a curated creator shortlist tailored strictly to your industry.
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-3">
              <button
                onClick={() => scrollToSection('campaign-requirement-form')}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white hover:bg-neutral-100 text-[#0A0A0A] text-xs sm:text-sm font-bold tracking-wide transition-all shadow-xl"
              >
                <span>Plan Influencer Campaign</span>
                <ArrowRight className="w-4 h-4 text-[#EC5200]" />
              </button>
              <button
                onClick={() => scrollToSection('model-showcase')}
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-white/15 hover:bg-white/25 text-white text-xs sm:text-sm font-bold tracking-wide transition-all"
              >
                <Camera className="w-4 h-4" />
                <span>Choose Showcase Model</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}