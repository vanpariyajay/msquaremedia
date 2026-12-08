import { processSteps } from "../data/processSteps.js";

export default function Process() {


  return (
<section className="py-20 bg-obsidian text-white border-b border-neutral-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-2xl mb-12">
                <span className="text-xs font-bold uppercase tracking-[0.22em] text-brand">Execution Blueprint</span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2">From Discovery Audit to Category Dominance</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {processSteps.map(p => (<div key={p.step} className="rounded-2xl bg-white text-obsidian border border-neutral-200 border-t-4 border-t-brand p-5 shadow-lg">
                    <span className="font-display text-xs font-bold text-brand">STEP {p.step}</span>
                    <h3 className="font-display text-base font-bold text-obsidian mt-2">{p.title}</h3>
                    <p className="text-xs text-neutral-600 mt-2 leading-relaxed">{p.desc}</p>
                  </div>))}
              </div>
            </div>
          </section>
  );
}
