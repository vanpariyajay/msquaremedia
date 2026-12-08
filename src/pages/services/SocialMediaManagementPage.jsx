import React, { useState } from 'react';
import {
  Sparkles,
  TrendingUp,
  Users,
  Calendar,
  BarChart3,
  Megaphone,
  Target,
  ShieldCheck,
  ArrowRight,
  ArrowUpRight,
  ArrowDownRight,
  CheckCircle2,
  Check,
  Heart,
  MessageCircle,
  Send,
  Bookmark,
  Home,
  Search,
  PlusSquare,
  Film,
  User,
  MoreHorizontal,
  ChevronDown,
  X,
  Eye,
  Layers,
  Zap,
  Share2,
  Award
} from 'lucide-react';

// ============================================================================
// DATA MODELS — MSQUAREMEDIA SOCIAL MEDIA MANAGEMENT PAGE (ZERO PRICING)
// ============================================================================

const SOCIAL_IMPACT_METRICS = [
  {
    value: '65M+',
    label: 'Organic & Paid Impressions',
    sub: 'High-retention Reels, cultural moment marketing, and algorithmic Meta/YouTube distribution engineered for recall.',
    iconKey: 'eye'
  },
  {
    value: '3.8x',
    label: 'Avg. Engagement Velocity',
    sub: 'Moving brands past passive vanity likes into active saves, group-chat shares, comments, and direct DM inquiries.',
    iconKey: 'trending'
  },
  {
    value: '100%',
    label: 'Consistent Calendar Execution',
    sub: 'From monthly strategy pillars and daily publishing to rapid comment & DM responses—zero missed beats.',
    iconKey: 'calendar'
  }
];

// Exact 6 Core Social Media Management Services (Adapted from 3rd Reference Image into Msquaremedia Theme)
const SOCIAL_SIX_SERVICES = [
  {
    id: 'strategy-planning',
    num: '01',
    title: 'Social Media Strategy & Planning',
    tag: 'Research-First Roadmap',
    description:
      'We start with a social media marketing strategy built on real audience and competitor research, not templates. From platform selection to content pillars, every calendar and campaign ties back to clear KPIs.',
    iconKey: 'target',
    leftBullets: ['Audience Research', 'Platform Selection', 'Campaign Planning'],
    rightBullets: ['Competitor Research', 'Content Pillars', 'KPI Tracking']
  },
  {
    id: 'social-management',
    num: '02',
    title: 'Social Media Management',
    tag: 'Daily Brand Presence',
    description:
      'As a social media marketing agency in Ahmedabad, we handle the day-to-day so your brand shows up consistently, from publishing and profile upkeep to replying in your comments and DMs.',
    iconKey: 'calendar',
    leftBullets: ['Content Publishing', 'Community Management', 'Monthly Calendars'],
    rightBullets: ['Profile Management', 'Comments & DMs', 'Reporting']
  },
  {
    id: 'content-creation',
    num: '03',
    title: 'Social Media Content Creation',
    tag: 'Scroll-Stopping Studio',
    description:
      'This is where we differentiate: bold reels, scroll-stopping graphics, sharp copywriting and meme marketing that turns trends into content your audience actually shares.',
    iconKey: 'sparkles',
    leftBullets: ['Creative Content', 'Graphic Design', 'Meme Marketing'],
    rightBullets: ['Reels & Video', 'Copywriting', 'Trend-Led Content']
  },
  {
    id: 'paid-social-ads',
    num: '04',
    title: 'Paid Social Media Advertising',
    tag: 'Conversion Media Buying',
    description:
      'Paid advertising is one of our core social media marketing services in Ahmedabad, covering Meta, Instagram and YouTube ads built for real conversions, not just reach.',
    iconKey: 'megaphone',
    leftBullets: ['Meta Ads', 'Facebook Ads', 'Audience Targeting'],
    rightBullets: ['Instagram Ads', 'YouTube Ads', 'Lead Generation']
  },
  {
    id: 'influencer-creator',
    num: '05',
    title: 'Influencer & Creator Marketing',
    tag: 'Credible Social Proof',
    description:
      'With 100+ influencer collaborations behind us, we connect your brand with creators who bring real credibility and reach, not just followers.',
    iconKey: 'users',
    leftBullets: ['Influencer Marketing', 'Audience Reach'],
    rightBullets: ['Creator Collaborations', 'Brand Credibility']
  },
  {
    id: 'community-management',
    num: '06',
    title: 'Community Management',
    tag: 'Reputation & Conversations',
    description:
      "We stay on top of your comments, DMs and customer queries so every interaction builds engagement and protects your brand's reputation.",
    iconKey: 'chat',
    leftBullets: ['Comments Management', 'Customer Queries', 'Brand Reputation'],
    rightBullets: ['DM Management', 'Engagement', 'Community Building']
  }
];

