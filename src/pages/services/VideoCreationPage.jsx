import React, { useState, useEffect, useRef } from 'react';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  Film,
  Scissors,
  Clapperboard,
  Mic,
  Box,
  Lightbulb,
  FileText,
  Sparkles,
  CheckCircle2,
  Check,
  ArrowRight,
  ArrowDownRight,
  Clock,
  Sliders,
  Layers,
  Monitor,
  Smartphone,
  Square,
  Music,
  Wand2,
  Send,
  ChevronDown,
  X,
  Zap,
  ShieldCheck,
  Video
} from 'lucide-react';

// ============================================================================
// DATA MODELS — MSQUAREMEDIA VIDEO CREATION & EDITING PAGE (ZERO PRICING)
// ============================================================================

const STUDIO_BENCHMARKS = [
  {
    value: '3-Sec',
    label: 'Thumb-Stop Hook Pacing',
    sub: 'Every cut opens with high-contrast motion, kinetic captions, or rhythmic sound design built to halt the scroll.',
    iconKey: 'zap'
  },
  {
    value: '4K / 60fps',
    label: 'Cinema-Grade Mastering',
    sub: 'Professional color grading, balanced audio mastering, and razor-sharp compression tuned for Instagram, YouTube & Ads.',
    iconKey: 'film'
  },
  {
    value: '48–72h',
    label: 'Agile Edit Turnaround',
    sub: 'Streamlined cloud footage ingestion and timestamped review links keep your weekly content pipeline moving fast.',
    iconKey: 'clock'
  }
];

// 4 Playable Portfolio Videos — Strictly Pure Portfolio Work (Zero Industry Labels)
const PORTFOLIO_VIDEOS = [
  {
    id: 'vid-01',
    num: '01',
    title: 'Dynamic Product Reveal Cut',
    format: 'Commercial Edit • 4K',
    durationSec: 16,
    durationLabel: '0:16',
    editCraft: 'Speed-Ramps, Macro Color Grade & Crisp SFX',
    poster:
      'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1000&q=85',
    fallbackPoster:
      'https://placehold.co/900x600/141414/EC5200?text=Portfolio+Video+01',
    videoUrl:
      'https://assets.mixkit.co/videos/preview/mixkit-hands-of-a-video-editor-working-on-a-computer-41618-large.mp4'
  },
  {
    id: 'vid-02',
    num: '02',
    title: 'High-Retention Motion Reel',
    format: 'Short-Form Edit • 60fps',
    durationSec: 18,
    durationLabel: '0:18',
    editCraft: 'Kinetic Typography, Beat-Sync Transitions & Subtitles',
    poster:
      'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1000&q=85',
    fallbackPoster:
      'https://placehold.co/900x600/141414/EC5200?text=Portfolio+Video+02',
    videoUrl:
      'https://assets.mixkit.co/videos/preview/mixkit-cameraman-filming-a-woman-in-a-studio-34484-large.mp4'
  },
  {
    id: 'vid-03',
    num: '03',
    title: 'Cinematic Brand Film',
    format: 'Storytelling Cut • 4K HDR',
    durationSec: 22,
    durationLabel: '0:22',
    editCraft: 'Multi-Cam Narrative Pacing, Voiceover & Film LUT',
    poster:
      'https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&w=1000&q=85',
    fallbackPoster:
      'https://placehold.co/900x600/141414/EC5200?text=Portfolio+Video+03',
    videoUrl:
      'https://assets.mixkit.co/videos/preview/mixkit-film-crew-setting-up-lights-on-a-set-34491-large.mp4'
  },
  {
    id: 'vid-04',
    num: '04',
    title: '3D Motion & VFX Showreel',
    format: 'Animation & Compositing • 4K',
    durationSec: 15,
    durationLabel: '0:15',
    editCraft: '3D Camera Tracking, Clean UI Callouts & Sound Design',
    poster:
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1000&q=85',
    fallbackPoster:
      'https://placehold.co/900x600/141414/EC5200?text=Portfolio+Video+04',
    videoUrl:
      'https://assets.mixkit.co/videos/preview/mixkit-abstract-orange-and-black-fluid-motion-background-32888-large.mp4'
  }
];

