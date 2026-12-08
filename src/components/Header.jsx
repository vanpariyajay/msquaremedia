import { INDUSTRIES_DATA } from "../data/INDUSTRIES_DATA.js";
import { useSite } from "../context/SiteContext.jsx";

// Navigation metadata only — service content lives in individual pages.
const serviceLinks = [
  { slug: "branding", num: "01", title: "Branding", shortTag: "Flagship Pillar", flagship: true },
  { slug: "web-design", num: "02", title: "Web Design & Development", shortTag: "Conversion Tech" },
  { slug: "meme-marketing", num: "03", title: "Meme Marketing", shortTag: "Cultural Velocity" },
  { slug: "influencer-marketing", num: "04", title: "Influencer Marketing", shortTag: "Flagship Pillar", flagship: true },
  { slug: "video-creation", num: "05", title: "Video Creation", shortTag: "Motion Studio" },
  { slug: "performance-marketing", num: "06", title: "Performance Marketing", shortTag: "Paid Media & Growth" },
  { slug: "concept-shoot", num: "07", title: "Concept Shoot", shortTag: "Visual Production" },
  { slug: "social-media-management", num: "08", title: "Social Media Management", shortTag: "Social Strategy & Growth" },
];

export default function Header() {
  const { navigateTo, currentRoute, mobileOpen, toggleMobileMenu, accordions, toggleMobileAccordion } = useSite();

  return (
<header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-neutral-200 shadow-sm">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between h-20 gap-4">

        {/* Msquaremedia Geometric M² Logo (Crisp Black Mark on Pure White + Signature Brand Orange 2) */}
        <button onClick={() => navigateTo('home')} className="flex items-center gap-3 text-left group focus:outline-none shrink-0" aria-label="Msquaremedia Home">
          <svg className="w-11 h-11 shrink-0" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Msquaremedia M2 Logo">
            {/* Geometric M Block */}
            <path d="M12 22H48L60 36L72 22H100V108H76L60 92L44 108H12V22Z" fill="#0A0A0A" className="transition-colors duration-300 group-hover:fill-neutral-800" />
            {/* Vertical 'Media' Typography inside Right Stem */}
            <text x="92" y="100" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontWeight="800" fontSize="13" letterSpacing="1.2" transform="rotate(-90 92 100)">Media</text>
            {/* Signature Orange Superscript 2 Square */}
            <rect x="96" y="8" width="20" height="20" rx="2" fill="#EC5200" />
            <text x="106" y="23" textAnchor="middle" fill="#FFFFFF" fontFamily="Space Grotesk, sans-serif" fontWeight="700" fontSize="14">2</text>
          </svg>
          <div className="leading-tight">
            <span className="block font-display text-base sm:text-lg font-bold tracking-wider uppercase text-obsidian">Msquaremedia</span>
            <span className="block text-[10px] font-bold tracking-[0.2em] uppercase text-brand">Growth &amp; Commerce</span>
          </div>
        </button>

        {/* Desktop Synchronized 8-Item Navigation */}
        <nav className="hidden xl:flex items-center gap-1" aria-label="Primary Navigation">
          {/* 1. Home */}
          <button onClick={() => navigateTo('home')} data-nav="home" className={`nav-item px-3 py-2 rounded-lg text-xs font-semibold tracking-wide  hover:text-obsidian hover:bg-neutral-100 transition-all ${currentRoute === "home" ? "text-brand bg-orange-50 border border-brand/40" : "text-neutral-600"}`}>
            Home
          </button>

          {/* 2. Services (Crisp White Hover Dropdown for all 8 Services) */}
          <div className="relative nav-dropdown-group">
            <button onClick={() => navigateTo('services')} data-nav="services" className={`nav-item px-3 py-2 rounded-lg text-xs font-semibold tracking-wide  hover:text-obsidian hover:bg-neutral-100 transition-all inline-flex items-center gap-1 ${currentRoute === "services" || currentRoute.startsWith("service:") ? "text-brand bg-orange-50 border border-brand/40" : "text-neutral-600"}`}>
              <span>Services</span>
              <svg className="w-3.5 h-3.5 opacity-70" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"/></svg>
            </button>
            <div className="nav-dropdown-menu absolute left-0 top-full pt-3 w-[560px] z-50">
              <div className="rounded-2xl bg-white border border-neutral-200 shadow-2xl p-5">
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-neutral-200">
                  <span className="text-[11px] uppercase tracking-[0.2em] font-bold text-brand">Core Service Verticals</span>
                  <button onClick={() => navigateTo('services')} className="text-[11px] text-neutral-500 hover:text-brand font-semibold transition-colors">View All Services &rarr;</button>
                </div>
                <div className="grid grid-cols-2 gap-2" id="desktopServicesDropdown">{serviceLinks.map(s => (<button key={s.slug} onClick={() => { navigateTo(`service:${s.slug}`); }} className="group text-left p-3 rounded-xl hover:bg-neutral-50 border border-transparent hover:border-neutral-200 transition-all flex items-start gap-3">
            <span className={`font-display text-xs font-bold ${s.flagship ? 'text-brand' : 'text-neutral-400 group-hover:text-brand'} mt-0.5`}>{s.num}</span>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-bold text-obsidian group-hover:text-brand transition-colors truncate">{s.title}</span>
                {s.flagship ? (<span className="px-1.5 py-0.5 rounded bg-brand/15 text-brand text-[9px] font-bold uppercase">Main</span>) : null}
              </div>
              <span className="block text-[11px] text-neutral-500 truncate mt-0.5">{s.shortTag}</span>
            </div>
          </button>))}</div>
              </div>
            </div>
          </div>

          {/* 3. Industries (Crisp White Hover Dropdown for all 5 Industries) */}
          <div className="relative nav-dropdown-group">
            <button onClick={() => navigateTo('industries')} data-nav="industries" className={`nav-item px-3 py-2 rounded-lg text-xs font-semibold tracking-wide  hover:text-obsidian hover:bg-neutral-100 transition-all inline-flex items-center gap-1 ${currentRoute === "industries" || currentRoute.startsWith("industry:") ? "text-brand bg-orange-50 border border-brand/40" : "text-neutral-600"}`}>
              <span>Industries</span>
              <svg className="w-3.5 h-3.5 opacity-70" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"/></svg>
            </button>
            <div className="nav-dropdown-menu absolute left-0 top-full pt-3 w-80 z-50">
              <div className="rounded-2xl bg-white border border-neutral-200 shadow-2xl p-4">
                <div className="flex items-center justify-between pb-3 mb-2 border-b border-neutral-200">
                  <span className="text-[11px] uppercase tracking-[0.2em] font-bold text-brand">Sector Expertise</span>
                  <button onClick={() => navigateTo('industries')} className="text-[11px] text-neutral-500 hover:text-brand font-semibold transition-colors">All Sectors &rarr;</button>
                </div>
                <div className="space-y-1" id="desktopIndustriesDropdown">{INDUSTRIES_DATA.map(ind => (<button key={ind.slug} onClick={() => { navigateTo(`industry:${ind.slug}`); }} className="group w-full text-left p-2.5 rounded-xl hover:bg-neutral-50 border border-transparent hover:border-neutral-200 transition-all flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="font-display text-xs font-bold text-neutral-400 group-hover:text-brand">{ind.num}</span>
              <span className="text-xs font-bold text-obsidian group-hover:text-brand transition-colors">{ind.title}</span>
            </div>
            <span className="text-[11px] text-neutral-400 group-hover:text-brand">&rarr;</span>
          </button>))}</div>
              </div>
            </div>
          </div>

          {/* 4. AI Generation */}
          <button onClick={() => navigateTo('ai-generation')} data-nav="ai-generation" className={`nav-item px-3 py-2 rounded-lg text-xs font-semibold tracking-wide  hover:text-obsidian hover:bg-neutral-100 transition-all ${currentRoute === "ai-generation" ? "text-brand bg-orange-50 border border-brand/40" : "text-neutral-600"}`}>
            AI Generation
          </button>

          {/* 5. Portfolio */}
          <button onClick={() => navigateTo('portfolio')} data-nav="portfolio" className={`nav-item px-3 py-2 rounded-lg text-xs font-semibold tracking-wide  hover:text-obsidian hover:bg-neutral-100 transition-all ${currentRoute === "portfolio" ? "text-brand bg-orange-50 border border-brand/40" : "text-neutral-600"}`}>
            Portfolio
          </button>

          {/* 6. About Us */}
          <button onClick={() => navigateTo('about')} data-nav="about" className={`nav-item px-3 py-2 rounded-lg text-xs font-semibold tracking-wide  hover:text-obsidian hover:bg-neutral-100 transition-all ${currentRoute === "about" ? "text-brand bg-orange-50 border border-brand/40" : "text-neutral-600"}`}>
            About Us
          </button>

          {/* 7. Blogs */}
          <button onClick={() => navigateTo('blogs')} data-nav="blogs" className={`nav-item px-3 py-2 rounded-lg text-xs font-semibold tracking-wide  hover:text-obsidian hover:bg-neutral-100 transition-all ${currentRoute === "blogs" ? "text-brand bg-orange-50 border border-brand/40" : "text-neutral-600"}`}>
            Blogs
          </button>

          {/* 8. Contact Us */}
          <button onClick={() => navigateTo('contact')} data-nav="contact" className="ml-2 px-5 py-2.5 rounded-full bg-brand hover:bg-brandHover text-white text-xs font-bold tracking-wide transition-all shadow-lg shadow-brand/25">
            Contact Us
          </button>
        </nav>

        {/* Mobile Menu Toggle */}
        <button onClick={() => toggleMobileMenu()} className="xl:hidden p-2.5 rounded-xl border border-neutral-200 bg-neutral-50 text-obsidian hover:border-brand transition-colors" aria-label="Toggle Menu">
          <svg id="mobileMenuIconOpen" className={`w-6 h-6 ${!mobileOpen ? "" : "hidden"}`} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16"/></svg>
          <svg id="mobileMenuIconClose" className={`w-6 h-6 ${mobileOpen ? "" : "hidden"}`} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
        </button>
      </div>
    </div>

    {/* Mobile Navigation Overlay (Pure White Theme) */}
    <div id="mobileMenu" className={`xl:bg-white border-t border-neutral-200 max-h-[82vh] overflow-y-auto shadow-xl ${mobileOpen ? "" : "hidden"}`}>
      <div className="px-4 py-5 space-y-2">
        <button onClick={() => navigateTo('home')} className="w-full text-left px-4 py-3 rounded-xl text-sm font-semibold text-obsidian hover:bg-neutral-100">Home</button>

        {/* Mobile Services Accordion */}
        <div className="rounded-xl bg-neutral-50 border border-neutral-200 overflow-hidden">
          <button onClick={() => toggleMobileAccordion('mobileServicesList')} className="w-full flex items-center justify-between px-4 py-3 text-sm font-semibold text-obsidian">
            <span>Services</span>
            <span className="text-brand text-xs font-bold">+ 8 Pillars</span>
          </button>
          <div id="mobileServicesList" className={`px-3 pb-3 space-y-1 border-t border-neutral-200 pt-2 ${accordions.mobileServicesList ? "" : "hidden"}`}>
          <button onClick={() => navigateTo('services')} className="w-full text-left px-3 py-2 rounded-lg text-xs font-bold text-brand hover:bg-white">All Services Overview &rarr;</button>
          {serviceLinks.map(s => (<button key={s.slug} onClick={() => { navigateTo(`service:${s.slug}`); }} className="w-full text-left px-3 py-2 rounded-lg text-xs font-medium text-neutral-700 hover:text-brand hover:bg-white flex items-center justify-between">
              <span>{s.num}. {s.title}</span>
              {s.flagship ? (<span className="text-[9px] uppercase font-bold text-brand">Main</span>) : null}
            </button>))}
        </div>
        </div>

        {/* Mobile Industries Accordion */}
        <div className="rounded-xl bg-neutral-50 border border-neutral-200 overflow-hidden">
          <button onClick={() => toggleMobileAccordion('mobileIndustriesList')} className="w-full flex items-center justify-between px-4 py-3 text-sm font-semibold text-obsidian">
            <span>Industries</span>
            <span className="text-brand text-xs font-bold">+ 5 Sectors</span>
          </button>
          <div id="mobileIndustriesList" className={`px-3 pb-3 space-y-1 border-t border-neutral-200 pt-2 ${accordions.mobileIndustriesList ? "" : "hidden"}`}>
          <button onClick={() => navigateTo('industries')} className="w-full text-left px-3 py-2 rounded-lg text-xs font-bold text-brand hover:bg-white">All Industries Overview &rarr;</button>
          {INDUSTRIES_DATA.map(ind => (<button key={ind.slug} onClick={() => { navigateTo(`industry:${ind.slug}`); }} className="w-full text-left px-3 py-2 rounded-lg text-xs font-medium text-neutral-700 hover:text-brand hover:bg-white">
              {ind.num}. {ind.title}
            </button>))}
        </div>
        </div>

        <button onClick={() => navigateTo('ai-generation')} className="w-full text-left px-4 py-3 rounded-xl text-sm font-semibold text-obsidian hover:bg-neutral-100">AI Generation</button>
        <button onClick={() => navigateTo('portfolio')} className="w-full text-left px-4 py-3 rounded-xl text-sm font-semibold text-obsidian hover:bg-neutral-100">Portfolio</button>
        <button onClick={() => navigateTo('about')} className="w-full text-left px-4 py-3 rounded-xl text-sm font-semibold text-obsidian hover:bg-neutral-100">About Us</button>
        <button onClick={() => navigateTo('blogs')} className="w-full text-left px-4 py-3 rounded-xl text-sm font-semibold text-obsidian hover:bg-neutral-100">Blogs</button>
        <button onClick={() => navigateTo('contact')} className="w-full text-center px-4 py-3.5 rounded-xl text-sm font-bold bg-brand text-white mt-2">Contact Us</button>
      </div>
    </div>
  </header>
  );
}
