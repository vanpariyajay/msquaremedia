import { philosophySteps } from "../data/philosophySteps.js";
import { useSite } from "../context/SiteContext.jsx";

export default function Philosophy() {
  const { navigateTo } = useSite();

  return (
<section className="py-20 sm:py-28 bg-obsidian text-white border-b border-neutral-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
                  <span className="text-xs font-bold uppercase tracking-[0.22em] text-brand">Why Brands Choose M&sup2;</span>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold leading-tight">
                    We Don&rsquo;t Just Buy Attention. We Engineer Market Share.
                  </h2>
                  <p className="text-sm sm:text-base text-muted leading-relaxed">
                    The era of fragmented vendors and vanity likes is over. Msquaremedia operates as the fiduciary of your commercial growth—synchronizing creative craft with measurable business outcomes.
                  </p>
                  <button onClick={() => navigateTo('about')} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-obsidian hover:bg-brand hover:text-white text-xs font-bold transition-colors pt-2">
                    Discover Our Story &rarr;
                  </button>
                </div>
                <div className="lg:col-span-7 space-y-4">
                  {philosophySteps.map(step => (<div key={step.num} className="group rounded-2xl border border-neutral-200 bg-white text-obsidian p-6 hover:border-brand shadow-lg transition-all duration-300 flex gap-5 items-start">
                      <span className="font-display text-2xl font-bold text-brand shrink-0">{step.num}</span>
                      <div>
                        <h3 className="font-display text-lg font-bold text-obsidian">{step.title}</h3>
                        <p className="text-sm text-neutral-600 mt-1.5 leading-relaxed">{step.desc}</p>
                      </div>
                    </div>))}
                </div>
              </div>
            </div>
          </section>
  );
}
