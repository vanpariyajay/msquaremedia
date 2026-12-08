import { PORTFOLIO_DATA } from "../data/PORTFOLIO_DATA.js";
import { useSite } from "../context/SiteContext.jsx";

export default function FeaturedPortfolio() {
  const { navigateTo, openCaseModal } = useSite();

  return (
<section className="py-20 sm:py-28 bg-neutral-50 text-obsidian border-b border-neutral-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
                <div>
                  <span className="text-xs font-bold uppercase tracking-[0.22em] text-brand">Selected Case Studies</span>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold text-obsidian mt-2">
                    Work Engineered for Commercial Dominance
                  </h2>
                </div>
                <button onClick={() => navigateTo('portfolio')} className="px-6 py-3 rounded-full border border-neutral-300 bg-white hover:border-brand text-obsidian hover:text-brand text-xs font-bold transition-colors self-start md:self-auto">
                  View All Portfolio Work &rarr;
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
                {PORTFOLIO_DATA.slice(0, 3).map(item => (<div key={item.id} onClick={() => { openCaseModal(`${item.id}`); }} className="cursor-pointer group rounded-3xl overflow-hidden bg-white border border-neutral-200 hover:border-brand/60 hover:shadow-xl transition-all duration-300 flex flex-col">
                    <div className="relative h-56 overflow-hidden bg-obsidian">
                      <img src={item.image} onError={(event) => { if (event.currentTarget.src !== item.fallback) event.currentTarget.src = item.fallback; }} alt={`${item.title}`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/95 backdrop-blur text-obsidian text-[10px] font-bold uppercase tracking-wider shadow-sm">{item.category}</span>
                      <span className="absolute bottom-4 left-4 px-3 py-1 rounded-full bg-brand text-white text-xs font-bold">{item.metric}</span>
                    </div>
                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-neutral-400">{item.industry}</p>
                        <h3 className="font-display text-xl font-bold text-obsidian mt-1 group-hover:text-brand transition-colors">{item.title}</h3>
                        <p className="text-xs text-neutral-600 mt-2 leading-relaxed">{item.summary}</p>
                      </div>
                      <span className="inline-block mt-4 text-xs font-bold text-obsidian group-hover:text-brand">Read Case Breakdown &rarr;</span>
                    </div>
                  </div>))}
              </div>
            </div>
          </section>
  );
}
