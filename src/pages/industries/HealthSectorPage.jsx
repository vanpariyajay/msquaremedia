import React, { useState } from 'react';
import {
  HeartPulse,
  Stethoscope,
  Activity,
  Building2,
  ShieldCheck,
  Video,
  Globe,
  Search,
  Users,
  TrendingUp,
  CheckCircle2,
  Check,
  ArrowRight,
  ArrowDownRight,
  Send,
  ChevronDown,
  Award,
  Calendar,
  MapPin,
  MessageSquare,
  Eye,
  Compass,
  FileText,
  Star,
  Sparkles,
  Microscope,
  ClipboardCheck
} from 'lucide-react';

// ============================================================================
// DATA MODELS — MSQUAREMEDIA HEALTH SECTOR INDUSTRY PAGE (ZERO PRICING)
// ============================================================================

const HEALTH_BENCHMARKS = [
  {
    value: '4.1x',
    label: 'Verified OPD & Consultation Growth',
    sub: 'Converting high-intent symptom and specialist searches into confirmed clinic appointments, diagnostic bookings, and surgical consultations.',
    iconKey: 'calendar'
  },
  {
    value: 'Top-3',
    label: 'Google Maps & Local Treatment Rank',
    sub: 'Dominating hyper-local "near me" medical searches and specialty treatment queries when patients and families need trusted care immediately.',
    iconKey: 'search'
  },
  {
    value: '100%',
    label: 'Ethical & Compliant Messaging',
    sub: 'Accurate, reassuring, doctor-vetted healthcare communication engineered to build clinical credibility without sensationalism.',
    iconKey: 'shield'
  }
];

// Mandatory Health Sector Sub-Categories We Scale
const HEALTH_SUBCATEGORIES = [
  {
    id: 'hospitals',
    title: 'Multi-Specialty & Super-Specialty Hospitals',
    examples: 'Tertiary Care Centers, Orthopedic, Cardiac, Oncology & Eye Hospitals',
    focus: 'Department-wise SEO, specialist video authority, cashless TPA clarity & OPD/IPD inquiry funnels.'
  },
  {
    id: 'dental-derma',
    title: 'Dental, Dermatology & Aesthetic Clinics',
    examples: 'Implant Centers, Cosmetology, Hair Restoration & Laser Clinics',
    focus: 'Visual education Reels, ethical before-after case storytelling, local search ads & WhatsApp slot booking.'
  },
  {
    id: 'ivf-maternity',
    title: 'IVF, Fertility & Maternity Centers',
    examples: 'Gynecology Clinics, NICU Care, Fertility Hospitals & Women’s Health',
    focus: 'Empathetic myth-busting content, private WhatsApp consultation desks & high-trust patient testimonials.'
  },
  {
    id: 'diagnostics',
    title: 'Diagnostics, Pathology & Imaging Labs',
    examples: 'MRI/CT Scan Centers, Preventive Health Checkups & Home-Collection Labs',
    focus: 'Preventive checkup campaigns, hyper-local Maps SEO & 1-tap WhatsApp home-sample booking flows.'
  },
  {
    id: 'pharma-nutra',
    title: 'Pharma, Nutraceuticals & MedTech',
    examples: 'OTC Wellness Brands, Ayurveda Formulations, Medical Devices & Supplements',
    focus: 'Clinical-grade brand identity, packaging compliance, doctor/creator advocacy & D2C e-commerce scaling.'
  },
  {
    id: 'physio-wellness',
    title: 'Physiotherapy, Rehab & Mental Wellness',
    examples: 'Sports Rehab, Spine Care, Dietetics, Psychology & Holistic Clinics',
    focus: 'Relatable educational Reels, recurring care programs, local community workshops & digital booking portals.'
  }
];

// Integrated Msquaremedia Health Sector Services Matrix (6 Core Clinical Growth Pillars)
const HEALTH_SERVICES_MATRIX = [
  {
    id: 'clinical-branding',
    num: '01',
    title: 'Clinical Brand Identity & Patient Trust',
    tag: 'Reassuring First Impressions',
    iconKey: 'shield',
    summary:
      'Patients judge clinical hygiene and expertise the second they see your brand. We craft calm, authoritative hospital and clinic identities—from logos and prescription pads to signage, brochures, and clean visual systems that inspire instant confidence.',
    deliverables: [
      'Hospital / Clinic Brand Identity, Palette & Typography',
      'Patient Brochures, Doctor Profiles & Facility Collateral',
      'Clean Visual Systems for Social, Print & Waiting Lounges'
    ]
  },
  {
    id: 'medical-seo-maps',
    num: '02',
    title: 'Healthcare SEO & Google Maps Dominance',
    tag: 'Capture Urgent Patient Intent',
    iconKey: 'search',
    summary:
      'Over 80% of healthcare journeys start on Google Search and Google Maps. We engineer treatment-specific SEO pages, optimize multi-doctor Google Business Profiles, and build local authority so patients find your facility before any competitor.',
    deliverables: [
      'Google Business Profile (GMB) & Local "Near Me" Ranking',
      'Specialty & Procedure-Wise Medical SEO Pages',
      'Ethical Google Review Growth & Reputation Governance'
    ]
  },
  {
    id: 'doctor-video-reels',
    num: '03',
    title: 'Doctor-Led Educational Videos & Reels',
    tag: 'Humanize Clinical Expertise',
    iconKey: 'video',
    summary:
      'Patients don’t just choose a building—they choose a doctor they feel safe with. Our studio scripts, shoots, and edits crisp 45–60 second doctor Q&A Reels, myth-busters, and facility tours that build deep familiarity before the very first visit.',
    deliverables: [
      'Zero-Stress Doctor Scripting & Teleprompter Shoot Setup',
      'Myth-Busting, Preventive Care & Procedure Explainer Reels',
      'Hospital Facility Walkthroughs & Patient Recovery Stories'
    ]
  },
  {
    id: 'patient-web-portal',
    num: '04',
    title: 'Patient-First Website & Booking Portal',
    tag: 'Frictionless Appointments',
    iconKey: 'globe',
    summary:
      'An outdated or slow medical website makes anxious patients leave immediately. We build lightning-fast, mobile-first healthcare websites with searchable doctor directories, treatment guides, insurance clarity, and 1-tap WhatsApp or online slot booking.',
    deliverables: [
      'Mobile-First Hospital / Clinic Website & Doctor Directory',
      '1-Tap WhatsApp Appointment & Home-Collection Concierge',
      'Clear Department Guides, Insurance/TPA Info & Fast Load Speed'
    ]
  },
  {
    id: 'medical-content-writing',
    num: '05',
    title: 'Authoritative Medical Content & Copywriting',
    tag: 'E-E-A-T Search Authority',
    iconKey: 'file',
    summary:
      'Google holds healthcare websites to strict E-E-A-T (Experience, Expertise, Authoritativeness, Trustworthiness) standards. We write clear, empathetic, jargon-free treatment blogs, FAQs, and symptom guides that rank organically and educate families.',
    deliverables: [
      'E-E-A-T Compliant Treatment & Symptom Guide Articles',
      'Empathetic Website Messaging & Patient FAQ Libraries',
      'Doctor LinkedIn Thought Leadership & Press Narratives'
    ]
  },
  {
    id: 'specialty-performance-ads',
    num: '06',
    title: 'Specialty Search Ads & Patient Funnels',
    tag: 'Qualified OPD & Procedure Leads',
    iconKey: 'trending',
    summary:
      'Generate consistent, high-intent inquiries for high-value treatments—such as joint replacements, dental implants, LASIK, IVF, or full-body checkups—using compliant Google Search and hyper-local Meta campaigns wired straight to your front desk.',
    deliverables: [
      'High-Intent Google Search Ads for Specific Procedures',
      'Hyper-Local Meta Awareness & Preventive Camp Campaigns',
      'Privacy-Safe Lead Routing to Reception CRM & WhatsApp'
    ]
  }
];