// Exact 6 Services from Provided Reference Image ("Our Video Creation and Editing Services")
const VIDEO_SIX_SERVICES = [
  {
    id: 'creative-ideation',
    num: '01',
    title: 'Creative Ideation',
    iconKey: 'lightbulb',
    tagline: 'Fresh visual angles engineered to stop thumbs before a single camera rolls.',
    description:
      'Great videos begin with an unforgettable hook. Our creative directors study trending visual rhythms, audience retention drop-offs, and brand positioning to pitch fresh concepts that never feel repetitive or templated.',
    deliverables: [
      'Scroll-Stopping 3-Second Hook Concepts',
      'Visual Moodboards & Reference Decks',
      'Trend-Adaptive Reel & Ad Angle Ideation',
      'Multi-Variant Performance Ad Hook Matrix'
    ]
  },
  {
    id: 'video-editing',
    num: '02',
    title: 'Video Editing',
    iconKey: 'scissors',
    tagline: 'Precision pacing, cinematic color grading, sound design, and kinetic captions.',
    description:
      'Whether you send raw smartphone clips or 4K cinema camera footage, our editors transform rough timelines into razor-sharp, high-retention narratives synced to beat drops, custom SFX, and crisp brand typography.',
    deliverables: [
      'Reels, Shorts, YouTube & Commercial Cuts',
      'Pro Color Grading & Film LUT Calibration',
      'Kinetic Subtitles, Lower Thirds & Transitions',
      'Custom Sound Design, SFX & Audio Mastering'
    ]
  },
  {
    id: 'video-shoot',
    num: '03',
    title: 'Video Shoot',
    iconKey: 'clapperboard',
    tagline: 'Studio and on-location cinematography with pro lighting and art direction.',
    description:
      'From crisp mobile-native Reels shoots to full cinema-camera commercial productions, our crew manages lighting rigs, stabilization, set direction, and talent guidance so every frame enters post-production clean.',
    deliverables: [
      'Studio Product & Tabletop Macro Shoots',
      'On-Location Brand, Space & Lifestyle Filming',
      'Cinema 4K & High-Velocity Mobile Shoot Units',
      'Pro Lighting, Gimbal Motion & Audio Capture'
    ]
  },
  {
    id: 'voiceover',
    num: '04',
    title: 'Voiceover',
    iconKey: 'mic',
    tagline: 'Studio-recorded vocal authority in English, Hindi, and regional nuances.',
    description:
      'Audio drives half of viewer emotion. We cast crisp, studio-engineered voiceover artists—matching warm luxury narration, energetic commercial reads, or authoritative explainer tones mastered for clarity on mobile speakers.',
    deliverables: [
      'Male & Female Studio Voiceover Casting',
      'English, Hindi & Regional Language Reads',
      'Broadcast-Grade Noise Reduction & Mastering',
      'Perfect Lip-Sync & Music Bed Ducking'
    ]
  },
  {
    id: '2d-3d-animation',
    num: '05',
    title: '2D and 3D Animation',
    iconKey: 'box',
    tagline: 'Bespoke motion graphics, logo reveals, product explainers, and 3D visuals.',
    description:
      'Bring complex features and bold visual metaphors to life without physical limitations. Our motion designers craft sleek 2D UI explainers, photorealistic 3D product spins, and animated brand stingers.',
    deliverables: [
      '2D Motion Graphics & Explainer Videos',
      '3D Product Visualization & Exploded Views',
      'Animated Brand Logo Intros & Outros',
      'VFX Cleanup, Screen Replacements & Callouts'
    ]
  },
  {
    id: 'conceptualisation-scripting',
    num: '06',
    title: 'Conceptualisation & scripting',
    iconKey: 'script',
    tagline: 'Structured scene-by-scene scripts built around retention and clear CTAs.',
    description:
      'Random footage rarely converts. We write tight, time-coded scripts detailing every spoken line, on-screen text hook, B-roll visual cue, and closing call-to-action so shoots stay effortless and edits convert.',
    deliverables: [
      'Scene-by-Scene Visual Storyboards',
      'Time-Coded Dialogue & Voiceover Scripts',
      'B-Roll Shot Lists & On-Screen Hook Copy',
      'Conversion-Focused CTA Framing'
    ]
  }
];

// Mandatory Post-Production Technical Craft Details
const POST_PRODUCTION_CRAFT = [
  {
    num: '01',
    title: 'Retention-First Cut Pacing',
    desc: 'Every dead pause is trimmed. We structure micro-pattern interrupts every 2–3 seconds to keep viewers locked through the final CTA.',
    iconKey: 'scissors'
  },
  {
    num: '02',
    title: 'Cinema Color Grading',
    desc: 'Balanced skin tones, crisp highlight roll-off, and bespoke brand color palettes graded cleanly in DaVinci Resolve.',
    iconKey: 'sliders'
  },
  {
    num: '03',
    title: 'Layered Sound Design & SFX',
    desc: 'Licensed music tracks, tactile whooshes, risers, and mastered vocal levels engineered specifically for smartphone speakers.',
    iconKey: 'music'
  },
  {
    num: '04',
    title: 'Kinetic Captions & Graphics',
    desc: 'Over 60% of social feeds are watched silently at first—our custom animated captions guarantee instant visual comprehension.',
    iconKey: 'wand'
  }
];

// Aspect Ratio & Export Formats
const EXPORT_FORMATS = [
  {
    ratio: '9:16',
    name: 'Vertical Short-Form',
    platforms: 'Instagram Reels, YouTube Shorts, Story Ads',
    iconKey: 'smartphone'
  },
  {
    ratio: '16:9',
    name: 'Widescreen Cinema',
    platforms: 'YouTube, Brand Films, Website Hero Videos, TVC',
    iconKey: 'monitor'
  },
  {
    ratio: '1:1 / 4:5',
    name: 'Feed & Paid Social',
    platforms: 'Meta Performance Ads, LinkedIn Video, Carousels',
    iconKey: 'square'
  }
];

// Studio Software & Technical Stack
const EDITING_TOOLKIT = [
  { name: 'Adobe Premiere Pro', role: 'Primary Timeline Cutting' },
  { name: 'After Effects', role: '2D Motion & VFX' },
  { name: 'DaVinci Resolve', role: 'Cinema Color Grading' },
  { name: 'Blender & Cinema 4D', role: '3D Product Animation' },
  { name: 'Adobe Audition', role: 'Voice & SFX Mastering' },
  { name: 'Licensed Audio Vault', role: '100% Copyright-Safe Music' }
];

