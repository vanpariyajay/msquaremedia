import { PORTFOLIO_DATA } from "../data/PORTFOLIO_DATA.js";
import { categories } from "../data/categories.js";
import { useSite } from "../context/SiteContext.jsx";

export default function PortfolioPage() {
  const { currentWorkFilter, setWorkFilter, openCaseModal } = useSite();

      const filteredItems = currentWorkFilter === 'All'
        ? PORTFOLIO_DATA
        : PORTFOLIO_DATA.filter(item => item.category === currentWorkFilter);

      
  return (
<div className="page-enter">
          <section className="relative bg-obsidian text-white py-16 sm:py-24 border-b border-neutral-800 overflow-hidden">
            <div className="pointer-events-none absolute -top-20 right-0 w-96 h-96 rounded-full bg-brand/25 blur-[120px]"></div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-brand">Selected Case Studies</span>
              <h1 className="font-display text-4xl sm:text-5xl font-bold mt-3 max-w-3xl leading-tight">
                Proof Over Promises. Work Built to Command Market Share.
              </h1>
              <p className="text-base text-muted mt-4 max-w-2xl leading-relaxed">
                Filter our case architecture by pillar and click any project to inspect the strategy, creative execution, and commercial results.
              </p>

              {/* Filter Bar */}
              <div className="flex flex-wrap gap-2 mt-8">
                {categories.map(cat => (<button key={cat} onClick={() => { setWorkFilter(`${cat}`); }} className={`px-5 py-2.5 rounded-full text-xs font-semibold transition-all ${currentWorkFilter === cat ? 'bg-brand text-white' : 'bg-white text-obsidian hover:bg-neutral-100'}`}>
                    {cat}
                  </button>))}
              </div>
            </div>
          </section>

          <section className="py-16 sm:py-24 bg-neutral-50 text-obsidian">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {filteredItems.map(item => (<div key={item.id} onClick={() => { openCaseModal(`${item.id}`); }} className="cursor-pointer group rounded-3xl overflow-hidden bg-white border border-neutral-200 hover:border-brand/60 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col">
                    <div className="relative h-60 overflow-hidden bg-obsidian">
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
                      <span className="inline-block mt-4 text-xs font-bold text-obsidian group-hover:text-brand">Open Full Breakdown &rarr;</span>
                    </div>
                  </div>))}
              </div>
            </div>
          </section>
        </div>
  );
}
