import { useSite } from "../context/SiteContext.jsx";

export default function Hero() {
  const { navigateTo } = useSite();

  return (
<section className="relative overflow-hidden bg-obsidian border-b border-neutral-800">
            {/* Signature Brand Orange Ambient Glow */}
            <div className="pointer-events-none absolute -top-24 right-0 w-[560px] h-[560px] rounded-full bg-brand/25 blur-[130px]"></div>
            <div className="pointer-events-none absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand via-orange-400 to-brand"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28 relative z-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                {/* Left Copy */}
                <div className="lg:col-span-7 space-y-6">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-brand/40 bg-brand/15 text-brand text-[11px] font-bold uppercase tracking-[0.18em]">
                    <span className="w-2 h-2 rounded-full bg-brand"></span>
                    Creative Growth &amp; Commerce Ecosystem
                  </div>

                  <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.06]">
                    Stop Competing.<br />
                    Start <span className="text-brand">Dominating.</span>
                  </h1>

                  <p className="text-base sm:text-lg text-neutral-300 max-w-2xl leading-relaxed">
                    Msquaremedia (M&sup2;) is a full-stack digital marketing, <strong className="text-white">Influencer Marketing</strong>, and <strong className="text-white">Branding Design</strong> agency headquartered in Ahmedabad. We abandon vanity metrics to build unmistakable brands and scalable revenue engines.
                  </p>

                  <div className="flex flex-wrap gap-3.5 pt-2">
                    <button onClick={() => navigateTo('contact')} className="px-7 py-3.5 rounded-full bg-brand hover:bg-brandHover text-white text-xs sm:text-sm font-bold tracking-wide transition-all shadow-lg shadow-brand/30">
                      Book Strategy Audit &rarr;
                    </button>
                    <button onClick={() => navigateTo('portfolio')} className="px-7 py-3.5 rounded-full bg-white hover:bg-neutral-100 text-obsidian text-xs sm:text-sm font-bold tracking-wide transition-all">
                      Explore Selected Work
                    </button>
                  </div>

                  {/* Quick Trust Indicators */}
                  <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10 max-w-xl">
                    <div>
                      <p className="font-display text-2xl sm:text-3xl font-bold text-white">360&deg;</p>
                      <p className="text-[11px] uppercase tracking-wider text-muted mt-0.5">Growth Ecosystem</p>
                    </div>
                    <div>
                      <p className="font-display text-2xl sm:text-3xl font-bold text-brand">8 Pillars</p>
                      <p className="text-[11px] uppercase tracking-wider text-muted mt-0.5">Specialized Teams</p>
                    </div>
                    <div>
                      <p className="font-display text-2xl sm:text-3xl font-bold text-white">AI + Studio</p>
                      <p className="text-[11px] uppercase tracking-wider text-muted mt-0.5">Creative Velocity</p>
                    </div>
                  </div>
                </div>

                {/* Right Signature Orbit & Ecosystem Card (REPLACED DARK RECTANGLE WITH CRISP PURE WHITE) */}
                <div className="lg:col-span-5">
                  <div className="relative rounded-3xl bg-white text-obsidian border border-neutral-200 p-7 sm:p-8 shadow-2xl">
                    {/* Rotating M2 Orbit Badge */}
                    <div className="flex items-center justify-between mb-6 pb-6 border-b border-neutral-200">
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.2em] text-brand font-bold">M² Revenue Architecture</p>
                        <h2 className="font-display text-xl font-bold text-obsidian mt-1">Art Meets Performance</h2>
                      </div>
                      <div className="relative w-16 h-16 flex items-center justify-center shrink-0">
                        <svg className="w-16 h-16 animate-spin-slow text-brand" viewBox="0 0 100 100">
                          <circle cx="50" cy="50" r="44" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 6" />
                        </svg>
                        <span className="absolute font-display text-base font-bold text-obsidian">M<sup className="text-brand">2</sup></span>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <button onClick={() => navigateTo('service:influencer-marketing')} className="w-full flex items-center justify-between p-3.5 rounded-2xl bg-orange-50 border border-brand/35 hover:bg-orange-100/80 transition-all text-left">
                        <div>
                          <span className="text-[10px] uppercase tracking-widest text-brand font-bold block">Flagship 01</span>
                          <span className="text-sm font-bold text-obsidian">Influencer Marketing</span>
                        </div>
                        <span className="text-brand font-bold text-sm">&rarr;</span>
                      </button>

                      <button onClick={() => navigateTo('service:branding')} className="w-full flex items-center justify-between p-3.5 rounded-2xl bg-orange-50 border border-brand/35 hover:bg-orange-100/80 transition-all text-left">
                        <div>
                          <span className="text-[10px] uppercase tracking-widest text-brand font-bold block">Flagship 02</span>
                          <span className="text-sm font-bold text-obsidian">Branding Design</span>
                        </div>
                        <span className="text-brand font-bold text-sm">&rarr;</span>
                      </button>

                      <div className="grid grid-cols-2 gap-2.5 pt-1">
                        <button onClick={() => navigateTo('service:web-design')} className="p-3 rounded-xl bg-neutral-50 border border-neutral-200 hover:border-brand text-left transition-all">
                          <span className="text-xs font-bold text-obsidian block">Web &amp; E-Com</span>
                          <span className="text-[10px] text-neutral-500">CRO Storefronts</span>
                        </button>
                        <button onClick={() => navigateTo('ai-generation')} className="p-3 rounded-xl bg-neutral-50 border border-neutral-200 hover:border-brand text-left transition-all">
                          <span className="text-xs font-bold text-obsidian block">AI Generation</span>
                          <span className="text-[10px] text-neutral-500">Visual Synthesis</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
  );
}