// 5-Step Production & Editing Workflow
const VIDEO_WORKFLOW = [
  {
    step: '01',
    title: 'Brief & Footage Upload',
    desc: 'Share your goals, brand kit, and raw clips via Google Drive/cloud—or schedule our in-house Video Shoot crew.'
  },
  {
    step: '02',
    title: 'Ideation & Script Lock',
    desc: 'We finalize the visual hook, storyboard, voiceover script, and pacing blueprint before editing begins.'
  },
  {
    step: '03',
    title: 'Assembly & Motion Cut',
    desc: 'Our editors build the rhythmic cut, add 2D/3D graphics, kinetic subtitles, color grading, and layered SFX.'
  },
  {
    step: '04',
    title: 'Review & Precision Polish',
    desc: 'Watch your draft via clean cloud review links and drop frame-accurate feedback for fast, zero-friction tweaks.'
  },
  {
    step: '05',
    title: 'Multi-Ratio Master Export',
    desc: 'Receive high-bitrate 4K/1080p masters formatted cleanly for Reels, YouTube, website headers, and paid ads.'
  }
];

const FAQ_ITEMS = [
  {
    q: 'Can we send our own raw footage for Video Editing, or do you also shoot the videos?',
    a: 'Both options are available. If you already have raw clips from your phone or camera, simply share a Google Drive folder and our editors handle everything from cutting to color and sound. If you need fresh visuals, our Video Shoot team handles full on-location or studio filming.'
  },
  {
    q: 'Are the background music tracks and sound effects safe from copyright strikes?',
    a: 'Yes, 100%. Every edit uses fully licensed commercial music and sound effects cleared for organic social media, YouTube monetization, and paid Meta/Google advertising.'
  },
  {
    q: 'How do revision rounds work once we receive the first cut?',
    a: 'You receive a clean private review link where you can leave exact timestamped notes (for example, adjusting a caption, swapping a clip, or changing music pacing). Our editors turn around refinements swiftly so your launch schedule stays on track.'
  },
  {
    q: 'Can you deliver the same video in both vertical (9:16) and widescreen (16:9) ratios?',
    a: 'Absolutely. We frame and re-compose motion graphics, captions, and focal subjects cleanly for every required aspect ratio—so you never get awkward cropped text across Reels, YouTube, or LinkedIn.'
  }
];

// ============================================================================
// REUSABLE PLAYABLE PORTFOLIO VIDEO CARD (NO INDUSTRY LABELS)
// Real HTML5 <video> with Automatic Animated Fallback + Interactive Controls
// ============================================================================

const PlayablePortfolioCard = ({
  video,
  isPlaying,
  isMuted,
  onTogglePlay,
  onToggleMute,
  onExpandTheater
}) => {
  const videoRef = useRef(null);
  const [videoFailed, setVideoFailed] = useState(false);
  const [progress, setProgress] = useState(0);

  // Sync HTML5 video play/pause
  useEffect(() => {
    const el = videoRef.current;
    if (!el || videoFailed) return;

    if (isPlaying) {
      const promise = el.play();
      if (promise !== undefined) {
        promise.catch(() => {
          setVideoFailed(true);
        });
      }
    } else {
      el.pause();
    }
  }, [isPlaying, videoFailed]);

  // Sync mute state
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
    }
  }, [isMuted]);

  // Progress bar ticker (supports both native video & animated fallback seamlessly)
  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      if (videoRef.current && !videoFailed && videoRef.current.duration) {
        const pct = (videoRef.current.currentTime / videoRef.current.duration) * 100;
        setProgress(isNaN(pct) ? 0 : pct);
      } else {
        setProgress((prev) => (prev >= 100 ? 0 : prev + 100 / (video.durationSec * 10)));
      }
    }, 100);
    return () => clearInterval(timer);
  }, [isPlaying, videoFailed, video.durationSec]);

  const elapsedSec = Math.min(video.durationSec, Math.floor((progress / 100) * video.durationSec));

  return (
    <div className="group rounded-3xl bg-white text-[#0A0A0A] border border-neutral-200 hover:border-[#EC5200] p-3.5 sm:p-4 shadow-xl transition-all flex flex-col justify-between">
      {/* 16:10 Playable Video Stage */}
      <div
        onClick={onTogglePlay}
        className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#0A0A0A] cursor-pointer select-none"
      >
        {!videoFailed ? (
          <video
            ref={videoRef}
            src={video.videoUrl}
            poster={video.poster}
            playsInline
            loop
            muted={isMuted}
            onError={() => setVideoFailed(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <img
            src={video.poster}
            onError={(e) => {
              e.currentTarget.src = video.fallbackPoster;
            }}
            alt={video.title}
            className={`w-full h-full object-cover transition-transform duration-[6000ms] ease-linear ${
              isPlaying ? 'scale-110 brightness-105' : 'scale-100'
            }`}
          />
        )}

        {/* Cinematic Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/40 pointer-events-none z-10" />

        {/* Top Bar: Reel Number + Audio & Theater Controls */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between z-20">
          <span className="px-3 py-1 rounded-full bg-[#EC5200] text-white text-[10px] font-bold uppercase tracking-wider shadow">
            Work {video.num} &bull; {video.format}
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleMute();
              }}
              className="w-8 h-8 rounded-full bg-black/70 hover:bg-[#EC5200] text-white flex items-center justify-center backdrop-blur transition-colors"
              aria-label={isMuted ? 'Unmute Video' : 'Mute Video'}
            >
              {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onExpandTheater(video);
              }}
              className="w-8 h-8 rounded-full bg-black/70 hover:bg-[#EC5200] text-white flex items-center justify-center backdrop-blur transition-colors"
              aria-label="Open Video Fullscreen"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Center Play / Pause Control */}
        <div
          className={`absolute inset-0 flex items-center justify-center z-20 transition-opacity duration-200 ${
            isPlaying ? 'opacity-0 group-hover:opacity-100' : 'opacity-100'
          }`}
        >
          <div className="w-16 h-16 rounded-full bg-[#EC5200]/95 text-white flex items-center justify-center shadow-2xl ring-4 ring-white/25 transition-transform group-hover:scale-105">
            {isPlaying ? (
              <Pause className="w-6 h-6 fill-white" />
            ) : (
              <Play className="w-6 h-6 fill-white ml-0.5" />
            )}
          </div>
        </div>

        {/* Bottom Live Playback Scrubber & Timecode */}
        <div className="absolute bottom-3 left-3.5 right-3.5 z-20 space-y-2">
          <div className="flex items-center justify-between text-[11px] font-bold text-white">
            <span className="inline-flex items-center gap-1.5">
              {isPlaying && (
                <span className="w-2 h-2 rounded-full bg-[#EC5200] animate-pulse" />
              )}
              <span>{isPlaying ? 'Playing Preview' : 'Click to Play'}</span>
            </span>
            <span className="font-mono text-[10px] text-neutral-200">
              0:{String(elapsedSec).padStart(2, '0')} / {video.durationLabel}
            </span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-white/25 overflow-hidden">
            <div
              className="h-full bg-[#EC5200] transition-all duration-100"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Clean Portfolio Video Metadata (Zero Industry Tags) */}
      <div className="pt-4 px-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h3 className="font-display text-lg font-bold text-[#0A0A0A] group-hover:text-[#EC5200] transition-colors">
            {video.title}
          </h3>
          <p className="text-xs text-neutral-600 mt-0.5">{video.editCraft}</p>
        </div>
        <button
          type="button"
          onClick={onTogglePlay}
          className={`px-4 py-2 rounded-full text-xs font-bold transition-colors shrink-0 self-start sm:self-center ${
            isPlaying
              ? 'bg-[#0A0A0A] text-white'
              : 'bg-orange-50 text-[#EC5200] hover:bg-[#EC5200] hover:text-white'
          }`}
        >
          {isPlaying ? 'Pause' : 'Play Video'}
        </button>
      </div>
    </div>
  );
};