// 3-Client Criss-Cross Social Showcase (Inspired by Reference Images 1 & 2)
// Each client includes 9 clickable 3x3 grid posts + live smartphone Instagram mockup preview
const CLIENT_SHOWCASE_DATA = [
  {
    id: 'client-zaveri',
    name: 'ZAVERI HERITAGE JEWELS',
    handle: 'zaveriheritage.official',
    location: 'Ahmedabad, India',
    industry: 'Fine Jewellery & Luxury',
    layoutSide: 'visual-left', // Criss-Cross 1: Visual Left, Content Right
    summary:
      'We helped Zaveri Heritage make the shift from B2B wholesale to a coveted B2C luxury label with a refreshed visual identity, a curated Instagram presence built from scratch, and bridal campaigns designed to connect with modern jewellery buyers.',
    tags: ['BRAND STRATEGY', 'SOCIAL MEDIA', 'INFLUENCER MARKETING', 'PERFORMANCE MARKETING'],
    metrics: [
      { value: '2.4M+', label: 'Regional Bridal Reach' },
      { value: '3.9x', label: 'Showroom Appointments' },
      { value: '+185%', label: 'Organic Profile Visits' }
    ],
    caseStudy: {
      challenge:
        'Transitioning a trusted heritage jewellery house into a modern digital-first B2C destination without losing luxury prestige.',
      strategy:
        'Built an editorial 9-grid aesthetic alternating macro gemstone photography, bridal campaign storytelling, and creator try-on Reels paired with targeted Meta showroom booking ads.',
      outcome:
        'Transformed Instagram into the showroom’s #1 discovery channel during festive and wedding seasons, driving verified high-ticket inquiries daily.'
    },
    posts: [
      {
        id: 'z1',
        title: 'Bridal Couture',
        overlayText: 'Royal Heirloom',
        likes: '1,420',
        date: '18 OCTOBER',
        caption:
          'Each gleaming facet echoes generations of handcrafted heritage, sculpted for the modern Indian bride. Book a private viewing via DM.',
        image:
          'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=600&q=85',
        fallback: 'https://placehold.co/500x500/141414/EC5200?text=Bridal+Couture1'
      },
      {
        id: 'z2',
        title: 'Pristine Drops',
        overlayText: 'Pristine',
        likes: '1,890',
        date: '14 OCTOBER',
        caption:
          'Precision-set polki & emerald drops crafted to catch every room’s light. Tap to inquire on WhatsApp.',
        image:
          'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=85',
        fallback: 'https://placehold.co/500x500/141414/EC5200?text=Pristine+Drops'
      },
      {
        id: 'z3',
        title: 'Editorial Film',
        overlayText: 'Behind The Shine',
        likes: '2,110',
        date: '10 OCTOBER',
        caption:
          'Inside the studio lights: bringing our Festive Jubilee campaign to life frame by frame.',
        image:
          'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=85',
        fallback: 'https://placehold.co/500x500/141414/EC5200?text=Editorial+Film'
      },
      {
        id: 'z4',
        title: 'Secrets Unfold',
        overlayText: 'Untold Craft',
        likes: '980',
        date: '06 OCTOBER',
        caption:
          'In the quiet details of handcrafted gold, timeless stories unfold for generations to come.',
        image:
          'https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=600&q=85',
        fallback: 'https://placehold.co/500x500/141414/EC5200?text=Untold+Craft'
      },
      {
        id: 'z5',
        title: 'Garden of Eden',
        overlayText: 'Garden of Eden',
        likes: '2,640',
        date: '02 OCTOBER',
        caption:
          'Introducing Garden of Eden — organic silhouettes meeting high-karat artistry.',
        image:
          'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=600&q=85',
        fallback: 'https://placehold.co/500x500/141414/EC5200?text=Garden+Of+Eden'
      },
      {
        id: 'z6',
        title: 'Emerald Aura',
        overlayText: 'Beyond Beauty',
        likes: '1,730',
        date: '28 SEPTEMBER',
        caption:
          'Uncut diamonds paired with deep Zambian emeralds — an unmistakable signature.',
        image:
          'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=600&q=85',
        fallback: 'https://placehold.co/500x500/141414/EC5200?text=Emerald+Aura'
      },
      {
        id: 'z7',
        title: 'Crimson Bridal',
        overlayText: 'Festive Edit',
        likes: '3,020',
        date: '22 SEPTEMBER',
        caption:
          'Statement chokers built for grand celebrations. Visit our flagship Ahmedabad showroom.',
        image:
          'https://images.unsplash.com/photo-1588444837495-c6cfeb53f32d?auto=format&fit=crop&w=600&q=85',
        fallback: 'https://placehold.co/500x500/141414/EC5200?text=Crimson+Bridal'
      },
      {
        id: 'z8',
        title: 'Jubilee Monochrome',
        overlayText: 'JUBILEE',
        likes: '1,540',
        date: '18 SEPTEMBER',
        caption:
          'Minimal monochrome frames letting pure diamond brilliance do all the talking.',
        image:
          'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=600&q=85',
        fallback: 'https://placehold.co/500x500/141414/EC5200?text=Jubilee'
      },
      {
        id: 'z9',
        title: 'Solitaire Glow',
        overlayText: 'Pure Radiance',
        likes: '1,910',
        date: '12 SEPTEMBER',
        caption:
          'Certified brilliance designed to transition effortlessly from cocktail evenings to weddings.',
        image:
          'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=600&q=85',
        fallback: 'https://placehold.co/500x500/141414/EC5200?text=Solitaire+Glow'
      }
    ]
  },
  {
    id: 'client-velvet',
    name: "VELVET BREW CAFÉ",
    handle: 'velvetbrew.official',
    location: 'Gujarat & Multi-City',
    industry: 'Hospitality, QSR & Franchise',
    layoutSide: 'visual-right', // Criss-Cross 2: Content Left, Visual Right
    summary:
      'We repositioned Velvet Brew Café, turned its signature "Cold Coffee & Chill" vibe into a recognizable cultural brand idea, and combined social media, moment-marketing memes, SEO, and paid campaigns to accelerate café footfall and franchise growth.',
    tags: ['BRAND STRATEGY', 'SOCIAL MEDIA', 'MEME MARKETING', 'PERFORMANCE MARKETING'],
    metrics: [
      { value: '4.6M+', label: 'Hyper-Local Impressions' },
      { value: '94%', label: 'Weekend Table Fill Rate' },
      { value: '5.1x', label: 'Reel Share Velocity' }
    ],
    caseStudy: {
      challenge:
        'Standing out in a hyper-competitive café & QSR market while building a bold, youth-loved personality that also attracts franchise partners.',
      strategy:
        'Engineered a high-energy social feed blending punchy offer posters, topical cricket & pop-culture memes, sizzling food Reels, and creator tasting evenings.',
      outcome:
        'Skyrocketed local brand recall across college and young-professional demographics, driving consistent weekday orders and inbound franchise inquiries.'
    },
    posts: [
      {
        id: 'v1',
        title: 'Match Day Offer',
        overlayText: 'EVERYWON',
        likes: '4,210',
        date: '20 OCTOBER',
        caption:
          'No matter who wins the toss tonight, everyone wins with chilled Cold Coffee & Crispy Sliders at Velvet Brew! ☕🔥',
        image:
          'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=85',
        fallback: 'https://placehold.co/500x500/B91C1C/FFFFFF?text=Match+Day+Drop'
      },
      {
        id: 'v2',
        title: 'Combo Meme Drop',
        overlayText: '3 For The Gang',
        likes: '5,840',
        date: '16 OCTOBER',
        caption:
          'Tag that one friend who always says "I’m not hungry" and then finishes half your burger platter. 😭🍔',
        image:
          'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=85',
        fallback: 'https://placehold.co/500x500/B91C1C/FFFFFF?text=Combo+Meme'
      },
      {
        id: 'v3',
        title: 'Signature Burger',
        overlayText: 'SMOKY BBQ',
        likes: '3,490',
        date: '13 OCTOBER',
        caption:
          'Flame-grilled perfection stacked high — available across all outlets from 11 AM till midnight.',
        image:
          'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=600&q=85',
        fallback: 'https://placehold.co/500x500/B91C1C/FFFFFF?text=Smoky+BBQ'
      },
      {
        id: 'v4',
        title: 'Cold Brew Rush',
        overlayText: 'CHILL IN 10s',
        likes: '6,120',
        date: '09 OCTOBER',
        caption:
          'We all love a quick coffee break, isn’t it? Wait till you taste our new hazelnut cold brew swirl. 🧊✨',
        image:
          'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=85',
        fallback: 'https://placehold.co/500x500/B91C1C/FFFFFF?text=Cold+Brew+Rush'
      },
      {
        id: 'v5',
        title: 'Burger Day CGI',
        overlayText: 'BIGGER BITE',
        likes: '7,430',
        date: '05 OCTOBER',
        caption:
          'Celebrating International Burger Day the Velvet Brew way — giant cravings deserve giant flavor.',
        image:
          'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?auto=format&fit=crop&w=600&q=85',
        fallback: 'https://placehold.co/500x500/B91C1C/FFFFFF?text=Burger+Day+CGI'
      },
      {
        id: 'v6',
        title: 'Before / After Coffee',
        overlayText: 'COFFEE KAAFI HAI',
        likes: '8,290',
        date: '01 OCTOBER',
        caption:
          'Monday 9 AM mood before Velvet Cold Coffee vs. 9:05 AM after the very first sip. Relatable?',
        image:
          'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=600&q=85',
        fallback: 'https://placehold.co/500x500/B91C1C/FFFFFF?text=Coffee+Kaafi+Hai'
      },
      {
        id: 'v7',
        title: 'Iced Espresso',
        overlayText: 'SERVED FRESH',
        likes: '3,920',
        date: '26 SEPTEMBER',
        caption:
          'Thick, creamy, and brewed fresh to order in seconds. Drop by your nearest outlet today!',
        image:
          'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=85',
        fallback: 'https://placehold.co/500x500/B91C1C/FFFFFF?text=Iced+Espresso'
      },
      {
        id: 'v8',
        title: 'Weekend Hangout',
        overlayText: 'CHHUTTI VIBES',
        likes: '4,680',
        date: '21 SEPTEMBER',
        caption:
          'Your weekend plan is officially sorted. Good coffee, crisp fries, and zero boring vibes.',
        image:
          'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=85',
        fallback: 'https://placehold.co/500x500/B91C1C/FFFFFF?text=Chhutti+Vibes'
      },
      {
        id: 'v9',
        title: 'Cold Coffee Drop',
        overlayText: 'SERVED IN SECONDS',
        likes: '5,190',
        date: '15 SEPTEMBER',
        caption:
          'Cold coffee served in seconds, memories brewed for hours. Tag your coffee squad below!',
        image:
          'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=600&q=85',
        fallback: 'https://placehold.co/500x500/B91C1C/FFFFFF?text=Served+In+Seconds'
      }
    ]
  },
  {
    id: 'client-aurelia',
    name: 'AURELIA BOTANICALS',
    handle: 'aureliabotanicals.in',
    location: 'Pan-India D2C',
    industry: 'FMCG, Skincare & Wellness',
    layoutSide: 'visual-left', // Criss-Cross 3: Visual Left, Content Right
    summary:
      'We scaled Aurelia Botanicals into an unmistakable D2C skincare community by synchronizing clean editorial product visuals, dermatologist-backed Reels, micro-creator UGC seeding, and full-funnel Instagram conversion ads.',
    tags: ['CONTENT CREATION', 'SOCIAL MEDIA', 'CREATOR SEEDING', 'PAID SOCIAL ADS'],
    metrics: [
      { value: '+240%', label: 'Instagram Storefront CVR' },
      { value: '1.8M+', label: 'Organic Reel Views' },
      { value: '4.4x', label: 'Paid Social ROAS' }
    ],
    caseStudy: {
      challenge:
        'Breaking through an ultra-saturated skincare market where audiences are skeptical of generic product claims and stock-photo grids.',
      strategy:
        'Combined tactile amber-glass product photography with honest ingredient breakdowns, daily skincare routine Reels, rapid DM skin consultations, and whitelisted creator ads.',
      outcome:
        'Built a loyal repeat-buyer community with a 4.4x blended return on paid social spend and 3x higher organic branded search volume.'
    },
    posts: [
      {
        id: 'a1',
        title: 'Glow Elixir Hero',
        overlayText: 'PURE BOTANICAL',
        likes: '3,240',
        date: '22 OCTOBER',
        caption:
          'Cold-pressed botanical actives engineered for Indian humidity. Zero stickiness, pure morning radiance. 🌿✨',
        image:
          'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=600&q=85',
        fallback: 'https://placehold.co/500x500/141414/EC5200?text=Pure+Botanical'
      },
      {
        id: 'a2',
        title: 'Ingredient Science',
        overlayText: 'CLINICAL CLARITY',
        likes: '2,810',
        date: '19 OCTOBER',
        caption:
          'Swipe to read every single ingredient inside our Night Repair Drop — 100% transparent formulations.',
        image:
          'https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=600&q=85',
        fallback: 'https://placehold.co/500x500/141414/EC5200?text=Clinical+Clarity'
      },
      {
        id: 'a3',
        title: 'Texture Macro',
        overlayText: 'SILK ABSORPTION',
        likes: '4,120',
        date: '15 OCTOBER',
        caption:
          'That weightless 3-second absorption texture your skin has been asking for all season.',
        image:
          'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?auto=format&fit=crop&w=600&q=85',
        fallback: 'https://placehold.co/500x500/141414/EC5200?text=Silk+Absorption'
      },
      {
        id: 'a4',
        title: 'Morning Ritual',
        overlayText: '3-STEP ROUTINE',
        likes: '3,690',
        date: '11 OCTOBER',
        caption:
          'Cleanse. Hydrate. Protect. Save this minimalist 3-step AM ritual for effortless daily skin health.',
        image:
          'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=600&q=85',
        fallback: 'https://placehold.co/500x500/141414/EC5200?text=3+Step+Routine'
      },
      {
        id: 'a5',
        title: 'Festive Gift Box',
        overlayText: 'LIMITED EDITION',
        likes: '4,890',
        date: '07 OCTOBER',
        caption:
          'Unbox calm — our limited-edition rigid gift box is now live on the website. Link in bio.',
        image:
          'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=85',
        fallback: 'https://placehold.co/500x500/141414/EC5200?text=Limited+Edition'
      },
      {
        id: 'a6',
        title: 'Customer Reviews',
        overlayText: 'REAL RESULTS',
        likes: '2,950',
        date: '03 OCTOBER',
        caption:
          'Over 12,000+ verified reviews across India. DM us your skin type for a custom routine.',
        image:
          'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=600&q=85',
        fallback: 'https://placehold.co/500x500/141414/EC5200?text=Real+Results'
      },
      {
        id: 'a7',
        title: 'Night Recovery',
        overlayText: 'PM REPAIR',
        likes: '3,410',
        date: '29 SEPTEMBER',
        caption:
          'Let botanical peptides work overnight so you wake up glowing without heavy layers.',
        image:
          'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&q=85',
        fallback: 'https://placehold.co/500x500/141414/EC5200?text=PM+Repair'
      },
      {
        id: 'a8',
        title: 'Clean Aromatics',
        overlayText: 'BOTANICAL LAB',
        likes: '2,630',
        date: '24 SEPTEMBER',
        caption:
          'Zero parabens, zero synthetic dyes — strictly small-batch purity bottled in amber glass.',
        image:
          'https://images.unsplash.com/photo-1602928321679-560bb453f190?auto=format&fit=crop&w=600&q=85',
        fallback: 'https://placehold.co/500x500/141414/EC5200?text=Botanical+Lab'
      },
      {
        id: 'a9',
        title: 'Creator Unboxings',
        overlayText: 'COMMUNITY LOVE',
        likes: '5,040',
        date: '19 SEPTEMBER',
        caption:
          'Watching our community unbox their Aurelia kits never gets old. Tag us to get featured!',
        image:
          'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=600&q=85',
        fallback: 'https://placehold.co/500x500/141414/EC5200?text=Community+Love'
      }
    ]
  }
];