// MANDATORY START-TO-SCALE HEALTHCARE MARKETING BLUEPRINT
const HEALTH_MANDATORY_REQUIREMENTS = [
  {
    phase: 'PHASE 01',
    tag: 'Trust & Positioning',
    title: 'Credible Clinical Identity & Reputation Foundation',
    whyMandatory:
      'Healthcare is the highest-trust decision a family makes—before running any ads, your clinic branding, doctor credentials, and Google reviews must radiate safety and professionalism.',
    requiredServices: [
      'Clean, Reassuring Clinic / Hospital Brand Identity & Collateral',
      'Verified Google Business Profiles for Both Facility & Lead Doctors',
      'Structured Patient Review & Online Reputation Management System'
    ]
  },
  {
    phase: 'PHASE 02',
    tag: 'Doctor Authority',
    title: 'Doctor-Led Educational Reels & Facility Visuals',
    whyMandatory:
      'Patients hesitate to visit unknown specialists. Seeing your doctors calmly explain symptoms, procedures, and modern equipment on video removes fear and builds instant personal trust.',
    requiredServices: [
      'Studio-Lit Hospital, OT, Lab & Waiting Area Concept Photography',
      'Monthly Doctor-Led Myth-Busting & Care-Tip Short Videos',
      'Authentic, Consent-Backed Patient Recovery Story Reels'
    ]
  },
  {
    phase: 'PHASE 03',
    tag: 'Digital Front Desk',
    title: 'SEO-Ready Medical Website & Instant Slot Booking',
    whyMandatory:
      'When someone searches a symptom at 11 PM, they need answers and an effortless way to book tomorrow’s OPD slot without calling a busy landline five times.',
    requiredServices: [
      'Fast Mobile-First Website With Department & Specialist Profiles',
      'Dedicated Treatment-Wise SEO Pages Written to E-E-A-T Standards',
      'One-Tap WhatsApp Appointment Desk & Diagnostic Report Assistance'
    ]
  },
  {
    phase: 'PHASE 04',
    tag: 'Predictable Patient Flow',
    title: 'Specialty Search Ads, Local SEO & Preventive Campaigns',
    whyMandatory:
      'Relying strictly on word-of-mouth caps growth—targeted Google Search and radius-based Meta campaigns keep OPD schedules full and build awareness for specialized treatments.',
    requiredServices: [
      'Intent-Driven Google Search Ads for Key Specialties & Checkups',
      'Pin-Code Targeted Health Camp, Wellness & Seasonal Care Ads',
      'Reception CRM Sync & Follow-Up Workflows to Cut Missed Inquiries'
    ]
  }
];

// Health Sector 4-Stage Execution Framework
const HEALTH_MOMENTUM_STEPS = [
  {
    step: '01',
    title: 'Clinical Footprint & Reputation Audit',
    desc: 'Auditing your Google Maps visibility, patient reviews, competitor treatment rankings, and appointment booking friction.'
  },
  {
    step: '02',
    title: 'Doctor Content & Visual Production',
    desc: 'Running comfortable, time-efficient on-site shoots to capture specialist Q&A Reels, facility photos, and trust visuals.'
  },
  {
    step: '03',
    title: 'Medical SEO & Booking Funnel',
    desc: 'Launching treatment-specific SEO pages, fast mobile doctor directories, and 1-tap WhatsApp appointment routing.'
  },
  {
    step: '04',
    title: 'Specialty Scale & Patient Retention',
    desc: 'Scaling high-intent Google & Meta treatment campaigns while compounding long-term organic rankings and 5-star reviews.'
  }
];

// Healthcare Organization Stages for Auto-Pre-Filling Required Services in Form
const HEALTH_ORG_STAGES = [
  {
    id: 'new-launch',
    label: 'Launching a New Hospital / Clinic',
    sub: 'Need complete brand trust, Maps setup & opening OPD flow',
    recommended: [
      'Clinical Brand Identity & Patient Trust',
      'Healthcare SEO & Google Maps Dominance',
      'Doctor-Led Educational Videos & Reels',
      'Patient-First Website & Booking Portal',
      'Specialty Search Ads & Patient Funnels'
    ]
  },
  {
    id: 'grow-opd',
    label: 'Established Hospital Scaling OPD / IPD',
    sub: 'Boost department-wise visibility & verified consultations',
    recommended: [
      'Healthcare SEO & Google Maps Dominance',
      'Doctor-Led Educational Videos & Reels',
      'Authoritative Medical Content & Copywriting',
      'Specialty Search Ads & Patient Funnels'
    ]
  },
  {
    id: 'specialty-procedures',
    label: 'Specialty Clinic (Dental / Derma / IVF)',
    sub: 'Drive consistent high-value procedure consultations',
    recommended: [
      'Doctor-Led Educational Videos & Reels',
      'Patient-First Website & Booking Portal',
      'Healthcare SEO & Google Maps Dominance',
      'Specialty Search Ads & Patient Funnels'
    ]
  },
  {
    id: 'pharma-wellness',
    label: 'Pharma, Diagnostics or Health Brand',
    sub: 'Build nationwide credibility, lab bookings or D2C orders',
    recommended: [
      'Clinical Brand Identity & Patient Trust',
      'Authoritative Medical Content & Copywriting',
      'Patient-First Website & Booking Portal',
      'Specialty Search Ads & Patient Funnels'
    ]
  }
];

