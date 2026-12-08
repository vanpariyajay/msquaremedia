import { SERVICES_DATA } from "../data/SERVICES_DATA.js";
import { INDUSTRIES_DATA } from "../data/INDUSTRIES_DATA.js";
import { useSite } from "../context/SiteContext.jsx";

export default function IndustryDetailPage({ slug }) {
  const { navigateTo, prefillAndContact } = useSite();

      const ind = INDUSTRIES_DATA.find(item => item.slug === slug) || INDUSTRIES_DATA[0];
      const recServices = ind.recommendedServices
        .map(sSlug => SERVICES_DATA.find(s => s.slug === sSlug))
        .filter(Boolean);

      
  return (
<div className="page-enter">
          <section className="relative bg-obsidian text-white py-16 sm:py-24 border-b border-neutral-800 overflow-hidden">
            <div className="pointer-events-none absolute -top-24 right-0 w-[480px] h-[480px] rounded-full bg-brand/25 blur-[130px]"></div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <button onClick={() => navigateTo('industries')} className="inline-flex items-center gap-2 text-xs font-bold text-muted hover:text-brand transition-colors mb-6">
                &larr; Back to All Industries
              </button>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-7 space-y-5">
                  <span className="px-3 py-1 rounded-full bg-brand text-white text-[11px] font-bold uppercase tracking-wider">Industry Focus {ind.num}</span>
                  <h1 className="font-display text-4xl sm:text-5xl font-bold leading-tight">{ind.title}</h1>
                  <p className="text-sm sm:text-base font-semibold text-orange-300">{ind.subtitle}</p>
                  <p className="text-base text-neutral-300 leading-relaxed max-w-2xl">{ind.summary}</p>
                  <button onClick={() => { prefillAndContact(`${ind.title} Growth Strategy`); }} className="px-7 py-3.5 rounded-full bg-brand hover:bg-brandHover text-white text-xs sm:text-sm font-bold transition-all">
                    Request {ind.title} Strategy Audit &rarr;
                  </button>
                </div>
                <div className="lg:col-span-5">
                  <div className="rounded-3xl overflow-hidden border-4 border-white/15 shadow-2xl">
                    <img src={ind.image} onError={(event) => { if (event.currentTarget.src !== ind.fallback) event.currentTarget.src = ind.fallback; }} alt={`${ind.title}`} className="w-full h-72 sm:h-80 object-cover" />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Crisp Pure White Detail Grid */}
          <section className="py-16 sm:py-24 bg-white text-obsidian border-b border-neutral-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="rounded-3xl bg-neutral-50 border border-neutral-200 p-8">
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-neutral-400">Sector Friction Points</span>
                  <h2 className="font-display text-2xl font-bold text-obsidian mt-2 mb-5">Key {ind.title} Challenges</h2>
                  <ul className="space-y-4">
                    {ind.challenges.map(c => (<li key={c} className="flex items-start gap-3 text-sm text-neutral-700 leading-relaxed">
                        <span className="w-2 h-2 rounded-full bg-obsidian mt-2 shrink-0"></span>
                        <span>{c}</span>
                      </li>))}
                  </ul>
                </div>

                {/* Replaced Black Box with Pure White + Orange Accent Border */}
                <div className="rounded-3xl bg-white text-obsidian border-2 border-brand/50 shadow-lg p-8">
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand">M² Execution Blueprint</span>
                  <h2 className="font-display text-2xl font-bold text-obsidian mt-2 mb-5">How We Scale {ind.title} Brands</h2>
                  <ul className="space-y-4">
                    {ind.architecture.map(a => (<li key={a} className="flex items-start gap-3 text-sm text-neutral-700 leading-relaxed">
                        <span className="text-brand font-bold mt-0.5">&#10003;</span>
                        <span>{a}</span>
                      </li>))}
                  </ul>
                </div>
              </div>

              {/* Recommended Services for this Sector */}
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.22em] text-brand">Recommended Ecosystem</span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-obsidian mt-2 mb-6">Core Services Deployed for {ind.title}</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {recServices.map(rs => (<button key={rs.slug} onClick={() => { navigateTo(`service:${rs.slug}`); }} className="text-left rounded-2xl border border-neutral-200 bg-neutral-50 hover:bg-white hover:border-brand hover:shadow-md p-5 transition-all">
                      <span className="text-xs font-bold text-brand">{rs.num}</span>
                      <h3 className="font-display text-base font-bold text-obsidian mt-1">{rs.title}</h3>
                      <p className="text-xs text-neutral-600 mt-1.5 line-clamp-2">{rs.shortTag}</p>
                    </button>))}
                </div>
              </div>
            </div>
          </section>
        </div>
  );
}