// Platform Mastery Tabs (Essential Social Media Management Detail)
const PLATFORM_PLAYBOOKS = [
  {
    id: 'instagram',
    name: 'Instagram',
    role: 'Discovery, Reels & Community',
    headline: 'High-Velocity Reels, Editorial Grids & DM-to-Sale Funnels.',
    summary:
      'We engineer cohesive profile aesthetics paired with algorithm-friendly Reels, save-worthy carousels, interactive daily Stories, and rapid DM response workflows that turn profile visits into inquiries.',
    formats: ['9:16 High-Retention Reels', 'Editorial Carousels', 'Interactive Story Polls', 'Meme & Trend Drops'],
    kpis: ['Non-Follower Reach', 'Shares & Saves', 'Profile Visit-to-DM Rate']
  },
  {
    id: 'facebook',
    name: 'Facebook & Meta Ads',
    role: 'Scale, Retargeting & Leads',
    headline: 'Full-Funnel Meta Campaigns Engineered for Real Conversions.',
    summary:
      'Beyond organic community posts, we deploy structured Meta Ads across Facebook and Instagram—combining server-side CAPI tracking, precision audience segmentation, and rapid creative testing.',
    formats: ['Lead Generation Forms', 'Click-to-WhatsApp Ads', 'Dynamic Catalog Ads', 'Creator Whitelisted Ads'],
    kpis: ['Cost Per Qualified Lead', 'Blended ROAS', 'Click-Through Velocity']
  },
  {
    id: 'youtube',
    name: 'YouTube & Shorts',
    role: 'Searchable Video Authority',
    headline: 'Evergreen Brand Films, Product Explainers & Viral Shorts.',
    summary:
      'Capture both high-intent search viewers and rapid Shorts discovery with crisp video editing, clickable thumbnail systems, SEO-optimized titles, and targeted YouTube In-Stream advertising.',
    formats: ['YouTube Shorts Pipeline', 'Brand & Founder Films', 'Product Demo Videos', 'YouTube Conversion Ads'],
    kpis: ['Average Watch Duration', 'Thumbnail CTR', 'Video-Driven Conversions']
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    role: 'B2B Authority & Executive Brand',
    headline: 'Founder Thought Leadership & Enterprise Pipeline Building.',
    summary:
      'Position your company and leadership team as category voices through insightful document carousels, milestone storytelling, case study breakdowns, and targeted B2B outreach.',
    formats: ['Executive Ghostwriting', 'Case Study Carousels', 'Company Culture & Wins', 'B2B Lead Campaigns'],
    kpis: ['Decision-Maker Impressions', 'Inbound B2B Inquiries', 'Follower Seniority']
  }
];

