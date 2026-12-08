import { useSite } from "../context/SiteContext.jsx";

export default function FinalCTA() {
  const { navigateTo } = useSite();

  return (
<section className="py-20 bg-white text-obsidian">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="rounded-3xl bg-gradient-to-br from-brand to-orange-700 p-8 sm:p-14 text-center space-y-6 shadow-2xl">
                <p className="text-xs uppercase tracking-[0.25em] font-bold text-white/90">Ready to Scale?</p>
                <h2 className="font-display text-3xl sm:text-5xl font-bold text-white max-w-3xl mx-auto leading-tight">
                  Let&rsquo;s Build Your Brand Identity &amp; Creator Growth Blueprint.
                </h2>
                <p className="text-sm sm:text-base text-white/90 max-w-xl mx-auto">
                  Connect with our strategy desk in Ahmedabad for a tailored audit of your brand presence, creator opportunities, and digital funnel.
                </p>
                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <button onClick={() => navigateTo('contact')} className="px-8 py-3.5 rounded-full bg-white hover:bg-neutral-100 text-obsidian text-xs sm:text-sm font-bold tracking-wide transition-all shadow-lg">
                    Schedule Consultation &rarr;
                  </button>
                  <button onClick={() => navigateTo('blogs')} className="px-8 py-3.5 rounded-full bg-white/15 hover:bg-white/25 text-white text-xs sm:text-sm font-bold tracking-wide transition-all">
                    Read Growth Playbooks
                  </button>
                </div>
              </div>
            </div>
          </section>
  );
}
