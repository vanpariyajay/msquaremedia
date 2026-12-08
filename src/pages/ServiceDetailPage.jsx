import { SERVICES_DATA } from "../data/SERVICES_DATA.js";
import { useSite } from "../context/SiteContext.jsx";

export default function ServiceDetailPage({ slug }) {
  const { navigateTo, prefillAndContact } = useSite();

      const s = SERVICES_DATA.find(item => item.slug === slug) || SERVICES_DATA[0];
      const otherServices = SERVICES_DATA.filter(item => item.slug !== s.slug).slice(0, 3);

      
  return (
<div className="page-enter">
          {/* Upper Visual Hero */}
          <section className="relative bg-obsidian text-white py-16 sm:py-24 border-b border-neutral-800 overflow-hidden">
            <div className="pointer-events-none absolute -top-24 right-0 w-[480px] h-[480px] rounded-full bg-brand/25 blur-[130px]"></div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <button onClick={() => navigateTo('services')} className="inline-flex items-center gap-2 text-xs font-bold text-muted hover:text-brand transition-colors mb-6">
                &larr; Back to All Services
              </button>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-7 space-y-5">
                  <div className="flex items-center gap-2.5">
                    <span className="px-3 py-1 rounded-full bg-brand text-white text-[11px] font-bold uppercase tracking-wider">Pillar {s.num}</span>
                    {s.flagship ? (<span className="px-3 py-1 rounded-full bg-white text-obsidian text-[11px] font-bold uppercase tracking-wider">Flagship Main Service</span>) : null}
                  </div>
                  <h1 className="font-display text-4xl sm:text-5xl font-bold leading-tight">{s.title}</h1>
                  <p className="font-editorial italic text-xl text-orange-300">{s.tagline}</p>
                  <p className="text-base text-neutral-300 leading-relaxed max-w-2xl">{s.summary}</p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <button onClick={() => { prefillAndContact(`${s.title}`); }} className="px-7 py-3.5 rounded-full bg-brand hover:bg-brandHover text-white text-xs sm:text-sm font-bold transition-all">
                      Initiate {s.title} Brief &rarr;
                    </button>
                    <button onClick={() => navigateTo('portfolio')} className="px-7 py-3.5 rounded-full bg-white hover:bg-neutral-100 text-obsidian text-xs sm:text-sm font-bold transition-all">
                      See Related Work
                    </button>
                  </div>
                </div>
                <div className="lg:col-span-5">
                  <div className="rounded-3xl overflow-hidden border-4 border-white/15 shadow-2xl">
                    <img src={s.image} onError={(event) => { if (event.currentTarget.src !== s.fallback) event.currentTarget.src = s.fallback; }} alt={`${s.title}`} className="w-full h-72 sm:h-80 object-cover" />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Crisp Pure White Editorial Content Block */}
          <section className="py-16 sm:py-24 bg-white text-obsidian border-b border-neutral-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
              {/* Challenge vs M2 Approach (BOTH CLEAN WHITE / LIGHT RECTANGLES) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="rounded-3xl bg-neutral-50 border border-neutral-200 p-8">
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-neutral-400">The Market Challenge</span>
                  <h2 className="font-display text-2xl font-bold text-obsidian mt-2 mb-4">Why Traditional Approaches Stall</h2>
                  <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">{s.clientChallenge}</p>
                </div>
                <div className="rounded-3xl bg-white text-obsidian p-8 border-2 border-brand/50 shadow-lg">
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand">The Msquaremedia Standard</span>
                  <h2 className="font-display text-2xl font-bold text-obsidian mt-2 mb-4">How We Engineer Dominance</h2>
                  <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">{s.m2Solution}</p>
                </div>
              </div>

              {/* Key Deliverables */}
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.22em] text-brand">Scope &amp; Capabilities</span>
                <h2 className="font-display text-3xl font-bold text-obsidian mt-2 mb-8">What You Get With Our {s.title} Team</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {s.deliverables.map((d, i) => (<div key={i} className="rounded-2xl border border-neutral-200 bg-neutral-50 p-5 flex items-start gap-3.5">
                      <span className="font-display text-xs font-bold text-brand bg-brand/10 px-2.5 py-1 rounded-lg">0{i + 1}</span>
                      <p className="text-sm font-semibold text-obsidian leading-snug">{d}</p>
                    </div>))}
                </div>
              </div>

              {/* Expected Outcomes Strip (REPLACED BLACK WITH CRISP PURE WHITE RECTANGLE + ORANGE TOP BORDER) */}
              <div className="rounded-3xl bg-white text-obsidian border border-neutral-200 border-t-4 border-t-brand shadow-md p-8 sm:p-10 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                {s.outcomes.map(o => (<div key={o.metric} className="p-4">
                    <p className="font-display text-3xl sm:text-4xl font-bold text-brand">{o.metric}</p>
                    <p className="text-xs uppercase tracking-widest text-neutral-600 font-semibold mt-2">{o.label}</p>
                  </div>))}
              </div>
            </div>
          </section>

          {/* Related Services Strip (LIGHT CANVAS WITH PURE WHITE RECTANGLES) */}
          <section className="py-16 bg-neutral-50 text-obsidian border-b border-neutral-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h3 className="font-display text-2xl font-bold text-obsidian mb-6">Explore Complementary Pillars</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {otherServices.map(os => (<button key={os.slug} onClick={() => { navigateTo(`service:${os.slug}`); }} className="text-left rounded-2xl bg-white border border-neutral-200 hover:border-brand/60 hover:shadow-md p-6 transition-all">
                    <span className="text-xs font-bold text-brand">{os.num}</span>
                    <h4 className="font-display text-lg font-bold text-obsidian mt-1">{os.title}</h4>
                    <p className="text-xs text-neutral-600 mt-2 line-clamp-2">{os.summary}</p>
                  </button>))}
              </div>
            </div>
          </section>
        </div>
  );
}