const MONTHLY_WORKFLOW = [
  {
    step: '01',
    title: 'Audit & Strategy',
    desc: 'Deep audience, competitor, and profile audit to lock content pillars, tone of voice, and monthly KPI targets.'
  },
  {
    step: '02',
    title: 'Monthly Calendar',
    desc: 'Structured 30-day content roadmap balancing Reels, static carousels, topical memes, and promotional hooks.'
  },
  {
    step: '03',
    title: 'Studio & Design',
    desc: 'In-house graphic design, high-retention video editing, persuasive copywriting, and agile trend-led shoots.'
  },
  {
    step: '04',
    title: 'Publish & Engage',
    desc: 'Optimal-time publishing, profile hygiene, active comment banter, and prompt customer DM management.'
  },
  {
    step: '05',
    title: 'Paid Scale & KPIs',
    desc: 'Boosting organic winners via Meta/YouTube Ads alongside transparent monthly analytics and next-month sprints.'
  }
];

const FAQ_ITEMS = [
  {
    q: 'Do you handle everything from strategy and shooting to posting and replying to DMs?',
    a: 'Yes. Msquaremedia operates as a complete social media partner—covering audience research, monthly content calendars, graphic design, Reels editing, trend-led meme marketing, profile publishing, and active comment & DM management.'
  },
  {
    q: 'Do we get to review and approve the monthly content calendar before anything goes live?',
    a: '100%. Every month begins with an approval-ready calendar showing visual direction, Reel scripts, captions, and publishing dates. For fast-moving topical memes and trends, we run a rapid same-day approval channel so your brand never misses a viral moment.'
  },
  {
    q: 'How do you connect organic social media with paid advertising and influencers?',
    a: 'We never run organic, paid, and influencers in silos. Top-performing organic Reels and vetted creator collaborations are amplified directly through Meta and Instagram Ads—lowering acquisition costs and driving real leads and sales.'
  },
  {
    q: 'How do you measure and report social media performance every month?',
    a: 'No fluff or vanity screenshots. At the end of every cycle, you receive a crisp KPI report tracking reach velocity, engagement rate, saves & shares, follower quality, ad conversions, and exact strategic optimizations for the upcoming month.'
  }
];

// ============================================================================
// REUSABLE COMPONENT: INTERACTIVE 3x3 GRID + SMARTPHONE INSTAGRAM MOCKUP
// Faithfully captures the visual impact of Reference Images 1 & 2 in M² Branding
// ============================================================================

