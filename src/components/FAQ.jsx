import { FAQ_DATA } from "../data/FAQ_DATA.js";
import { useSite } from "../context/SiteContext.jsx";

export default function FAQ() {
  const { toggleFaq, faqOpen } = useSite();

  return (
<section className="py-20 sm:py-24 bg-neutral-50 text-obsidian border-b border-neutral-200">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12">
                <span className="text-xs font-bold uppercase tracking-[0.22em] text-brand">Clarity First</span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-obsidian mt-2">Frequently Asked Questions</h2>
              </div>
              <div className="space-y-3">
                {FAQ_DATA.map((item, idx) => (<div key={idx} className="rounded-2xl border border-neutral-200 bg-white overflow-hidden shadow-sm">
                    <button onClick={() => toggleFaq(idx)} className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left font-display font-bold text-sm sm:text-base text-obsidian hover:text-brand transition-colors">
                      <span>{item.q}</span>
                      <span id={`faqIcon-${idx}`} className="text-brand text-xl leading-none shrink-0">{faqOpen[idx] ? "−" : "+"}</span>
                    </button>
                    <div id={`faqAnswer-${idx}`} className={`${faqOpen[idx] ? "" : "hidden"} px-5 sm:px-6 pb-5 sm:pb-6 text-sm text-neutral-600 leading-relaxed border-t border-neutral-200/70 pt-4`}>
                      {item.a}
                    </div>
                  </div>))}
              </div>
            </div>
          </section>
  );
}
