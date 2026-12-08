import { SERVICES_DATA } from "../data/SERVICES_DATA.js";
import { useSite } from "../context/SiteContext.jsx";

export default function ServicesGrid() {
  const { navigateTo } = useSite();

  return (
<section className="py-20 sm:py-28 bg-neutral-50 text-obsidian border-b border-neutral-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
                <div>
                  <span className="text-xs font-bold uppercase tracking-[0.22em] text-brand">360&deg; Service Ecosystem</span>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold text-obsidian mt-2">
                    Eight Specialized Growth Verticals
                  </h2>
                </div>
                <button onClick={() => navigateTo('services')} className="px-6 py-3 rounded-full bg-obsidian hover:bg-brand text-white text-xs font-bold transition-colors self-start md:self-auto">
                  Explore Full Services Suite &rarr;
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {SERVICES_DATA.map(s => (<button key={s.slug} onClick={() => { navigateTo(`service:${s.slug}`); }} className={`group text-left rounded-2xl p-6 transition-all duration-300 flex flex-col justify-between bg-white border ${s.flagship ? 'border-brand/60 shadow-md hover:shadow-xl' : 'border-neutral-200 hover:border-brand/60 shadow-sm hover:shadow-md'}`}>
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className={`font-display text-xs font-bold ${s.flagship ? 'text-brand' : 'text-neutral-400 group-hover:text-brand'} `}>{s.num}</span>
                        {s.flagship ? (<span className="px-2 py-0.5 rounded-full bg-brand text-white text-[10px] font-bold uppercase tracking-wider">Main</span>) : (<span className="text-xs text-neutral-400 group-hover:text-brand transition-transform group-hover:translate-x-1">&rarr;</span>)}
                      </div>
                      <h3 className="font-display text-lg font-bold text-obsidian group-hover:text-brand transition-colors">{s.title}</h3>
                      <p className="text-xs text-neutral-600 mt-2 leading-relaxed line-clamp-3">{s.summary}</p>
                    </div>
                    <span className="inline-block mt-5 text-[11px] font-bold uppercase tracking-wider text-obsidian group-hover:text-brand">View Pillar &rarr;</span>
                  </button>))}
              </div>
            </div>
          </section>
  );
}