const SocialClientMockupStage = ({ client, selectedPostIdx, onSelectPost }) => {
  const activePost = client.posts[selectedPostIdx] || client.posts[0];
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);

  return (
    <div className="relative rounded-3xl bg-gradient-to-br from-[#EC5200] via-[#F25C05] to-[#D94800] p-4 sm:p-6 shadow-2xl overflow-hidden">
      {/* Subtle Architectural Light Glow */}
      <div className="pointer-events-none absolute -top-16 -right-16 w-56 h-56 rounded-full bg-white/15 blur-3xl" />

      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
        {/* LEFT: 3x3 INSTAGRAM FEED GRID (7 COLS) — CLICK ANY TILE TO PREVIEW IN PHONE */}
        <div className="sm:col-span-7">
          <div className="grid grid-cols-3 gap-2">
            {client.posts.map((post, idx) => {
              const isSelected = idx === selectedPostIdx;
              return (
                <button
                  key={post.id}
                  type="button"
                  onClick={() => {
                    onSelectPost(idx);
                    setLiked(false);
                  }}
                  className={`group relative aspect-square rounded-lg overflow-hidden bg-[#0A0A0A] border-2 transition-all focus:outline-none ${
                    isSelected
                      ? 'border-white ring-2 ring-[#0A0A0A]/40 scale-[1.02] z-10 shadow-xl'
                      : 'border-white/25 hover:border-white opacity-95 hover:opacity-100'
                  }`}
                  title={`Preview post: ${post.title}`}
                >
                  <img
                    src={post.image}
                    onError={(e) => {
                      e.currentTarget.src = post.fallback;
                    }}
                    alt={`${client.name} — ${post.title}`}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                  <span className="absolute bottom-1.5 left-1.5 right-1.5 text-[9px] sm:text-[10px] font-display font-bold text-white leading-tight text-center drop-shadow truncate">
                    {post.overlayText}
                  </span>
                  {isSelected && (
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#EC5200] ring-2 ring-white" />
                  )}
                </button>
              );
            })}
          </div>
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/90 mt-2.5 text-center sm:text-left">
            Tap any post in the 3&times;3 feed to preview live on mobile &rarr;
          </p>
        </div>

        {/* RIGHT: REALISTIC IPHONE INSTAGRAM POST MOCKUP (5 COLS) */}
        <div className="sm:col-span-5 flex justify-center">
          <div className="w-full max-w-[235px] sm:max-w-[250px] rounded-[30px] bg-[#0A0A0A] p-2 shadow-2xl border-[3px] border-neutral-800">
            {/* Inner Pure White Mobile Screen */}
            <div className="rounded-[23px] bg-white text-[#0A0A0A] overflow-hidden flex flex-col">
              {/* iOS Status Bar + Notch */}
              <div className="px-3.5 pt-2 pb-1.5 flex items-center justify-between text-[9px] font-bold text-[#0A0A0A]">
                <span>9:41</span>
                <div className="w-16 h-3 rounded-full bg-[#0A0A0A]" />
                <span className="tracking-tighter">5G</span>
              </div>

              {/* Instagram Top Header */}
              <div className="px-3 py-1.5 border-b border-neutral-100 flex items-center justify-between">
                <span className="text-[11px] font-bold text-neutral-400">&lsaquo;</span>
                <div className="text-center leading-tight">
                  <p className="text-[8px] font-bold uppercase tracking-wider text-neutral-400 truncate max-w-[100px]">
                    {client.handle}
                  </p>
                  <p className="text-[10px] font-bold text-[#0A0A0A]">Posts</p>
                </div>
                <span className="px-1.5 py-0.5 rounded bg-orange-50 text-[#EC5200] text-[8px] font-bold">
                  Follow
                </span>
              </div>

              {/* Post Author Row */}
              <div className="px-2.5 py-2 flex items-center justify-between">
                <div className="flex items-center gap-1.5 min-w-0">
                  <div className="w-6 h-6 rounded-full bg-[#0A0A0A] text-white font-display text-[8px] font-bold flex items-center justify-center ring-1 ring-[#EC5200] shrink-0">
                    {client.name.slice(0, 2)}
                  </div>
                  <div className="min-w-0 leading-tight">
                    <p className="text-[9px] font-bold text-[#0A0A0A] truncate">
                      {client.handle}
                    </p>
                    <p className="text-[7px] text-neutral-400 truncate">{client.location}</p>
                  </div>
                </div>
                <MoreHorizontal className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
              </div>

              {/* Live Selected Post Image */}
              <div className="relative aspect-square bg-[#0A0A0A] overflow-hidden">
                <img
                  src={activePost.image}
                  onError={(e) => {
                    e.currentTarget.src = activePost.fallback;
                  }}
                  alt={activePost.title}
                  className="w-full h-full object-cover transition-all duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <p className="absolute bottom-2.5 left-2 right-2 text-center font-editorial italic text-sm font-bold text-white drop-shadow">
                  {activePost.overlayText}
                </p>
              </div>

              {/* Post Action Icons */}
              <div className="px-2.5 pt-2 pb-1 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setLiked((prev) => !prev)}
                    aria-label="Like Mockup Post"
                  >
                    <Heart
                      className={`w-3.5 h-3.5 transition-colors ${
                        liked ? 'fill-[#EC5200] text-[#EC5200]' : 'text-[#0A0A0A]'
                      }`}
                    />
                  </button>
                  <MessageCircle className="w-3.5 h-3.5 text-[#0A0A0A]" />
                  <Send className="w-3.5 h-3.5 text-[#0A0A0A]" />
                </div>
                <button
                  type="button"
                  onClick={() => setSaved((prev) => !prev)}
                  aria-label="Save Mockup Post"
                >
                  <Bookmark
                    className={`w-3.5 h-3.5 transition-colors ${
                      saved ? 'fill-[#0A0A0A] text-[#0A0A0A]' : 'text-[#0A0A0A]'
                    }`}
                  />
                </button>
              </div>

              {/* Likes & Caption */}
              <div className="px-2.5 pb-2 space-y-0.5">
                <p className="text-[9px] font-bold text-[#0A0A0A]">
                  {liked ? 'Liked by you & ' : ''}
                  {activePost.likes} likes
                </p>
                <p className="text-[8.5px] text-neutral-700 leading-snug line-clamp-2">
                  <strong className="text-[#0A0A0A]">{client.handle}</strong> {activePost.caption}
                </p>
                <p className="text-[7px] uppercase tracking-wider text-neutral-400 pt-0.5">
                  {activePost.date}
                </p>
              </div>

              {/* Bottom Instagram Tab Bar */}
              <div className="px-4 py-2 border-t border-neutral-100 flex items-center justify-between text-neutral-600">
                <Home className="w-3.5 h-3.5 text-[#0A0A0A]" />
                <Search className="w-3.5 h-3.5" />
                <PlusSquare className="w-3.5 h-3.5" />
                <Film className="w-3.5 h-3.5" />
                <User className="w-3.5 h-3.5" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// MAIN APPLICATION — MSQUAREMEDIA SOCIAL MEDIA MANAGEMENT PAGE
// ============================================================================

export default function SocialMediaManagementPage() {
  // Active selected post index inside each of the 3 Criss-Cross Client Mockups
  const [clientPostMap, setClientPostMap] = useState({
    'client-zaveri': 1,
    'client-velvet': 3,
    'client-aurelia': 0
  });

  // Case Study "Read More ↗" Lightbox Modal State
  const [activeCaseModal, setActiveCaseModal] = useState(null);

  // Platform Playbook Tab State
  const [activePlatformId, setActivePlatformId] = useState('instagram');

  // Social Media Consultation / Requirement Form State
  const [selectedServices, setSelectedServices] = useState([
    'Social Media Strategy & Planning',
    'Social Media Content Creation'
  ]);
  const [selectedPlatforms, setSelectedPlatforms] = useState(['Instagram', 'Facebook / Meta Ads']);
  const [reqForm, setReqForm] = useState({
    fullName: '',
    brandName: '',
    handle: '',
    email: '',
    phone: '',
    industry: 'FMCG / D2C',
    notes: ''
  });
  const [reqSubmitted, setReqSubmitted] = useState(false);

  // FAQ State
  const [openFaqIdx, setOpenFaqIdx] = useState(0);

  // Smooth scroll helper
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Toggle service selection in form
  const toggleServiceChoice = (title) => {
    setSelectedServices((prev) =>
      prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title]
    );
  };

  // Toggle platform selection in form
  const togglePlatformChoice = (plat) => {
    setSelectedPlatforms((prev) =>
      prev.includes(plat) ? prev.filter((item) => item !== plat) : [...prev, plat]
    );
  };

  // Prefill & jump to consultation form
  const jumpToFormWithTopic = (serviceTitle, noteText = '') => {
    if (serviceTitle && !selectedServices.includes(serviceTitle)) {
      setSelectedServices((prev) => [...prev, serviceTitle]);
    }
    if (noteText) {
      setReqForm((prev) => ({ ...prev, notes: noteText }));
    }
    setReqSubmitted(false);
    setActiveCaseModal(null);
    scrollToSection('social-brief-form');
  };

  // Submit form handler
  const handleBriefSubmit = (e) => {
    e.preventDefault();
    setReqSubmitted(true);
  };

  // Active platform object
  const activePlatform =
    PLATFORM_PLAYBOOKS.find((p) => p.id === activePlatformId) || PLATFORM_PLAYBOOKS[0];

  // Icon helper
  const renderIcon = (key, cls = 'w-5 h-5') => {
    switch (key) {
      case 'eye':
        return <Eye className={cls} />;
      case 'trending':
        return <TrendingUp className={cls} />;
      case 'calendar':
        return <Calendar className={cls} />;
      case 'target':
        return <Target className={cls} />;
      case 'sparkles':
        return <Sparkles className={cls} />;
      case 'megaphone':
        return <Megaphone className={cls} />;
      case 'users':
        return <Users className={cls} />;
      case 'chat':
        return <MessageCircle className={cls} />;
      default:
        return <Share2 className={cls} />;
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
                <Share2 className="w-3.5 h-3.5" />
                <span>Msquaremedia Growth Engine &bull; Social Media Management</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.06]">
                We Don&rsquo;t Just Fill Calendars. We Build <span className="text-[#EC5200]">Category Communities.</span>
              </h1>

              <p className="text-base sm:text-lg text-neutral-300 max-w-2xl leading-relaxed">
                From research-backed{' '}
                <strong className="text-white">Social Media Strategy</strong> and thumb-stopping{' '}
                <strong className="text-white">Reels &amp; Memes</strong> to full-funnel{' '}
                <strong className="text-white">Paid Social Ads</strong> and daily{' '}
                <strong className="text-white">Community Management</strong>—Msquaremedia turns passive scrollers into loyal, paying customers.
              </p>

              <div className="flex flex-wrap gap-3.5 pt-2">
                <button
                  onClick={() => scrollToSection('client-crisscross-showcase')}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#EC5200] hover:bg-[#FF620F] text-white text-xs sm:text-sm font-bold tracking-wide transition-all shadow-lg shadow-[#EC5200]/30"
                >
                  <span>Inspect Brand Feeds We Built</span>
                  <ArrowDownRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => scrollToSection('social-brief-form')}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white hover:bg-neutral-100 text-[#0A0A0A] text-xs sm:text-sm font-bold tracking-wide transition-all"
                >
                  <span>Request Social Media Audit</span>
                  <ArrowRight className="w-4 h-4 text-[#EC5200]" />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-5 border-t border-white/10 text-xs font-semibold text-neutral-300">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#EC5200]" />
                  Strategy + Daily Publishing
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Zap className="w-4 h-4 text-[#EC5200]" />
                  Reels, Graphics &amp; Memes
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#EC5200]" />
                  Meta Ads + Active DM Management
                </span>
              </div>
            </div>

            {/* Right Crisp Pure White Ecosystem Overview Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-white text-[#0A0A0A] border border-neutral-200 p-6 sm:p-8 shadow-2xl space-y-5">
                <div className="flex items-center justify-between pb-4 border-b border-neutral-200">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[#EC5200] font-bold">
                      M² Social Media Suite
                    </p>
                    <h2 className="font-display text-xl font-bold text-[#0A0A0A] mt-0.5">
                      6 Synchronized Services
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
                    onClick={() => scrollToSection('six-social-services')}
                    className="w-full flex items-center justify-between p-3.5 rounded-2xl bg-neutral-50 hover:bg-orange-50 border border-neutral-200 hover:border-[#EC5200]/60 transition-all text-left"
                  >
                    <div>
                      <span className="text-[10px] uppercase tracking-widest text-[#EC5200] font-bold block">
                        01 // Full-Stack Capabilities
                      </span>
                      <span className="text-xs sm:text-sm font-bold text-[#0A0A0A]">
                        Strategy, Management, Reels, Paid Ads &amp; Community
                      </span>
                    </div>
                    <ArrowDownRight className="w-4 h-4 text-[#EC5200] shrink-0" />
                  </button>

                  <button
                    onClick={() => scrollToSection('client-crisscross-showcase')}
                    className="w-full flex items-center justify-between p-3.5 rounded-2xl bg-neutral-50 hover:bg-orange-50 border border-neutral-200 hover:border-[#EC5200]/60 transition-all text-left"
                  >
                    <div>
                      <span className="text-[10px] uppercase tracking-widest text-[#EC5200] font-bold block">
                        02 // Interactive Client Mockups
                      </span>
                      <span className="text-xs sm:text-sm font-bold text-[#0A0A0A]">
                        Explore 3 Brands &amp; Live Instagram Feed Grids
                      </span>
                    </div>
                    <ArrowDownRight className="w-4 h-4 text-[#EC5200] shrink-0" />
                  </button>

                  <button
                    onClick={() => scrollToSection('social-brief-form')}
                    className="w-full flex items-center justify-between p-3.5 rounded-2xl bg-orange-50 hover:bg-orange-100/80 border border-[#EC5200]/40 transition-all text-left"
                  >
                    <div>
                      <span className="text-[10px] uppercase tracking-widest text-[#EC5200] font-bold block">
                        03 // Custom Growth Blueprint
                      </span>
                      <span className="text-xs sm:text-sm font-bold text-[#0A0A0A]">
                        Configure Your Platforms &amp; Send Requirement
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
          <span>Social Media Strategy &amp; Planning</span>
          <span>&bull;</span>
          <span>Social Media Management</span>
          <span>&bull;</span>
          <span>Reels &amp; Content Creation</span>
          <span>&bull;</span>
          <span>Paid Social Advertising</span>
          <span>&bull;</span>
          <span>Influencer &amp; Creator Marketing</span>
          <span>&bull;</span>
          <span>Community Management</span>
          <span>&bull;</span>
          <span>Social Media Strategy &amp; Planning</span>
          <span>&bull;</span>
          <span>Social Media Management</span>
          <span>&bull;</span>
          <span>Reels &amp; Content Creation</span>
          <span>&bull;</span>
          <span>Paid Social Advertising</span>
          <span>&bull;</span>
          <span>Influencer &amp; Creator Marketing</span>
          <span>&bull;</span>
          <span>Community Management</span>
          <span>&bull;</span>
        </div>
      </div>

      {/* =====================================================================
          SECTION 2: SOCIAL IMPACT BENCHMARKS (PURE WHITE)
      ===================================================================== */}
      <section className="py-16 sm:py-20 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SOCIAL_IMPACT_METRICS.map((item) => (
              <div
                key={item.label}
                className="rounded-3xl bg-white border border-neutral-200 border-t-4 border-t-[#EC5200] p-7 shadow-md hover:shadow-lg transition-all space-y-4"
              >
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-2xl bg-orange-50 border border-[#EC5200]/25 flex items-center justify-center text-[#EC5200]">
                    {renderIcon(item.iconKey, 'w-5 h-5')}
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400">
                    M² Social Metric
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
          SECTION 3: THE 6 SOCIAL MEDIA MANAGEMENT SERVICES (FROM 3RD REFERENCE IMAGE)
          Preserves Exact 3x2 Grid, Descriptions & 2-Column Bullets in M² Upper Theme
      ===================================================================== */}
      <section
        id="six-social-services"
        className="py-20 sm:py-28 bg-neutral-50 border-b border-neutral-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#EC5200]">
                What We Execute Every Month
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0A0A0A] mt-2 leading-tight">
                Our 6 Core Social Media Management Services
              </h2>
            </div>
            <p className="text-sm sm:text-base text-neutral-600 max-w-md leading-relaxed">
              Every pillar works in sync—combining research-backed strategy, daily publishing, viral content creation, paid ads, creators, and active community care.
            </p>
          </div>

          {/* 3x2 Exact Service Cards Grid (Crisp Pure White Rectangles + Brand Orange Accents) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SOCIAL_SIX_SERVICES.map((svc, idx) => {
              // Subtle alternating highlight on the flagship #2 Management card in Brand Orange border
              const isHighlighted = idx === 1;
              return (
                <div
                  key={svc.id}
                  className={`group rounded-3xl p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 ${
                    isHighlighted
                      ? 'bg-[#EC5200] text-white shadow-xl shadow-[#EC5200]/25 border border-[#EC5200]'
                      : 'bg-white text-[#0A0A0A] border border-neutral-200 border-t-4 border-t-[#EC5200] shadow-sm hover:shadow-xl hover:border-[#EC5200]'
                  }`}
                >
                  <div>
                    {/* Top Row: Number + Icon */}
                    <div className="flex items-center justify-between mb-5">
                      <div
                        className={`w-11 h-11 rounded-2xl flex items-center justify-center ${
                          isHighlighted
                            ? 'bg-white text-[#EC5200]'
                            : 'bg-orange-50 text-[#EC5200] group-hover:bg-[#EC5200] group-hover:text-white transition-colors'
                        }`}
                      >
                        {renderIcon(svc.iconKey, 'w-5 h-5')}
                      </div>
                      <span
                        className={`text-[10px] font-bold uppercase tracking-[0.18em] px-3 py-1 rounded-full ${
                          isHighlighted
                            ? 'bg-white/15 text-white'
                            : 'bg-neutral-100 text-neutral-500'
                        }`}
                      >
                        {svc.num} // {svc.tag}
                      </span>
                    </div>

                    {/* Service Title */}
                    <h3
                      className={`font-display text-xl sm:text-2xl font-bold leading-snug ${
                        isHighlighted ? 'text-white' : 'text-[#0A0A0A]'
                      }`}
                    >
                      {svc.title}
                    </h3>

                    {/* Service Description */}
                    <p
                      className={`text-xs sm:text-sm mt-3 leading-relaxed ${
                        isHighlighted ? 'text-white/95' : 'text-neutral-600'
                      }`}
                    >
                      {svc.description}
                    </p>
                  </div>

                  {/* Exact 2-Column Bullet List from 3rd Reference Image */}
                  <div
                    className={`mt-6 pt-5 border-t ${
                      isHighlighted ? 'border-white/25' : 'border-neutral-200'
                    }`}
                  >
                    <div className="grid grid-cols-2 gap-x-3 gap-y-2.5">
                      <ul className="space-y-2">
                        {svc.leftBullets.map((item) => (
                          <li
                            key={item}
                            className={`flex items-start gap-2 text-xs font-semibold ${
                              isHighlighted ? 'text-white' : 'text-neutral-800'
                            }`}
                          >
                            <span
                              className={`w-2 h-2 rounded-full border-2 shrink-0 mt-1 ${
                                isHighlighted ? 'border-white' : 'border-[#EC5200]'
                              }`}
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                      <ul className="space-y-2">
                        {svc.rightBullets.map((item) => (
                          <li
                            key={item}
                            className={`flex items-start gap-2 text-xs font-semibold ${
                              isHighlighted ? 'text-white' : 'text-neutral-800'
                            }`}
                          >
                            <span
                              className={`w-2 h-2 rounded-full border-2 shrink-0 mt-1 ${
                                isHighlighted ? 'border-white' : 'border-[#EC5200]'
                              }`}
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => jumpToFormWithTopic(svc.title)}
                      className={`mt-5 inline-flex items-center gap-1.5 text-xs font-bold transition-colors ${
                        isHighlighted
                          ? 'text-white hover:underline'
                          : 'text-[#EC5200] hover:text-[#0A0A0A]'
                      }`}
                    >
                      <span>Include in My Social Plan</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 4: 3-CLIENT CRISS-CROSS SOCIAL SHOWCASE (INSPIRED BY IMAGES 1 & 2)
          Alternating Visual-Left / Visual-Right / Visual-Left on Obsidian Dark Canvas
          with Interactive 3x3 Feed Grid + Realistic Smartphone Post Mockups
      ===================================================================== */}
      <section
        id="client-crisscross-showcase"
        className="py-20 sm:py-28 bg-[#0A0A0A] text-white border-b border-neutral-800 relative overflow-hidden"
      >
        <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[620px] h-[360px] rounded-full bg-[#EC5200]/20 blur-[140px]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Section Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.22em] text-[#EC5200]">
                <Award className="w-4 h-4" />
                <span>Brands We&rsquo;ve Scaled on Social</span>
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-bold mt-2 leading-tight">
                Real Feeds. Real Identity. <span className="text-[#EC5200]">Real Growth.</span>
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#A3A3A3] max-w-md leading-relaxed">
              Explore three client social ecosystems crafted by Msquaremedia. Click any post tile inside the 3&times;3 grids to inspect how each creative shines on mobile.
            </p>
          </div>

          {/* 3-Client Criss-Cross Stack */}
          <div className="space-y-20 sm:space-y-24">
            {CLIENT_SHOWCASE_DATA.map((client, index) => {
              const isVisualLeft = client.layoutSide === 'visual-left';
              const activePostIdx = clientPostMap[client.id] ?? 0;

              return (
                <div
                  key={client.id}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
                >
                  {/* VISUAL MOCKUP COLUMN (7 COLS) — 3x3 GRID + IPHONE MOCKUP */}
                  <div
                    className={`lg:col-span-7 ${
                      isVisualLeft ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <SocialClientMockupStage
                      client={client}
                      selectedPostIdx={activePostIdx}
                      onSelectPost={(postIdx) =>
                        setClientPostMap((prev) => ({
                          ...prev,
                          [client.id]: postIdx
                        }))
                      }
                    />
                  </div>

                  {/* BRAND STORY & PILL TAGS COLUMN (5 COLS) — EXACT IMAGE 1 & 2 LAYOUT */}
                  <div
                    className={`lg:col-span-5 space-y-6 ${
                      isVisualLeft ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#EC5200]">
                      <span>CLIENT 0{index + 1}</span>
                      <span className="text-white/30">//</span>
                      <span className="text-neutral-400">{client.industry}</span>
                    </div>

                    <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white uppercase leading-none">
                      {client.name}
                    </h3>

                    <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
                      {client.summary}
                    </p>

                    {/* Brand Orange Pill Tags (Adapting Reference Images 1 & 2 to M² Orange) */}
                    <div className="flex flex-wrap gap-2">
                      {client.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3.5 py-1.5 rounded-full bg-[#EC5200] text-white text-[10px] sm:text-[11px] font-bold uppercase tracking-wider shadow-md shadow-[#EC5200]/20"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Crisp Pure White Compact Result Metrics Strip */}
                    <div className="grid grid-cols-3 gap-2.5 pt-2">
                      {client.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="rounded-2xl bg-white text-[#0A0A0A] p-3.5 text-center shadow-lg"
                        >
                          <p className="font-display text-lg sm:text-xl font-bold text-[#EC5200]">
                            {m.value}
                          </p>
                          <p className="text-[10px] font-bold text-neutral-600 leading-tight mt-0.5">
                            {m.label}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* "Read More ↗" Action Link Matching Reference Images 1 & 2 */}
                    <div className="pt-2 flex flex-wrap items-center gap-5">
                      <button
                        type="button"
                        onClick={() => setActiveCaseModal(client)}
                        className="group inline-flex items-center gap-1.5 font-display text-base sm:text-lg font-bold text-white hover:text-[#EC5200] transition-colors"
                      >
                        <span>Read More</span>
                        <ArrowUpRight className="w-5 h-5 text-[#EC5200] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          jumpToFormWithTopic(
                            'Social Media Management',
                            `Interested in a social media transformation similar to ${client.name} (${client.industry}).`
                          )
                        }
                        className="text-xs font-bold uppercase tracking-wider text-neutral-400 hover:text-white transition-colors"
                      >
                        Build Similar Feed &rarr;
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 5: PLATFORM MASTERY PLAYBOOK (PURE WHITE INTERACTIVE TABS)
      ===================================================================== */}
      <section className="py-20 sm:py-24 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#EC5200]">
                Platform-Native Execution
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0A0A0A] mt-2 leading-tight">
                Tailored Formats &amp; KPIs for Every Social Channel
              </h2>
            </div>

            {/* Platform Switcher Pills */}
            <div className="flex flex-wrap gap-2">
              {PLATFORM_PLAYBOOKS.map((plat) => (
                <button
                  key={plat.id}
                  onClick={() => setActivePlatformId(plat.id)}
                  className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all ${
                    activePlatformId === plat.id
                      ? 'bg-[#EC5200] text-white shadow-md shadow-[#EC5200]/25'
                      : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                  }`}
                >
                  {plat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Active Platform Detail Card */}
          <div className="rounded-3xl bg-neutral-50 border border-neutral-200 p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-block px-3 py-1 rounded-full bg-orange-50 border border-[#EC5200]/35 text-[#EC5200] text-[11px] font-bold uppercase tracking-wider">
                {activePlatform.name} &bull; {activePlatform.role}
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0A0A0A] leading-snug">
                {activePlatform.headline}
              </h3>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                {activePlatform.summary}
              </p>

              <div className="pt-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-neutral-400 mb-2.5">
                  Core Content Formats Deployed
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {activePlatform.formats.map((fmt) => (
                    <div
                      key={fmt}
                      className="flex items-center gap-2 rounded-xl bg-white border border-neutral-200 px-3.5 py-2.5 text-xs font-bold text-[#0A0A0A]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#EC5200] shrink-0" />
                      <span>{fmt}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-white border border-neutral-200 border-t-4 border-t-[#EC5200] p-6 sm:p-7 shadow-lg space-y-4">
                <div className="flex items-center gap-2.5">
                  <BarChart3 className="w-5 h-5 text-[#EC5200]" />
                  <p className="font-display text-base font-bold text-[#0A0A0A]">
                    North-Star KPIs Tracked Monthly
                  </p>
                </div>
                <ul className="space-y-2.5">
                  {activePlatform.kpis.map((kpi, i) => (
                    <li
                      key={kpi}
                      className="flex items-center gap-3 p-3 rounded-xl bg-neutral-50 border border-neutral-200 text-xs sm:text-sm font-bold text-[#0A0A0A]"
                    >
                      <span className="font-display text-xs font-bold text-[#EC5200]">
                        0{i + 1}
                      </span>
                      <span>{kpi}</span>
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() =>
                    jumpToFormWithTopic(
                      'Social Media Strategy & Planning',
                      `Looking to scale our ${activePlatform.name} presence with Msquaremedia.`
                    )
                  }
                  className="w-full py-3 rounded-full bg-[#EC5200] hover:bg-[#FF620F] text-white text-xs font-bold transition-colors"
                >
                  Grow Our {activePlatform.name} Presence &rarr;
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 6: 5-STEP MONTHLY SOCIAL WORKFLOW (OBSIDIAN + PURE WHITE CARDS)
      ===================================================================== */}
      <section className="py-20 bg-[#0A0A0A] text-white border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#EC5200]">
              Our Monthly Rhythm
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2">
              How We Turn Social Media Into a Predictable Growth Engine
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {MONTHLY_WORKFLOW.map((item) => (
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
          SECTION 7: INTERACTIVE SOCIAL MEDIA BRIEF & AUDIT FORM (LIGHT + WHITE)
      ===================================================================== */}
      <section
        id="social-brief-form"
        className="py-20 sm:py-28 bg-neutral-50 border-b border-neutral-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Pure White Strategy Desk Card */}
            <div className="lg:col-span-4 rounded-3xl bg-white border border-neutral-200 border-t-4 border-t-[#EC5200] p-7 shadow-lg space-y-6 lg:sticky lg:top-8">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#EC5200]">
                  M² Social Strategy Desk
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0A0A0A] mt-1 leading-tight">
                  Start Your Social Media Audit
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 mt-2 leading-relaxed">
                  Select the services and platforms you want us to manage—we will audit your current Instagram &amp; social presence and share a custom growth roadmap.
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-neutral-200">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                    Selected Services ({selectedServices.length})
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
                    Target Platforms ({selectedPlatforms.length})
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {selectedPlatforms.map((p) => (
                      <span
                        key={p}
                        className="px-2.5 py-1 rounded-full bg-[#0A0A0A] text-white text-[10px] font-bold"
                      >
                        {p}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Pure White Requirement Form */}
            <div className="lg:col-span-8 rounded-3xl bg-white border border-neutral-200 shadow-xl p-6 sm:p-10">
              {reqSubmitted ? (
                <div className="rounded-2xl bg-neutral-50 border border-neutral-200 border-l-4 border-l-[#EC5200] p-7 space-y-4">
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#EC5200]">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Social Media Brief Logged</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#0A0A0A]">
                    Our Social Strategists Are Auditing Your Handle!
                  </h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">
                    Thank you, <strong>{reqForm.fullName || 'Partner'}</strong>. We have received your requirements for{' '}
                    <strong>{reqForm.brandName || 'your brand'}</strong> across{' '}
                    <strong>{selectedPlatforms.join(', ')}</strong>. Expect a tailored social audit and calendar proposal shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setReqSubmitted(false);
                      setReqForm({
                        fullName: '',
                        brandName: '',
                        handle: '',
                        email: '',
                        phone: '',
                        industry: 'FMCG / D2C',
                        notes: ''
                      });
                    }}
                    className="px-6 py-2.5 rounded-full bg-[#EC5200] hover:bg-[#FF620F] text-white text-xs font-bold"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleBriefSubmit} className="space-y-7">
                  {/* Step 1: Choose Services from the 6 Pillars */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-[0.16em] text-[#0A0A0A] mb-3">
                      1. Select Required Social Media Services
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {SOCIAL_SIX_SERVICES.map((svc) => {
                        const checked = selectedServices.includes(svc.title);
                        return (
                          <button
                            type="button"
                            key={svc.id}
                            onClick={() => toggleServiceChoice(svc.title)}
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

                  {/* Step 2: Select Target Platforms */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-[0.16em] text-[#0A0A0A] mb-3">
                      2. Select Social Platforms
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {['Instagram', 'Facebook / Meta Ads', 'YouTube & Shorts', 'LinkedIn'].map(
                        (plat) => {
                          const active = selectedPlatforms.includes(plat);
                          return (
                            <button
                              type="button"
                              key={plat}
                              onClick={() => togglePlatformChoice(plat)}
                              className={`px-4 py-2.5 rounded-full text-xs font-bold transition-all border ${
                                active
                                  ? 'bg-[#0A0A0A] text-white border-[#EC5200]'
                                  : 'bg-neutral-50 text-neutral-700 border-neutral-200 hover:border-[#EC5200]'
                              }`}
                            >
                              {plat}
                            </button>
                          );
                        }
                      )}
                    </div>
                  </div>

                  {/* Step 3: Brand & Contact Info */}
                  <div className="pt-4 border-t border-neutral-200 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={reqForm.fullName}
                          onChange={(e) => setReqForm({ ...reqForm, fullName: e.target.value })}
                          placeholder="Your name"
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
                          value={reqForm.brandName}
                          onChange={(e) => setReqForm({ ...reqForm, brandName: e.target.value })}
                          placeholder="Your brand name"
                          className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm focus:outline-none focus:border-[#EC5200]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                          Instagram Handle
                        </label>
                        <input
                          type="text"
                          value={reqForm.handle}
                          onChange={(e) => setReqForm({ ...reqForm, handle: e.target.value })}
                          placeholder="@yourbrand"
                          className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm focus:outline-none focus:border-[#EC5200]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                          Work Email *
                        </label>
                        <input
                          type="email"
                          required
                          value={reqForm.email}
                          onChange={(e) => setReqForm({ ...reqForm, email: e.target.value })}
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
                          value={reqForm.phone}
                          onChange={(e) => setReqForm({ ...reqForm, phone: e.target.value })}
                          placeholder="+91 00000 00000"
                          className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm focus:outline-none focus:border-[#EC5200]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                        Goals, Industry &amp; Notes
                      </label>
                      <textarea
                        rows={3}
                        value={reqForm.notes}
                        onChange={(e) => setReqForm({ ...reqForm, notes: e.target.value })}
                        placeholder="Tell us about your current social challenges, monthly content goals, or upcoming product launches..."
                        className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm focus:outline-none focus:border-[#EC5200]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 py-4 rounded-full bg-[#EC5200] hover:bg-[#FF620F] text-white text-sm font-bold tracking-wide transition-all shadow-lg shadow-[#EC5200]/25"
                    >
                      <Send className="w-4 h-4" />
                      <span>Send Social Media Requirement</span>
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
              Clarity First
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
              Msquaremedia Social Studio
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-white max-w-3xl mx-auto leading-tight">
              Ready to Build a Social Presence Your Competitors Can&rsquo;t Ignore?
            </h2>
            <p className="text-sm sm:text-base text-white/90 max-w-xl mx-auto leading-relaxed">
              Partner with Msquaremedia for strategy-led social media management, bold Reels, paid social scale, and relentless community growth.
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-3">
              <button
                onClick={() => scrollToSection('social-brief-form')}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white hover:bg-neutral-100 text-[#0A0A0A] text-xs sm:text-sm font-bold tracking-wide transition-all shadow-xl"
              >
                <span>Request Free Handle Audit</span>
                <ArrowRight className="w-4 h-4 text-[#EC5200]" />
              </button>
              <button
                onClick={() => scrollToSection('client-crisscross-showcase')}
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-white/15 hover:bg-white/25 text-white text-xs sm:text-sm font-bold tracking-wide transition-all"
              >
                <Layers className="w-4 h-4" />
                <span>View Client Mockups</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          CLIENT CASE STUDY "READ MORE ↗" MODAL (PURE WHITE)
      ===================================================================== */}
      {activeCaseModal && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveCaseModal(null)}
        >
          <div
            className="bg-white text-[#0A0A0A] rounded-3xl max-w-2xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-neutral-200 border-t-4 border-t-[#EC5200] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <span className="px-3 py-1 rounded-full bg-[#EC5200] text-white text-[10px] font-bold uppercase tracking-wider">
                  {activeCaseModal.industry}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0A0A0A] mt-2">
                  {activeCaseModal.name}
                </h3>
                <p className="text-xs font-semibold text-neutral-500 mt-0.5">
                  @{activeCaseModal.handle} &bull; {activeCaseModal.location}
                </p>
              </div>
              <button
                onClick={() => setActiveCaseModal(null)}
                className="w-9 h-9 rounded-full bg-neutral-100 hover:bg-neutral-200 text-[#0A0A0A] flex items-center justify-center shrink-0"
                aria-label="Close Case Study Modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* 3-Column Metrics */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              {activeCaseModal.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-2xl bg-orange-50 border border-[#EC5200]/30 p-4 text-center"
                >
                  <p className="font-display text-xl sm:text-2xl font-bold text-[#EC5200]">
                    {m.value}
                  </p>
                  <p className="text-[10px] font-bold uppercase text-neutral-600 mt-0.5">
                    {m.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="space-y-4 text-sm text-neutral-700 leading-relaxed mb-6">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#EC5200] mb-1">
                  The Challenge
                </p>
                <p>{activeCaseModal.caseStudy.challenge}</p>
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#EC5200] mb-1">
                  The Msquaremedia Social Strategy
                </p>
                <p>{activeCaseModal.caseStudy.strategy}</p>
              </div>
              <div className="rounded-2xl bg-neutral-50 border border-neutral-200 border-l-4 border-l-[#EC5200] p-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#0A0A0A] mb-1">
                  Commercial Outcome
                </p>
                <p className="font-medium text-[#0A0A0A]">{activeCaseModal.caseStudy.outcome}</p>
              </div>
            </div>

            <div className="flex flex-wrap justify-between items-center gap-3 pt-4 border-t border-neutral-200">
              <div className="flex flex-wrap gap-1.5">
                {activeCaseModal.tags.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 rounded-full bg-neutral-100 text-neutral-700 text-[10px] font-bold uppercase"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <button
                onClick={() =>
                  jumpToFormWithTopic(
                    'Social Media Management',
                    `Requesting a social media strategy similar to ${activeCaseModal.name}.`
                  )
                }
                className="px-6 py-2.5 rounded-full bg-[#EC5200] hover:bg-[#FF620F] text-white text-xs font-bold"
              >
                Build Similar Results &rarr;
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}