const HEALTH_PATIENT_CHANNELS = [
  'Google Search & Local Maps ("Near Me" Patients)',
  'WhatsApp Instant Appointment & Lab Desk',
  'Instagram & YouTube Doctor Educational Reels',
  'Specialty Procedure Lead Campaigns (Google + Meta)',
  'Online Reputation & Verified Patient Reviews',
  'D2C Website / E-Commerce (Pharma & Wellness)'
];

const FAQ_ITEMS = [
  {
    q: 'How does Msquaremedia ensure healthcare marketing stays 100% ethical, accurate, and compliant?',
    a: 'We never use fear-mongering, exaggerated cure claims, or clickbait tactics. Every piece of medical copy, doctor script, and ad creative is grounded in clear patient education, verified clinical credentials, and respectful consent-backed storytelling—aligning with healthcare advertising ethics and Google’s strict E-E-A-T guidelines.'
  },
  {
    q: 'Our doctors have very busy OPD and surgery schedules—how do you shoot educational Reels without wasting their time?',
    a: 'We make doctor filming effortless. Our content team researches the exact top patient questions beforehand, prepares crisp 45-second talking points, and sets up a quiet teleprompter rig right inside the doctor’s cabin—allowing us to record an entire month of high-trust educational Reels in just 45 to 60 minutes.'
  },
  {
    q: 'Can digital marketing attract patients for specific high-value treatments rather than general inquiries?',
    a: 'Yes. By building dedicated SEO landing pages and tightly segmented Google Search campaigns for individual specialties—such as knee replacement, dental implants, LASIK, dermatology lasers, or diagnostic packages—we capture patients actively researching that exact procedure in your city.'
  },
  {
    q: 'How do you help a clinic or hospital improve its Google Maps ranking and patient review trust?',
    a: 'We optimize your facility and doctor Google Business Profiles with accurate specialty categories, service menus, facility visuals, and Q&As, while setting up a simple post-visit WhatsApp feedback workflow that encourages satisfied patients to share genuine Google reviews—boosting both local Maps rank and patient confidence.'
  }
];

// ============================================================================
// CUSTOM ARCHITECTURAL VISUAL 1 (RIGHT HERO PANEL — MATCHING UPPER FORMAT)
// Bold Obsidian "#We Love Problems" Box Calibrated for Health Sector Bottlenecks
// ============================================================================

