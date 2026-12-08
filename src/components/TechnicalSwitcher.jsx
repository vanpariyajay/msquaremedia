import TechPanel from "./TechPanel.jsx";
import { useSite } from "../context/SiteContext.jsx";

export default function TechnicalSwitcher() {
  const { currentTechTab, switchTechTab } = useSite();

  return (
<section className="py-20 bg-white text-obsidian border-b border-neutral-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-5 space-y-5">
                  <span className="text-xs font-bold uppercase tracking-[0.22em] text-brand">Technical Infrastructure</span>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold text-obsidian leading-tight">
                    Modern Marketing Requires Clean Data &amp; Zero Friction.
                  </h2>
                  <p className="text-sm text-neutral-600 leading-relaxed">
                    Toggle below to see how Msquaremedia protects attribution accuracy and converts high-intent buyers directly inside chat.
                  </p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    <button onClick={() => switchTechTab('capi')} id="techBtn-capi" className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all ${currentTechTab === 'capi' ? 'bg-brand text-white shadow-md shadow-brand/25' : 'bg-neutral-100 border border-neutral-200 text-neutral-600 hover:text-obsidian'}`}>
                      Signal Recovery (Meta CAPI)
                    </button>
                    <button onClick={() => switchTechTab('whatsapp')} id="techBtn-whatsapp" className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all ${currentTechTab === 'whatsapp' ? 'bg-brand text-white shadow-md shadow-brand/25' : 'bg-neutral-100 border border-neutral-200 text-neutral-600 hover:text-obsidian'}`}>
                      WhatsApp Commerce
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <div id="techTabPanel" className="rounded-3xl bg-neutral-50 border border-neutral-200 p-7 sm:p-9 shadow-sm">
                    <TechPanel tab={currentTechTab} />
                  </div>
                </div>
              </div>
            </div>
          </section>
  );
}