// ============================================================================
// MAIN APPLICATION — MSQUAREMEDIA VIDEO CREATION & EDITING PAGE
// ============================================================================

export default function VideoCreationPage() {
  // Playable 4-Video Portfolio State
  const [activeVideoId, setActiveVideoId] = useState('vid-01');
  const [isMuted, setIsMuted] = useState(true);
  const [theaterVideo, setTheaterVideo] = useState(null);

  // Active Service Selected Inside "Our Video Creation and Editing Services" (6 Tiles from Image)
  const [activeServiceId, setActiveServiceId] = useState('video-editing');

  // Video Editing Requirement Brief Form State
  const [selectedServices, setSelectedServices] = useState([
    'Video Editing',
    'Conceptualisation & scripting'
  ]);
  const [selectedRatios, setSelectedRatios] = useState(['9:16 Vertical Reels / Shorts']);
  const [briefForm, setBriefForm] = useState({
    fullName: '',
    brandName: '',
    email: '',
    phone: '',
    footageStatus: 'We have raw footage ready to share',
    volume: 'Monthly Video Pipeline (8 – 15 Videos)',
    notes: ''
  });
  const [briefSubmitted, setBriefSubmitted] = useState(false);

  // FAQ State
  const [openFaqIdx, setOpenFaqIdx] = useState(0);

  // Smooth scroll helper
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Toggle service in brief form
  const toggleFormService = (title) => {
    setSelectedServices((prev) =>
      prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title]
    );
  };

  // Toggle aspect ratio in brief form
  const toggleFormRatio = (ratio) => {
    setSelectedRatios((prev) =>
      prev.includes(ratio) ? prev.filter((item) => item !== ratio) : [...prev, ratio]
    );
  };

  // Jump to brief prefilled with specific service
  const jumpToBriefWithService = (serviceTitle) => {
    if (!selectedServices.includes(serviceTitle)) {
      setSelectedServices((prev) => [...prev, serviceTitle]);
    }
    setBriefSubmitted(false);
    scrollToSection('video-brief-form');
  };

  // Submit brief form
  const handleBriefSubmit = (e) => {
    e.preventDefault();
    setBriefSubmitted(true);
  };

  const activeServiceObj =
    VIDEO_SIX_SERVICES.find((s) => s.id === activeServiceId) || VIDEO_SIX_SERVICES[0];

  // Icon renderer
  const renderIcon = (key, cls = 'w-5 h-5') => {
    switch (key) {
      case 'zap':
        return <Zap className={cls} />;
      case 'film':
        return <Film className={cls} />;
      case 'clock':
        return <Clock className={cls} />;
      case 'lightbulb':
        return <Lightbulb className={cls} />;
      case 'scissors':
        return <Scissors className={cls} />;
      case 'clapperboard':
        return <Clapperboard className={cls} />;
      case 'mic':
        return <Mic className={cls} />;
      case 'box':
        return <Box className={cls} />;
      case 'script':
        return <FileText className={cls} />;
      case 'sliders':
        return <Sliders className={cls} />;
      case 'music':
        return <Music className={cls} />;
      case 'wand':
        return <Wand2 className={cls} />;
      case 'smartphone':
        return <Smartphone className={cls} />;
      case 'monitor':
        return <Monitor className={cls} />;
      case 'square':
        return <Square className={cls} />;
      default:
        return <Video className={cls} />;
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
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#EC5200]/45 bg-[#EC5200]/15 text-[#EC5200] text-[11px] font-bold uppercase tracking-[0.18em]">
                <Film className="w-3.5 h-3.5" />
                <span>Msquaremedia Motion Studio &bull; Video Creation &amp; Editing</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.06]">
                Every Frame Cut to <span className="text-[#EC5200]">Hold Attention</span> &amp; Convert.
              </h1>

              <p className="text-base sm:text-lg text-neutral-300 max-w-2xl leading-relaxed">
                Modern algorithms reward watch time—not static slideshows. From{' '}
                <strong className="text-white">Creative Ideation &amp; Scripting</strong> to{' '}
                <strong className="text-white">Cinema Shoots</strong>,{' '}
                <strong className="text-white">2D/3D Animation</strong>, and razor-sharp{' '}
                <strong className="text-white">Video Editing</strong>, Msquaremedia engineers scroll-stopping video assets at studio velocity.
              </p>

              <div className="flex flex-wrap gap-3.5 pt-2">
                <button
                  onClick={() => scrollToSection('playable-video-portfolio')}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#EC5200] hover:bg-[#FF620F] text-white text-xs sm:text-sm font-bold tracking-wide transition-all shadow-lg shadow-[#EC5200]/30"
                >
                  <Play className="w-4 h-4 fill-white" />
                  <span>Watch Our 4 Portfolio Cuts</span>
                </button>
                <button
                  onClick={() => scrollToSection('video-brief-form')}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white hover:bg-neutral-100 text-[#0A0A0A] text-xs sm:text-sm font-bold tracking-wide transition-all"
                >
                  <span>Start Your Video Project</span>
                  <ArrowRight className="w-4 h-4 text-[#EC5200]" />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-5 border-t border-white/10 text-xs font-semibold text-neutral-300">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#EC5200]" />
                  4K Color &amp; Sound Mastering
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#EC5200]" />
                  100% Copyright-Safe Music
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Layers className="w-4 h-4 text-[#EC5200]" />
                  9:16, 16:9 &amp; 1:1 Exports
                </span>
              </div>
            </div>

            {/* Right Crisp Pure White Studio Overview Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-white text-[#0A0A0A] border border-neutral-200 p-6 sm:p-8 shadow-2xl space-y-5">
                <div className="flex items-center justify-between pb-4 border-b border-neutral-200">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[#EC5200] font-bold">
                      M² Post-Production Suite
                    </p>
                    <h2 className="font-display text-xl font-bold text-[#0A0A0A] mt-0.5">
                      Script to Final Master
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
                    onClick={() => scrollToSection('playable-video-portfolio')}
                    className="w-full flex items-center justify-between p-3.5 rounded-2xl bg-neutral-50 hover:bg-orange-50 border border-neutral-200 hover:border-[#EC5200]/60 transition-all text-left"
                  >
                    <div>
                      <span className="text-[10px] uppercase tracking-widest text-[#EC5200] font-bold block">
                        01 // Playable Showreel
                      </span>
                      <span className="text-xs sm:text-sm font-bold text-[#0A0A0A]">
                        Play 4 Curated Portfolio Video Edits
                      </span>
                    </div>
                    <ArrowDownRight className="w-4 h-4 text-[#EC5200] shrink-0" />
                  </button>

                  <button
                    onClick={() => scrollToSection('video-creation-services')}
                    className="w-full flex items-center justify-between p-3.5 rounded-2xl bg-neutral-50 hover:bg-orange-50 border border-neutral-200 hover:border-[#EC5200]/60 transition-all text-left"
                  >
                    <div>
                      <span className="text-[10px] uppercase tracking-widest text-[#EC5200] font-bold block">
                        02 // 6 Studio Services
                      </span>
                      <span className="text-xs sm:text-sm font-bold text-[#0A0A0A]">
                        Ideation, Shoot, Editing, Voiceover &amp; 2D/3D
                      </span>
                    </div>
                    <ArrowDownRight className="w-4 h-4 text-[#EC5200] shrink-0" />
                  </button>

                  <button
                    onClick={() => scrollToSection('video-brief-form')}
                    className="w-full flex items-center justify-between p-3.5 rounded-2xl bg-orange-50 hover:bg-orange-100/80 border border-[#EC5200]/40 transition-all text-left"
                  >
                    <div>
                      <span className="text-[10px] uppercase tracking-widest text-[#EC5200] font-bold block">
                        03 // Custom Edit Pipeline
                      </span>
                      <span className="text-xs sm:text-sm font-bold text-[#0A0A0A]">
                        Send Your Video Editing Requirements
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
          <span>Creative Ideation</span>
          <span>&bull;</span>
          <span>Video Editing</span>
          <span>&bull;</span>
          <span>Video Shoot</span>
          <span>&bull;</span>
          <span>Voiceover</span>
          <span>&bull;</span>
          <span>2D and 3D Animation</span>
          <span>&bull;</span>
          <span>Conceptualisation &amp; Scripting</span>
          <span>&bull;</span>
          <span>Creative Ideation</span>
          <span>&bull;</span>
          <span>Video Editing</span>
          <span>&bull;</span>
          <span>Video Shoot</span>
          <span>&bull;</span>
          <span>Voiceover</span>
          <span>&bull;</span>
          <span>2D and 3D Animation</span>
          <span>&bull;</span>
          <span>Conceptualisation &amp; Scripting</span>
          <span>&bull;</span>
        </div>
      </div>

      {/* =====================================================================
          SECTION 2: STUDIO BENCHMARKS STRIP (PURE WHITE)
      ===================================================================== */}
      <section className="py-16 sm:py-20 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {STUDIO_BENCHMARKS.map((item) => (
              <div
                key={item.label}
                className="rounded-3xl bg-white border border-neutral-200 border-t-4 border-t-[#EC5200] p-7 shadow-md hover:shadow-lg transition-all space-y-4"
              >
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-2xl bg-orange-50 border border-[#EC5200]/25 flex items-center justify-center text-[#EC5200]">
                    {renderIcon(item.iconKey, 'w-5 h-5')}
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400">
                    M² Edit Standard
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
          SECTION 3: PLAYABLE 4-VIDEO PORTFOLIO WORK SECTION
          Pure 2x2 Playable Video Showcase — ZERO Industry Labels or Filters
      ===================================================================== */}
      <section
        id="playable-video-portfolio"
        className="py-20 sm:py-28 bg-neutral-50 border-b border-neutral-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.22em] text-[#EC5200]">
                <Play className="w-3.5 h-3.5 fill-[#EC5200]" />
                <span>Portfolio Showreel</span>
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#0A0A0A] mt-2 leading-tight">
                Selected Video Editing &amp; Motion Work
              </h2>
            </div>
            <p className="text-sm sm:text-base text-neutral-600 max-w-md leading-relaxed">
              Press play on any of the four portfolio cuts below to preview our pacing, transitions, sound design, and visual finish—or expand into fullscreen theater mode.
            </p>
          </div>

          {/* Clean 2x2 Grid of 4 Playable Videos */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {PORTFOLIO_VIDEOS.map((vid) => (
              <PlayablePortfolioCard
                key={vid.id}
                video={vid}
                isPlaying={activeVideoId === vid.id}
                isMuted={isMuted}
                onTogglePlay={() =>
                  setActiveVideoId((prev) => (prev === vid.id ? null : vid.id))
                }
                onToggleMute={() => setIsMuted((prev) => !prev)}
                onExpandTheater={(v) => {
                  setActiveVideoId(null);
                  setTheaterVideo(v);
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 4: "OUR VIDEO CREATION AND EDITING SERVICES"
          Directly mirrors the provided reference image (image_4e1aa6.png)
          with all 6 exact services styled cleanly in Msquaremedia's Brand Theme
          + Interactive Detail Expansion Panel below the 6 tiles
      ===================================================================== */}
      <section
        id="video-creation-services"
        className="py-20 sm:py-28 bg-[#0A0A0A] text-white border-b border-neutral-800 relative overflow-hidden"
      >
        <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[620px] h-[340px] rounded-full bg-[#EC5200]/20 blur-[140px]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Exact Centered Heading from Reference Image */}
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#EC5200]">
              End-to-End Video Capabilities
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-white leading-tight">
              Our Video Creation and Editing Services
            </h2>
            <p className="text-sm sm:text-base text-[#A3A3A3]">
              Click any of our six studio services below to inspect exact deliverables and how we execute it for your brand.
            </p>
          </div>

          {/* Exact 4-Column Structural Grid (Row 1: 4 Tiles, Row 2: 2 Tiles — matching image_4e1aa6.png) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            {VIDEO_SIX_SERVICES.map((svc) => {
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

          {/* Crisp Pure White Active Service Deep-Dive Detail Card */}
          <div className="rounded-3xl bg-white text-[#0A0A0A] border-2 border-[#EC5200]/50 p-7 sm:p-10 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 border border-[#EC5200]/35 text-[#EC5200] text-[11px] font-bold uppercase tracking-wider">
                <span>Service {activeServiceObj.num}</span>
                <span>&bull;</span>
                <span>Msquaremedia Studio</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0A0A0A]">
                {activeServiceObj.title}
              </h3>
              <p className="font-editorial italic text-lg text-[#EC5200]">
                {activeServiceObj.tagline}
              </p>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                {activeServiceObj.description}
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => jumpToBriefWithService(activeServiceObj.title)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#EC5200] hover:bg-[#FF620F] text-white text-xs sm:text-sm font-bold shadow-md shadow-[#EC5200]/25 transition-all"
                >
                  <span>Include {activeServiceObj.title} in Brief</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-neutral-50 border border-neutral-200 border-l-4 border-l-[#EC5200] p-6 space-y-3">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#EC5200]">
                  Key Studio Deliverables
                </p>
                <ul className="space-y-2.5">
                  {activeServiceObj.deliverables.map((item) => (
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
          SECTION 5: MANDATORY POST-PRODUCTION CRAFT & EXPORT FORMATS (PURE WHITE)
      ===================================================================== */}
      <section className="py-20 sm:py-24 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Post-Production Craft Pillars */}
          <div>
            <div className="max-w-2xl mb-10">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#EC5200]">
                Inside The Edit Suite
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0A0A0A] mt-2 leading-tight">
                What Separates a Basic Cut From a High-Converting Video
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {POST_PRODUCTION_CRAFT.map((item) => (
                <div
                  key={item.num}
                  className="rounded-3xl bg-neutral-50 border border-neutral-200 hover:border-[#EC5200]/60 p-6 transition-all space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-white border border-neutral-200 text-[#EC5200] flex items-center justify-center shadow-sm">
                      {renderIcon(item.iconKey, 'w-5 h-5')}
                    </div>
                    <span className="font-display text-xs font-bold text-[#EC5200]">
                      {item.num}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#0A0A0A]">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Multi-Platform Export Ratios + Pro Editing Software Stack */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Aspect Ratio Exports */}
            <div className="lg:col-span-6 rounded-3xl bg-neutral-50 border border-neutral-200 p-7 sm:p-8 space-y-5">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#EC5200]">
                  Omnichannel Delivery
                </span>
                <h3 className="font-display text-2xl font-bold text-[#0A0A0A] mt-1">
                  Mastered for Every Aspect Ratio
                </h3>
              </div>
              <div className="space-y-3">
                {EXPORT_FORMATS.map((fmt) => (
                  <div
                    key={fmt.ratio}
                    className="rounded-2xl bg-white border border-neutral-200 p-4 flex items-center gap-4 shadow-sm"
                  >
                    <div className="w-12 h-12 rounded-xl bg-orange-50 border border-[#EC5200]/30 text-[#EC5200] flex flex-col items-center justify-center shrink-0">
                      {renderIcon(fmt.iconKey, 'w-4 h-4')}
                      <span className="text-[9px] font-bold mt-0.5">{fmt.ratio}</span>
                    </div>
                    <div>
                      <p className="font-display text-sm sm:text-base font-bold text-[#0A0A0A]">
                        {fmt.name}
                      </p>
                      <p className="text-xs text-neutral-600 mt-0.5">{fmt.platforms}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Editing Software & Technical Standards */}
            <div className="lg:col-span-6 rounded-3xl bg-neutral-50 border border-neutral-200 p-7 sm:p-8 space-y-5">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#EC5200]">
                  Studio Pipeline Stack
                </span>
                <h3 className="font-display text-2xl font-bold text-[#0A0A0A] mt-1">
                  Industry-Standard Editing Suite
                </h3>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {EDITING_TOOLKIT.map((tool) => (
                  <div
                    key={tool.name}
                    className="rounded-2xl bg-white border border-neutral-200 p-4 shadow-sm"
                  >
                    <p className="font-display text-sm font-bold text-[#0A0A0A]">{tool.name}</p>
                    <p className="text-[11px] font-semibold text-[#EC5200] mt-0.5">{tool.role}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 6: 5-STEP VIDEO PRODUCTION & EDITING WORKFLOW (OBSIDIAN + WHITE CARDS)
      ===================================================================== */}
      <section className="py-20 bg-[#0A0A0A] text-white border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#EC5200]">
              Frictionless Turnaround
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2">
              How Your Raw Footage Becomes a Masterpiece
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {VIDEO_WORKFLOW.map((item) => (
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
          SECTION 7: VIDEO EDITING REQUIREMENT FORM (LIGHT CANVAS + PURE WHITE CARDS)
      ===================================================================== */}
      <section
        id="video-brief-form"
        className="py-20 sm:py-28 bg-neutral-50 border-b border-neutral-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Pure White Studio Desk Card */}
            <div className="lg:col-span-4 rounded-3xl bg-white border border-neutral-200 border-t-4 border-t-[#EC5200] p-7 shadow-lg space-y-6 lg:sticky lg:top-8">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#EC5200]">
                  M² Video Production Desk
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0A0A0A] mt-1 leading-tight">
                  Send Your Video Requirements
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 mt-2 leading-relaxed">
                  Select the video services and aspect ratios you need—whether a single flagship commercial or a monthly editing pipeline.
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-neutral-200">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                    Selected Video Services ({selectedServices.length})
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {selectedServices.length > 0 ? (
                      selectedServices.map((s) => (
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
                    Selected Output Ratios ({selectedRatios.length})
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {selectedRatios.map((r) => (
                      <span
                        key={r}
                        className="px-2.5 py-1 rounded-full bg-[#0A0A0A] text-white text-[10px] font-bold"
                      >
                        {r}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Pure White Requirement Form */}
            <div className="lg:col-span-8 rounded-3xl bg-white border border-neutral-200 shadow-xl p-6 sm:p-10">
              {briefSubmitted ? (
                <div className="rounded-2xl bg-neutral-50 border border-neutral-200 border-l-4 border-l-[#EC5200] p-7 space-y-4">
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#EC5200]">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Video Project Brief Received</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#0A0A0A]">
                    Our Post-Production Lead Will Connect Shortly!
                  </h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">
                    Thank you, <strong>{briefForm.fullName || 'Partner'}</strong>. We have logged your video requirements for{' '}
                    <strong>{briefForm.brandName || 'your brand'}</strong> covering{' '}
                    <strong>{selectedServices.join(', ')}</strong>. Expect a tailored production roadmap via WhatsApp or Email.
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
                        footageStatus: 'We have raw footage ready to share',
                        volume: 'Monthly Video Pipeline (8 – 15 Videos)',
                        notes: ''
                      });
                    }}
                    className="px-6 py-2.5 rounded-full bg-[#EC5200] hover:bg-[#FF620F] text-white text-xs font-bold"
                  >
                    Submit Another Video Brief
                  </button>
                </div>
              ) : (
                <form onSubmit={handleBriefSubmit} className="space-y-7">
                  {/* Step 1: Select From the 6 Services */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-[0.16em] text-[#0A0A0A] mb-3">
                      1. Choose Required Video Creation &amp; Editing Services
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                      {VIDEO_SIX_SERVICES.map((svc) => {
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

                  {/* Step 2: Output Format Ratios */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-[0.16em] text-[#0A0A0A] mb-3">
                      2. Select Required Export Formats
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {[
                        '9:16 Vertical Reels / Shorts',
                        '16:9 YouTube / Brand Film',
                        '1:1 / 4:5 Paid Ad Cuts'
                      ].map((ratio) => {
                        const active = selectedRatios.includes(ratio);
                        return (
                          <button
                            type="button"
                            key={ratio}
                            onClick={() => toggleFormRatio(ratio)}
                            className={`px-4 py-2.5 rounded-full text-xs font-bold transition-all border ${
                              active
                                ? 'bg-[#0A0A0A] text-white border-[#EC5200]'
                                : 'bg-neutral-50 text-neutral-700 border-neutral-200 hover:border-[#EC5200]'
                            }`}
                          >
                            {ratio}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Step 3: Contact & Production Context */}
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
                          placeholder="Your name"
                          className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm focus:outline-none focus:border-[#EC5200]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                          Brand / Channel Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={briefForm.brandName}
                          onChange={(e) =>
                            setBriefForm({ ...briefForm, brandName: e.target.value })
                          }
                          placeholder="Your brand or creator name"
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
                          Footage Availability
                        </label>
                        <select
                          value={briefForm.footageStatus}
                          onChange={(e) =>
                            setBriefForm({ ...briefForm, footageStatus: e.target.value })
                          }
                          className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm focus:outline-none focus:border-[#EC5200]"
                        >
                          <option value="We have raw footage ready to share">
                            We have raw footage ready to share
                          </option>
                          <option value="We need Msquaremedia to shoot + edit">
                            We need Msquaremedia to shoot + edit
                          </option>
                          <option value="2D / 3D Animation or Stock-Based Video">
                            2D / 3D Animation or Stock-Based Video
                          </option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                          Estimated Volume
                        </label>
                        <select
                          value={briefForm.volume}
                          onChange={(e) => setBriefForm({ ...briefForm, volume: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm focus:outline-none focus:border-[#EC5200]"
                        >
                          <option value="One-Off Commercial / Brand Film">
                            One-Off Commercial / Brand Film
                          </option>
                          <option value="Monthly Video Pipeline (8 – 15 Videos)">
                            Monthly Video Pipeline (8 – 15 Videos)
                          </option>
                          <option value="High-Velocity Scale (15+ Videos / Month)">
                            High-Velocity Scale (15+ Videos / Month)
                          </option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                        Reference Links &amp; Creative Notes
                      </label>
                      <textarea
                        rows={3}
                        value={briefForm.notes}
                        onChange={(e) => setBriefForm({ ...briefForm, notes: e.target.value })}
                        placeholder="Share reference video links, desired editing style (fast-paced, cinematic, minimalist), or launch deadlines..."
                        className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm focus:outline-none focus:border-[#EC5200]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 py-4 rounded-full bg-[#EC5200] hover:bg-[#FF620F] text-white text-sm font-bold tracking-wide transition-all shadow-lg shadow-[#EC5200]/25"
                    >
                      <Send className="w-4 h-4" />
                      <span>Submit Video Editing Requirement</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 8: FAQ ACCORDION (PURE WHITE)
      ===================================================================== */}
      <section className="py-20 bg-white border-b border-neutral-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#EC5200]">
              Production Clarity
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
          SECTION 9: CLOSING BRAND ORANGE CTA BANNER (PURE WHITE SURROUND)
      ===================================================================== */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-br from-[#EC5200] to-orange-700 p-8 sm:p-14 text-center space-y-5 shadow-2xl">
            <span className="inline-block px-3.5 py-1 rounded-full bg-white/15 text-white text-[11px] font-bold uppercase tracking-[0.22em]">
              Msquaremedia Motion Studio
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-white max-w-3xl mx-auto leading-tight">
              Ready to Turn Raw Clips Into High-Retention Brand Videos?
            </h2>
            <p className="text-sm sm:text-base text-white/90 max-w-xl mx-auto leading-relaxed">
              Share your footage or concept today and let our editors, animators, and directors build a consistent visual engine for your brand.
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-3">
              <button
                onClick={() => scrollToSection('video-brief-form')}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white hover:bg-neutral-100 text-[#0A0A0A] text-xs sm:text-sm font-bold tracking-wide transition-all shadow-xl"
              >
                <span>Start Your Video Brief</span>
                <ArrowRight className="w-4 h-4 text-[#EC5200]" />
              </button>
              <button
                onClick={() => scrollToSection('playable-video-portfolio')}
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-white/15 hover:bg-white/25 text-white text-xs sm:text-sm font-bold tracking-wide transition-all"
              >
                <Sparkles className="w-4 h-4" />
                <span>Replay Portfolio Cuts</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          FULLSCREEN THEATER VIDEO MODAL (PURE WHITE FRAME)
      ===================================================================== */}
      {theaterVideo && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setTheaterVideo(null)}
        >
          <div
            className="bg-white text-[#0A0A0A] rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl border border-neutral-200 p-5 sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <span className="px-3 py-1 rounded-full bg-[#EC5200] text-white text-[10px] font-bold uppercase tracking-wider">
                  Work {theaterVideo.num} &bull; {theaterVideo.format}
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0A0A0A] mt-2">
                  {theaterVideo.title}
                </h3>
                <p className="text-xs text-neutral-500 mt-0.5">{theaterVideo.editCraft}</p>
              </div>
              <button
                type="button"
                onClick={() => setTheaterVideo(null)}
                className="w-9 h-9 rounded-full bg-neutral-100 hover:bg-neutral-200 text-[#0A0A0A] flex items-center justify-center shrink-0"
                aria-label="Close Theater Player"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="rounded-2xl overflow-hidden bg-[#0A0A0A] aspect-video">
              <video
                src={theaterVideo.videoUrl}
                poster={theaterVideo.poster}
                controls
                autoPlay
                playsInline
                className="w-full h-full object-cover"
              />
            </div>

            <div className="mt-5 pt-4 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-semibold text-neutral-500">
                Duration: <strong className="text-[#0A0A0A]">{theaterVideo.durationLabel}</strong>
              </span>
              <button
                type="button"
                onClick={() => {
                  setTheaterVideo(null);
                  jumpToBriefWithService('Video Editing');
                }}
                className="px-6 py-2.5 rounded-full bg-[#EC5200] hover:bg-[#FF620F] text-white text-xs font-bold"
              >
                Request Similar Edit Style &rarr;
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}