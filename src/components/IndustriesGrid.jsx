import { INDUSTRIES_DATA } from "../data/INDUSTRIES_DATA.js";
import { useSite } from "../context/SiteContext.jsx";

export default function IndustriesGrid() {
  const { navigateTo } = useSite();

  return (
<section className="py-20 sm:py-24 bg-white text-obsidian border-b border-neutral-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                <div>
                  <span className="text-xs font-bold uppercase tracking-[0.22em] text-brand">Sector Expertise</span>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold text-obsidian mt-2">Industries We Engineer For Growth</h2>
                </div>
                <button onClick={() => navigateTo('industries')} className="text-xs font-bold uppercase tracking-widest text-brand hover:text-obsidian transition-colors">
                  Explore All 5 Sectors &rarr;
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {INDUSTRIES_DATA.map(ind => (<button key={ind.slug} onClick={() => { navigateTo(`industry:${ind.slug}`); }} className="group text-left rounded-2xl bg-neutral-50 hover:bg-white border border-neutral-200 hover:border-brand/60 hover:shadow-lg p-6 transition-all duration-300 flex flex-col justify-between min-h-[200px]">
                    <div>
                      <span className="font-display text-xs font-bold text-brand">{ind.num}</span>
                      <h3 className="font-display text-lg font-bold text-obsidian mt-2 group-hover:text-brand transition-colors">{ind.title}</h3>
                      <p className="text-xs text-neutral-600 mt-2 leading-relaxed line-clamp-3">{ind.subtitle}</p>
                    </div>
                    <span className="text-[11px] font-bold text-obsidian group-hover:text-brand mt-4 inline-block">Explore Sector &rarr;</span>
                  </button>))}
              </div>
            </div>
          </section>
  );
}