const HealthProblemsHeroBox = ({ onTriggerContact }) => (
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
        Msquaremedia Healthcare Ethos
      </span>
      <span className="px-2.5 py-1 rounded-full bg-white/10 text-white text-[10px] font-bold uppercase tracking-wider">
        Trust &rarr; Consults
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

    {/* Bottom Healthcare Problems Solved Pills */}
    <div className="relative z-10 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
      <div className="flex flex-wrap gap-1.5">
        <span className="px-2.5 py-1 rounded-full bg-white text-[#0A0A0A] text-[10px] font-bold">
          Low OPD Footfall
        </span>
        <span className="px-2.5 py-1 rounded-full bg-white/10 text-neutral-200 text-[10px] font-bold">
          Weak Maps Rank
        </span>
        <span className="px-2.5 py-1 rounded-full bg-white/10 text-neutral-200 text-[10px] font-bold">
          Patient Hesitation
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
// M² Patient Trust Loop — Pure White 4-Node Card Matching Upper Visual Style
// ============================================================================

const HealthTrustLoopVisual = () => (
  <div className="rounded-3xl bg-white text-[#0A0A0A] border-2 border-neutral-200 p-6 sm:p-8 shadow-2xl relative overflow-hidden">
    <div className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-[#EC5200]/10 blur-2xl" />

    <div className="relative z-10 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-neutral-200">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#EC5200]">
            M² Patient Trust Loop
          </p>
          <p className="font-display text-base font-bold text-[#0A0A0A] mt-0.5">
            Credibility &rarr; Education &rarr; Booked OPD
          </p>
        </div>
        <span className="w-10 h-10 rounded-xl bg-[#EC5200] text-white flex items-center justify-center shadow-md shadow-[#EC5200]/25">
          <HeartPulse className="w-5 h-5" />
        </span>
      </div>

      {/* 4-Node Healthcare Ecosystem Grid */}
      <div className="grid grid-cols-2 gap-3.5">
        <div className="rounded-2xl bg-neutral-50 border border-neutral-200 p-4 space-y-2">
          <div className="w-9 h-9 rounded-xl bg-orange-50 text-[#EC5200] flex items-center justify-center">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <p className="font-display text-sm font-bold text-[#0A0A0A]">Clinical Authority</p>
          <p className="text-[11px] text-neutral-600 leading-snug">
            Clean hospital branding, doctor credentials &amp; verified 5-star reviews.
          </p>
        </div>

        <div className="rounded-2xl bg-neutral-50 border border-neutral-200 p-4 space-y-2">
          <div className="w-9 h-9 rounded-xl bg-[#EC5200] text-white flex items-center justify-center">
            <Video className="w-5 h-5" />
          </div>
          <p className="font-display text-sm font-bold text-[#0A0A0A]">Doctor-Led Reels</p>
          <p className="text-[11px] text-neutral-600 leading-snug">
            Clear myth-busting &amp; symptom guidance that builds instant comfort.
          </p>
        </div>

        <div className="rounded-2xl bg-neutral-50 border border-neutral-200 p-4 space-y-2">
          <div className="w-9 h-9 rounded-xl bg-[#0A0A0A] text-white flex items-center justify-center">
            <Search className="w-5 h-5" />
          </div>
          <p className="font-display text-sm font-bold text-[#0A0A0A]">Local Search SEO</p>
          <p className="text-[11px] text-neutral-600 leading-snug">
            Top-3 Maps &amp; Google rankings for high-intent treatment queries.
          </p>
        </div>

        <div className="rounded-2xl bg-[#0A0A0A] text-white border-2 border-[#EC5200] p-4 space-y-2 shadow-lg">
          <div className="w-9 h-9 rounded-xl bg-[#EC5200] text-white flex items-center justify-center">
            <Calendar className="w-5 h-5" />
          </div>
          <p className="font-display text-sm font-bold text-white">Confirmed Slots</p>
          <p className="text-[11px] text-neutral-300 leading-snug">
            Direct OPD bookings, diagnostic slots &amp; WhatsApp front-desk routing.
          </p>
        </div>
      </div>

      {/* Bottom Trust Strip */}
      <div className="rounded-2xl bg-orange-50 border border-[#EC5200]/35 px-4 py-3.5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <Stethoscope className="w-4 h-4 text-[#EC5200] shrink-0" />
          <span className="text-xs font-bold text-[#0A0A0A]">
            Connecting Patients With Trusted Care at the Right Moment
          </span>
        </div>
        <span className="text-[10px] font-bold uppercase tracking-wider text-[#EC5200] shrink-0">
          M² HEALTH
        </span>
      </div>
    </div>
  </div>
);

// ============================================================================
// CUSTOM ARCHITECTURAL VISUAL 3 (LEFT PANEL FOR NARRATIVE SECTION 2)
// Pure White Patient Discovery & Appointment Growth Curve Matching Upper Style
// ============================================================================

const HealthGrowthTrajectoryVisual = () => (
  <div className="rounded-3xl bg-white text-[#0A0A0A] border-2 border-neutral-200 p-6 sm:p-8 shadow-2xl relative overflow-hidden">
    <div className="space-y-5">
      {/* Top Bar */}
      <div className="flex items-center justify-between pb-3.5 border-b border-neutral-200">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#EC5200]">
            Compounding Clinical Visibility
          </span>
          <p className="font-display text-base font-bold text-[#0A0A0A] mt-0.5">
            Search &rarr; Confidence &rarr; Consistent OPD Growth
          </p>
        </div>
        <span className="px-3 py-1 rounded-full bg-[#EC5200] text-white text-[10px] font-bold uppercase tracking-wider">
          4.1x Consults
        </span>
      </div>

      {/* Rising Healthcare Inquiry Curve inside Obsidian Frame */}
      <div className="rounded-2xl bg-[#0A0A0A] p-5 text-white relative overflow-hidden">
        <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider mb-3">
          <span className="text-neutral-400">Patient Appointment Velocity</span>
          <span className="text-[#EC5200]">Maps + SEO + Specialty Ads</span>
        </div>

        <svg className="w-full h-36" viewBox="0 0 360 120" fill="none">
          <line x1="0" y1="30" x2="360" y2="30" stroke="rgba(255,255,255,0.08)" strokeDasharray="4 4" />
          <line x1="0" y1="70" x2="360" y2="70" stroke="rgba(255,255,255,0.08)" strokeDasharray="4 4" />
          <line x1="0" y1="108" x2="360" y2="108" stroke="rgba(255,255,255,0.08)" strokeDasharray="4 4" />

          {/* Area Fill */}
          <path
            d="M16 102 L95 80 L165 62 L240 42 L336 16 L336 114 L16 114 Z"
            fill="url(#healthOrangeArea)"
          />

          {/* Bold Brand Orange Rising Curve */}
          <path
            d="M16 102 L95 80 L165 62 L240 42 L336 16"
            stroke="#EC5200"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polygon points="344,12 325,11 335,28" fill="#EC5200" />

          {/* Milestone Nodes */}
          <circle cx="95" cy="80" r="4.5" fill="#FFFFFF" stroke="#EC5200" strokeWidth="2.5" />
          <circle cx="165" cy="62" r="4.5" fill="#FFFFFF" stroke="#EC5200" strokeWidth="2.5" />
          <circle cx="240" cy="42" r="4.5" fill="#FFFFFF" stroke="#EC5200" strokeWidth="2.5" />

          <defs>
            <linearGradient id="healthOrangeArea" x1="180" y1="16" x2="180" y2="114" gradientUnits="userSpaceOnUse">
              <stop stopColor="#EC5200" stopOpacity="0.42" />
              <stop offset="1" stopColor="#EC5200" stopOpacity="0.02" />
            </linearGradient>
          </defs>
        </svg>

        <div className="flex items-center justify-between text-[9px] font-bold uppercase tracking-wider text-neutral-400 mt-1">
          <span>Trust Audit</span>
          <span>Local Maps SEO</span>
          <span>Doctor Reels</span>
          <span className="text-[#EC5200]">Specialty Leadership</span>
        </div>
      </div>

      {/* Bottom 3 Patient Acquisition Drivers */}
      <div className="grid grid-cols-3 gap-2.5">
        <div className="rounded-xl bg-neutral-50 border border-neutral-200 p-3 text-center">
          <MapPin className="w-4 h-4 text-[#EC5200] mx-auto mb-1" />
          <p className="font-display text-xs font-bold text-[#0A0A0A]">Maps Top-3</p>
          <p className="text-[10px] text-neutral-500">Near Me Care</p>
        </div>
        <div className="rounded-xl bg-neutral-50 border border-neutral-200 p-3 text-center">
          <MessageSquare className="w-4 h-4 text-[#EC5200] mx-auto mb-1" />
          <p className="font-display text-xs font-bold text-[#0A0A0A]">WhatsApp</p>
          <p className="text-[10px] text-neutral-500">1-Tap Slot</p>
        </div>
        <div className="rounded-xl bg-orange-50 border border-[#EC5200]/35 p-3 text-center">
          <Star className="w-4 h-4 text-[#EC5200] mx-auto mb-1" />
          <p className="font-display text-xs font-bold text-[#0A0A0A]">E-E-A-T</p>
          <p className="text-[10px] text-[#EC5200] font-bold">Ethical Trust</p>
        </div>
      </div>
    </div>
  </div>
);

// ============================================================================
// MAIN APPLICATION — MSQUAREMEDIA HEALTH SECTOR INDUSTRY PAGE
// ============================================================================

export default function HealthSectorPage() {
  // Interactive Health Service Spotlight State
  const [activeServiceId, setActiveServiceId] = useState('clinical-branding');

  // Interactive Health Sector Requirement Form State
  const [selectedStageId, setSelectedStageId] = useState('new-launch');
  const [selectedSubcategory, setSelectedSubcategory] = useState(
    'Multi-Specialty & Super-Specialty Hospitals'
  );
  const [selectedChannels, setSelectedChannels] = useState([
    'Google Search & Local Maps ("Near Me" Patients)',
    'WhatsApp Instant Appointment & Lab Desk'
  ]);
  const [selectedServices, setSelectedServices] = useState(
    HEALTH_ORG_STAGES[0].recommended
  );
  const [formState, setFormState] = useState({
    fullName: '',
    brandName: '',
    email: '',
    phone: '',
    city: '',
    facilityScale: 'Specialty Clinic / Diagnostic Center',
    goal: 'Increase Verified OPD Appointments & Consultations',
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

  // Switch Healthcare Stage & Smartly Pre-Fill Required Services
  const handleSelectOrgStage = (stageObj) => {
    setSelectedStageId(stageObj.id);
    setSelectedServices(stageObj.recommended);
  };

  // Select Full Mandatory Healthcare Blueprint from Section 4
  const handleActivateFullBlueprint = () => {
    const starterStage = HEALTH_ORG_STAGES[0];
    setSelectedStageId(starterStage.id);
    setSelectedServices(HEALTH_SERVICES_MATRIX.map((s) => s.title));
    setFormState((prev) => ({
      ...prev,
      goal: 'Launch New Hospital, Clinic or Healthcare Brand',
      notes:
        'Interested in the complete Healthcare Growth Blueprint (Clinical Identity, Doctor-Led Reels, Patient Booking Website, Google Maps SEO & Specialty Search Ads).'
    }));
    setFormSubmitted(false);
    scrollToSection('health-consultation-form');
  };

  // Toggle patient acquisition channel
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

  // Prefill & jump to Health Sector brief form
  const jumpToHealthBrief = (serviceTitle = '', subcat = '') => {
    if (serviceTitle && !selectedServices.includes(serviceTitle)) {
      setSelectedServices((prev) => [...prev, serviceTitle]);
    }
    if (subcat) {
      setSelectedSubcategory(subcat);
    }
    setFormSubmitted(false);
    scrollToSection('health-consultation-form');
  };

  // Submit handler
  const handleFormSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  const activeServiceObj =
    HEALTH_SERVICES_MATRIX.find((s) => s.id === activeServiceId) ||
    HEALTH_SERVICES_MATRIX[0];

  const activeStageObj =
    HEALTH_ORG_STAGES.find((st) => st.id === selectedStageId) ||
    HEALTH_ORG_STAGES[0];

  // Icon helper
  const renderIcon = (key, cls = 'w-5 h-5') => {
    switch (key) {
      case 'calendar':
        return <Calendar className={cls} />;
      case 'search':
        return <Search className={cls} />;
      case 'shield':
        return <ShieldCheck className={cls} />;
      case 'video':
        return <Video className={cls} />;
      case 'globe':
        return <Globe className={cls} />;
      case 'file':
        return <FileText className={cls} />;
      case 'trending':
        return <TrendingUp className={cls} />;
      default:
        return <HeartPulse className={cls} />;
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
          SECTION 1: UPPER EXECUTIVE HERO — "WHERE CLINICAL TRUST MEETS DIGITAL STRATEGY"
          Mirrors Exact Upper Industry Design Format: Obsidian #0A0A0A + #EC5200 Glow
          + Right Bold "#We Love Problems" Health Sector Box
      ===================================================================== */}
      <section className="relative overflow-hidden bg-[#0A0A0A] border-b border-neutral-800">
        <div className="pointer-events-none absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#EC5200] via-orange-400 to-[#EC5200]" />
        <div className="pointer-events-none absolute -top-24 right-0 w-[560px] h-[560px] rounded-full bg-[#EC5200]/25 blur-[130px]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Copy Flow */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#EC5200]/45 bg-[#EC5200]/15 text-[#EC5200] text-[11px] font-bold uppercase tracking-[0.18em]">
                <HeartPulse className="w-3.5 h-3.5" />
                <span>Industries We Scale &bull; Health Sector</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.06]">
                Where Clinical Trust Meets{' '}
                <span className="text-[#EC5200]">Digital Strategy</span>
              </h1>

              <p className="text-base sm:text-lg text-neutral-300 max-w-2xl leading-relaxed">
                At <strong className="text-white">Msquaremedia</strong>, we help multi-specialty hospitals, dental and dermatology clinics, diagnostic labs, and wellness brands earn patient confidence before the very first consultation. Through ethical medical SEO, doctor-led educational videos, patient-first websites, and high-intent specialty ads—we turn online health searches into consistent, verified appointments.
              </p>

              {/* Layered CONTACT US CTA + Mandatory Blueprint Jump */}
              <div className="flex flex-wrap items-center gap-4 pt-3">
                <button
                  type="button"
                  onClick={() => scrollToSection('health-consultation-form')}
                  className="m2-layered-btn-dark inline-flex items-center gap-2.5 px-9 py-4 rounded-xl bg-[#EC5200] hover:bg-[#FF620F] text-white font-display text-xs sm:text-sm font-bold uppercase tracking-[0.16em]"
                >
                  <span>CONTACT US</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('health-mandatory-requirements')}
                  className="inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-white hover:bg-neutral-100 text-[#0A0A0A] text-xs sm:text-sm font-bold tracking-wide transition-all"
                >
                  <span>Mandatory Needs to Grow in Healthcare</span>
                  <ArrowDownRight className="w-4 h-4 text-[#EC5200]" />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-5 border-t border-white/10 text-xs font-semibold text-neutral-300">
                <span className="inline-flex items-center gap-1.5">
                  <Search className="w-4 h-4 text-[#EC5200]" />
                  Google Maps &amp; Treatment SEO
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Video className="w-4 h-4 text-[#EC5200]" />
                  Doctor-Led Educational Reels
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#EC5200]" />
                  100% Ethical Healthcare Marketing
                </span>
              </div>
            </div>

            {/* Right Bold Visual Box Matching Upper Format */}
            <div className="lg:col-span-5">
              <HealthProblemsHeroBox
                onTriggerContact={() => scrollToSection('health-consultation-form')}
              />
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SIGNATURE BRAND ORANGE MARQUEE TICKER (HEALTH SECTOR FOCUS)
      ===================================================================== */}
      <div className="bg-[#EC5200] text-white py-3.5 overflow-hidden border-y border-orange-500/40">
        <div className="m2-marquee flex items-center gap-8 text-xs font-bold uppercase tracking-[0.2em]">
          <span>Hospital &amp; Clinic Branding</span>
          <span>&bull;</span>
          <span>Healthcare SEO &amp; Google Maps</span>
          <span>&bull;</span>
          <span>Doctor Educational Reels</span>
          <span>&bull;</span>
          <span>Patient Appointment Portals</span>
          <span>&bull;</span>
          <span>E-E-A-T Medical Copywriting</span>
          <span>&bull;</span>
          <span>Specialty Procedure Lead Ads</span>
          <span>&bull;</span>
          <span>Hospital &amp; Clinic Branding</span>
          <span>&bull;</span>
          <span>Healthcare SEO &amp; Google Maps</span>
          <span>&bull;</span>
          <span>Doctor Educational Reels</span>
          <span>&bull;</span>
          <span>Patient Appointment Portals</span>
          <span>&bull;</span>
          <span>E-E-A-T Medical Copywriting</span>
          <span>&bull;</span>
          <span>Specialty Procedure Lead Ads</span>
          <span>&bull;</span>
        </div>
      </div>

      {/* =====================================================================
          SECTION 2: HEALTH SECTOR IMPACT BENCHMARKS STRIP (PURE WHITE)
      ===================================================================== */}
      <section className="py-16 sm:py-20 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {HEALTH_BENCHMARKS.map((item) => (
              <div
                key={item.label}
                className="rounded-3xl bg-white border border-neutral-200 border-t-4 border-t-[#EC5200] p-7 shadow-md hover:shadow-lg transition-all space-y-4"
              >
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-2xl bg-orange-50 border border-[#EC5200]/25 flex items-center justify-center text-[#EC5200]">
                    {renderIcon(item.iconKey, 'w-5 h-5')}
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400">
                    M² Health Impact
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
          SECTION 3: "CARE THAT HEALS, STRATEGIES THAT BUILD PATIENT TRUST"
          Mirrors Upper Narrative Section 1 — Pure White Visual Left, Narrative & CTA Right
      ===================================================================== */}
      <section className="py-20 sm:py-28 bg-neutral-50 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left Pure White Patient Trust Loop Visual */}
            <div className="lg:col-span-5">
              <HealthTrustLoopVisual />
            </div>

            {/* Right Narrative Copy */}
            <div className="lg:col-span-7 space-y-6">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.22em] text-[#EC5200]">
                Built for Credibility &amp; Patient Care
              </span>

              <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#0A0A0A] leading-[1.08]">
                Care That Heals, Strategies That Build Patient Trust
              </h2>

              <div className="h-0.5 w-full bg-gradient-to-r from-[#EC5200] via-neutral-300 to-transparent" />

              <div className="space-y-4 text-sm sm:text-base text-neutral-600 leading-relaxed">
                <p>
                  At <strong className="text-[#0A0A0A]">Msquaremedia</strong>, we know that healthcare marketing is completely different from selling everyday products. Before a patient trusts a hospital, specialist, or diagnostic center with their family&rsquo;s health, they search symptoms on Google, verify doctor credentials, read patient reviews, and look for clear, reassuring guidance.
                </p>
                <p>
                  Partnering with <strong className="text-[#0A0A0A]">Msquaremedia</strong> means turning your medical expertise into undeniable digital authority. From clean clinical branding and effortless doctor-led educational Reels to E-E-A-T compliant medical SEO, top-3 Google Maps visibility, and WhatsApp appointment funnels—we bridge the gap between anxious patients searching online and the quality care waiting inside your doors.
                </p>
                <p className="font-semibold text-[#0A0A0A]">
                  Work with an agency that respects clinical ethics while engineering predictable OPD and consultation growth—Msquaremedia is your dedicated healthcare marketing partner.
                </p>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => scrollToSection('health-consultation-form')}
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
          SECTION 4: MANDATORY HEALTHCARE MARKETING REQUIREMENTS BLUEPRINT
          "Mandatory Digital Marketing Needs to Grow in the Health Sector"
          Pure White Canvas + 4 Chronological Phases + 1-Click Prefill CTA
      ===================================================================== */}
      <section
        id="health-mandatory-requirements"
        className="py-20 sm:py-28 bg-white border-b border-neutral-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.22em] text-[#EC5200]">
                <Compass className="w-4 h-4" />
                <span>Mandatory Healthcare Growth Requirements</span>
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0A0A0A] mt-2 leading-tight">
                What Does a Healthcare Brand Mandatorily Need to Grow?
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 mt-3 leading-relaxed">
                Running generic discount ads in healthcare erodes trust. Sustainable patient acquisition requires four non-negotiable pillars working together—from clinical reputation and doctor video authority to search visibility and frictionless appointment booking.
              </p>
            </div>
            <button
              type="button"
              onClick={handleActivateFullBlueprint}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#0A0A0A] hover:bg-[#EC5200] text-white text-xs font-bold transition-colors shrink-0 self-start lg:self-end"
            >
              <span>Select Full Healthcare Blueprint</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* 4-Phase Mandatory Healthcare Requirements Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {HEALTH_MANDATORY_REQUIREMENTS.map((req) => (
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
          SECTION 5: "YOU DELIVER THE CARE, WE BRING THE PATIENTS" BANNER
          Mirrors Upper Bold Brand Orange Banner
      ===================================================================== */}
      <section className="py-16 sm:py-20 bg-neutral-50 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl bg-gradient-to-br from-[#EC5200] via-[#DF4B00] to-[#B83B00] p-10 sm:p-16 text-center space-y-5 shadow-2xl overflow-hidden">
            <div className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-white/10 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-black/20 blur-3xl" />

            <div className="relative z-10 space-y-5 max-w-3xl mx-auto">
              <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight">
                You Deliver the Care, We Bring the Patients
              </h2>
              <p className="text-base sm:text-xl text-white/95 font-medium leading-relaxed">
                From multi-specialty hospitals and dental studios to diagnostic labs and wellness brands, we power healthcare leaders with trust-first digital growth.
              </p>
              <div className="pt-3">
                <button
                  type="button"
                  onClick={() => scrollToSection('health-consultation-form')}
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
          SECTION 6: "WHAT DRIVES OUR HEALTHCARE GROWTH STRATEGY?"
          Mirrors Upper Narrative Section 2 — Obsidian Dark + Crisp Pure White Left Visual
      ===================================================================== */}
      <section className="py-20 sm:py-28 bg-[#0A0A0A] text-white border-b border-neutral-800 relative overflow-hidden">
        <div className="pointer-events-none absolute -bottom-24 right-0 w-[480px] h-[480px] rounded-full bg-[#EC5200]/20 blur-[130px]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left Pure White Patient Growth Trajectory Visual */}
            <div className="lg:col-span-5">
              <HealthGrowthTrajectoryVisual />
            </div>

            {/* Right Narrative Copy */}
            <div className="lg:col-span-7 space-y-6">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.22em] text-[#EC5200]">
                Patient Psychology &amp; Ethical Performance
              </span>

              <h2 className="font-display text-3xl sm:text-5xl font-bold text-white leading-[1.08]">
                What Drives Our Healthcare Growth Strategy?
              </h2>

              <div className="h-0.5 w-full bg-gradient-to-r from-[#EC5200] via-white/20 to-transparent" />

              <div className="space-y-4 text-sm sm:text-base text-neutral-300 leading-relaxed">
                <p>
                  Modern patients research thoroughly before picking up the phone. As a dedicated healthcare marketing agency, we engineer visibility at every decision checkpoint—from the moment someone googles a symptom or specialist near them to watching your doctor explain a procedure clearly on Instagram or YouTube.
                </p>
                <p>
                  We synchronize <strong className="text-white">Local Google Maps SEO, E-E-A-T Medical Content, Short-Form Doctor Reels, Reputation Management, and Procedure-Specific Search Ads</strong>. By connecting every digital touchpoint directly to a responsive WhatsApp or online appointment desk, we eliminate inquiry drop-offs and help your healthcare organization become the most trusted medical authority in your region.
                </p>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => scrollToSection('health-consultation-form')}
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
          SECTION 7: INTERACTIVE 6-PILLAR HEALTH SECTOR SERVICES ECOSYSTEM (PURE WHITE)
      ===================================================================== */}
      <section
        id="health-services-ecosystem"
        className="py-20 sm:py-28 bg-white border-b border-neutral-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#EC5200]">
                Full-Funnel Healthcare Capabilities
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0A0A0A] mt-2 leading-tight">
                How We Build Trust &amp; Fill OPD Schedules Consistently
              </h2>
            </div>
            <p className="text-sm sm:text-base text-neutral-600 max-w-md leading-relaxed">
              Click any of our six specialized healthcare pillars below to inspect exact deliverables and add them directly to your clinic or hospital growth plan.
            </p>
          </div>

          {/* 6 Interactive Health Sector Service Tiles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
            {HEALTH_SERVICES_MATRIX.map((svc) => {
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

          {/* Active Health Sector Service Deep-Dive Card */}
          <div className="rounded-3xl bg-neutral-50 border-2 border-[#EC5200]/45 p-7 sm:p-10 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-block px-3 py-1 rounded-full bg-[#EC5200] text-white text-[10px] font-bold uppercase tracking-wider">
                Health Pillar {activeServiceObj.num} &bull; {activeServiceObj.tag}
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
                  onClick={() => jumpToHealthBrief(activeServiceObj.title)}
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
                  Key Clinical Marketing Deliverables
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
          SECTION 8: SPECIALIZED HEALTH SECTOR SUB-CATEGORIES WE SERVE (LIGHT + WHITE)
      ===================================================================== */}
      <section className="py-20 bg-neutral-50 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#EC5200]">
                Medical Vertical Mastery
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0A0A0A] mt-2 leading-tight">
                Tailored Playbooks Across Every Healthcare Specialty
              </h2>
            </div>
            <p className="text-sm text-neutral-600 max-w-md leading-relaxed">
              An IVF center requires different messaging than an orthopedic hospital or diagnostic lab. Select your specialty below to pre-fill a tailored strategy brief.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {HEALTH_SUBCATEGORIES.map((cat, idx) => (
              <div
                key={cat.id}
                className="group rounded-3xl bg-white border border-neutral-200 hover:border-[#EC5200] p-6 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between space-y-4"
              >
                <div>
                  <span className="font-display text-xs font-bold text-[#EC5200]">
                    SPECIALTY 0{idx + 1}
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
                  onClick={() => jumpToHealthBrief('', cat.title)}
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
          SECTION 9: 4-STAGE PATIENT GROWTH PROCESS (OBSIDIAN + PURE WHITE CARDS)
      ===================================================================== */}
      <section className="py-20 bg-[#0A0A0A] text-white border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#EC5200]">
              From Local Visibility to Regional Authority
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2">
              How We Turn Healthcare Facilities Into First-Choice Destinations
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {HEALTH_MOMENTUM_STEPS.map((item) => (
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
          "Still Unsure? We'll help you unlock the right patient channels and ethical growth plan."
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
                We&rsquo;ll help you unlock the right patient channels and ethical growth plan.
              </h2>
            </div>

            <div className="lg:col-span-5 relative z-10 space-y-5 lg:pl-6">
              <p className="text-sm sm:text-lg text-white/95 font-medium leading-relaxed">
                From doctor-led educational Reels to top-3 Google Maps SEO, we build what trusted healthcare leaders need.
              </p>
              <button
                type="button"
                onClick={() => scrollToSection('health-consultation-form')}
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
          SECTION 11: INTERACTIVE HEALTH SECTOR REQUIREMENT BUILDER (LIGHT + WHITE)
          Auto-Pre-Fills Required Services Based on Healthcare Organization Stage
      ===================================================================== */}
      <section
        id="health-consultation-form"
        className="py-20 sm:py-28 bg-neutral-50 border-b border-neutral-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Pure White Healthcare Strategy Desk Summary */}
            <div className="lg:col-span-4 rounded-3xl bg-white border border-neutral-200 border-t-4 border-t-[#EC5200] p-7 shadow-lg space-y-6 lg:sticky lg:top-8">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#EC5200]">
                  M² Health Strategy Desk
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0A0A0A] mt-1 leading-tight">
                  Configure Your Healthcare Growth Plan
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 mt-2 leading-relaxed">
                  Select your hospital, clinic, or health brand&rsquo;s current stage and we auto-suggest the mandatory services needed to grow ethically.
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-neutral-200">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                    Current Organization Stage
                  </p>
                  <span className="inline-block mt-1.5 px-3 py-1 rounded-full bg-[#0A0A0A] text-white text-xs font-bold">
                    {activeStageObj.label}
                  </span>
                </div>

                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                    Healthcare Specialty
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
                    <ClipboardCheck className="w-4 h-4 text-[#EC5200] shrink-0" />
                    <span>100% Ethical, Doctor-Vetted Medical Copy</span>
                  </div>
                  <div className="flex items-center gap-2 font-bold text-[#0A0A0A]">
                    <Award className="w-4 h-4 text-[#EC5200] shrink-0" />
                    <span>Ahmedabad HQ &bull; Gujarat &amp; Pan-India Care</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Pure White Interactive Healthcare Requirement Form */}
            <div className="lg:col-span-8 rounded-3xl bg-white border border-neutral-200 shadow-xl p-6 sm:p-10">
              {formSubmitted ? (
                <div className="rounded-2xl bg-neutral-50 border border-neutral-200 border-l-4 border-l-[#EC5200] p-7 space-y-4">
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#EC5200]">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Healthcare Consultation Brief Logged</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#0A0A0A]">
                    Our Healthcare Strategists Are Preparing Your Growth Blueprint!
                  </h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">
                    Thank you, <strong>{formState.fullName || 'Doctor / Partner'}</strong>. We have received your brief for{' '}
                    <strong>{formState.brandName || 'your healthcare organization'}</strong> (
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
                        facilityScale: 'Specialty Clinic / Diagnostic Center',
                        goal: 'Increase Verified OPD Appointments & Consultations',
                        notes: ''
                      });
                    }}
                    className="px-6 py-2.5 rounded-full bg-[#EC5200] hover:bg-[#FF620F] text-white text-xs font-bold"
                  >
                    Submit Another Healthcare Brief
                  </button>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-7">
                  {/* Step 1: Select Organization Stage (Auto-Pre-Fills Mandatory Services) */}
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <label className="text-xs font-bold uppercase tracking-[0.16em] text-[#0A0A0A]">
                        1. Select Your Healthcare Organization Stage
                      </label>
                      <span className="text-[11px] font-bold text-[#EC5200] bg-orange-50 px-2.5 py-0.5 rounded-full">
                        Auto-Pre-Fills Mandatory Services
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {HEALTH_ORG_STAGES.map((st) => {
                        const active = selectedStageId === st.id;
                        return (
                          <button
                            type="button"
                            key={st.id}
                            onClick={() => handleSelectOrgStage(st)}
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

                  {/* Step 2: Select Healthcare Specialty */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-[0.16em] text-[#0A0A0A] mb-3">
                      2. Select Your Healthcare Specialty Category
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                      {HEALTH_SUBCATEGORIES.map((cat) => {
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
                      3. Mandatory Services to Grow Your Practice (Customize Anytime)
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {HEALTH_SERVICES_MATRIX.map((svc) => {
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

                  {/* Step 4: Target Patient Acquisition Channels */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-[0.16em] text-[#0A0A0A] mb-3">
                      4. Priority Patient Acquisition Channels
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {HEALTH_PATIENT_CHANNELS.map((ch) => {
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

                  {/* Step 5: Contact & Clinical Facility Context */}
                  <div className="pt-4 border-t border-neutral-200 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                          Doctor / Director Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formState.fullName}
                          onChange={(e) =>
                            setFormState({ ...formState, fullName: e.target.value })
                          }
                          placeholder="Dr. / Your full name"
                          className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm focus:outline-none focus:border-[#EC5200]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                          Hospital / Clinic / Brand Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formState.brandName}
                          onChange={(e) =>
                            setFormState({ ...formState, brandName: e.target.value })
                          }
                          placeholder="Facility or healthcare brand name"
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
                          placeholder="you@hospital.com"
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
                          City / Service Area
                        </label>
                        <input
                          type="text"
                          value={formState.city}
                          onChange={(e) => setFormState({ ...formState, city: e.target.value })}
                          placeholder="e.g. Ahmedabad, Rajkot, Surat"
                          className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm focus:outline-none focus:border-[#EC5200]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                          Organization Scale
                        </label>
                        <select
                          value={formState.facilityScale}
                          onChange={(e) =>
                            setFormState({ ...formState, facilityScale: e.target.value })
                          }
                          className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm focus:outline-none focus:border-[#EC5200]"
                        >
                          <option value="Specialty Clinic / Diagnostic Center">
                            Specialty Clinic / Diagnostic Center
                          </option>
                          <option value="Multi-Specialty / Super-Specialty Hospital">
                            Multi-Specialty / Super-Specialty Hospital
                          </option>
                          <option value="Multi-Branch Chain / Pharma / Wellness Brand">
                            Multi-Branch Chain / Pharma / Wellness Brand
                          </option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                          Primary Growth Objective
                        </label>
                        <select
                          value={formState.goal}
                          onChange={(e) => setFormState({ ...formState, goal: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm focus:outline-none focus:border-[#EC5200]"
                        >
                          <option value="Increase Verified OPD Appointments & Consultations">
                            Increase Verified OPD Appointments &amp; Consultations
                          </option>
                          <option value="Launch New Hospital, Clinic or Healthcare Brand">
                            Launch New Hospital, Clinic or Healthcare Brand
                          </option>
                          <option value="Grow High-Value Specialty Procedures & Surgeries">
                            Grow High-Value Specialty Procedures &amp; Surgeries
                          </option>
                          <option value="Build Doctor Authority, Maps Rank & Reputation">
                            Build Doctor Authority, Maps Rank &amp; Reputation
                          </option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                        Key Specialties, Departments &amp; Notes
                      </label>
                      <textarea
                        rows={3}
                        value={formState.notes}
                        onChange={(e) => setFormState({ ...formState, notes: e.target.value })}
                        placeholder="Share key treatments you want to grow, number of doctors/branches, or upcoming clinic launch dates..."
                        className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm focus:outline-none focus:border-[#EC5200]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 py-4 rounded-full bg-[#EC5200] hover:bg-[#FF620F] text-white text-sm font-bold tracking-wide transition-all shadow-lg shadow-[#EC5200]/25"
                    >
                      <Send className="w-4 h-4" />
                      <span>Send Healthcare Growth Requirement</span>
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
              Healthcare Marketing Clarity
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