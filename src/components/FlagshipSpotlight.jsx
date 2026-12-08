import { SERVICES_DATA } from "../data/SERVICES_DATA.js";
import { useSite } from "../context/SiteContext.jsx";

export default function FlagshipSpotlight() {
  const { navigateTo, prefillAndContact } = useSite();

      const influencer = SERVICES_DATA.find(s => s.slug === 'influencer-marketing');
      const branding = SERVICES_DATA.find(s => s.slug === 'branding');
      const socialMedia = SERVICES_DATA.find(s => s.slug === 'social media strategy & growth')

      
  return (
<section className="py-20 sm:py-28 bg-white text-obsidian border-b border-neutral-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
                <div className="max-w-2xl">
                  <span className="inline-block text-xs font-bold uppercase tracking-[0.22em] text-brand mb-3">Our Two Flagship Pillars</span>
                  <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-obsidian leading-tight">
                    Where Creator Advocacy Meets Unmistakable Brand Design.
                  </h2>
                </div>
                <p className="text-sm sm:text-base text-neutral-600 max-w-md leading-relaxed">
                  We lead with the two highest-leverage growth catalysts in modern commerce: building iconic <strong className="text-obsidian">Branding Design</strong> and scaling trusted <strong className="text-obsidian">Influencer Marketing</strong>.
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Flagship 01: Influencer Marketing (Pure White Elevated Card) */}
                <div className="group rounded-3xl bg-white border border-neutral-200 hover:border-brand/60 overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col">
                  <div className="relative h-64 sm:h-72 overflow-hidden bg-obsidian">
                    <img src={influencer.image} onError={(event) => { if (event.currentTarget.src !== influencer.fallback) event.currentTarget.src = influencer.fallback; }} alt="Influencer Marketing by Msquaremedia" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                    <div className="absolute top-5 left-5 flex items-center gap-2">
                      <span className="px-3 py-1 rounded-full bg-brand text-white text-[11px] font-bold uppercase tracking-wider">Main Pillar 01</span>
                    </div>
                    <div className="absolute bottom-5 left-5 right-5 text-white">
                      <p className="text-[11px] uppercase tracking-[0.18em] text-orange-300 font-bold">Creator Economy &amp; Social Proof</p>
                      <h3 className="font-display text-2xl sm:text-3xl font-bold mt-1">Influencer Marketing</h3>
                    </div>
                  </div>
                  <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                    <div className="space-y-4">
                      <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                        {influencer.summary}
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                        {influencer.deliverables.slice(0, 4).map(item => (<div key={item} className="flex items-start gap-2 text-xs font-medium text-neutral-800">
                            <span className="text-brand font-bold mt-0.5">&#10003;</span>
                            <span>{item}</span>
                          </div>))}
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-3 pt-4 border-t border-neutral-200">
                      <button onClick={() => navigateTo('service:influencer-marketing')} className="px-5 py-2.5 rounded-full bg-brand hover:bg-brandHover text-white text-xs font-bold transition-colors">
                        Explore Influencer Marketing &rarr;
                      </button>
                      <button onClick={() => prefillAndContact('Influencer Marketing Campaign')} className="px-5 py-2.5 rounded-full border border-neutral-300 hover:border-brand text-obsidian hover:text-brand text-xs font-bold transition-colors">
                        Launch Creator Campaign
                      </button>
                    </div>
                  </div>
                </div>

                {/* Flagship 02: Branding Design (Pure White Elevated Card) */}
                <div className="group rounded-3xl bg-white border border-neutral-200 hover:border-brand/60 overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col">
                  <div className="relative h-64 sm:h-72 overflow-hidden bg-obsidian">
                    <img src={branding.image} onError={(event) => { if (event.currentTarget.src !== branding.fallback) event.currentTarget.src = branding.fallback; }} alt="Branding Design by Msquaremedia" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                    <div className="absolute top-5 left-5 flex items-center gap-2">
                      <span className="px-3 py-1 rounded-full bg-brand text-white text-[11px] font-bold uppercase tracking-wider">Main Pillar 02</span>
                    </div>
                    <div className="absolute bottom-5 left-5 right-5 text-white">
                      <p className="text-[11px] uppercase tracking-[0.18em] text-orange-300 font-bold">Visual Identity &amp; Positioning</p>
                      <h3 className="font-display text-2xl sm:text-3xl font-bold mt-1">Branding Design</h3>
                    </div>
                  </div>
                  <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                    <div className="space-y-4">
                      <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                        {branding.summary}
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                        {branding.deliverables.slice(0, 4).map(item => (<div key={item} className="flex items-start gap-2 text-xs font-medium text-neutral-800">
                            <span className="text-brand font-bold mt-0.5">&#10003;</span>
                            <span>{item}</span>
                          </div>))}
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-3 pt-4 border-t border-neutral-200">
                      <button onClick={() => navigateTo('service:branding')} className="px-5 py-2.5 rounded-full bg-brand hover:bg-brandHover text-white text-xs font-bold transition-colors">
                        Explore Branding Design &rarr;
                      </button>
                      <button onClick={() => prefillAndContact('Branding Design & Identity System')} className="px-5 py-2.5 rounded-full border border-neutral-300 hover:border-brand text-obsidian hover:text-brand text-xs font-bold transition-colors">
                        Build Your Brand DNA
                      </button>
                    </div>
                  </div>
                </div>

                {/* Flagship 03: Branding Design (Pure White Elevated Card) */}
                <div className="group rounded-3xl bg-white border border-neutral-200 hover:border-brand/60 overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col">
                  <div className="relative h-64 sm:h-72 overflow-hidden bg-obsidian">
                    <img src={socialMedia.image} onError={(event) => { if (event.currentTarget.src !== socialMedia.fallback) event.currentTarget.src = socialMedia.fallback; }} alt="Branding Design by Msquaremedia" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                    <div className="absolute top-5 left-5 flex items-center gap-2">
                      <span className="px-3 py-1 rounded-full bg-brand text-white text-[11px] font-bold uppercase tracking-wider">Main Pillar 03</span>
                    </div>
                    <div className="absolute bottom-5 left-5 right-5 text-white">
                      <p className="text-[11px] uppercase tracking-[0.18em] text-orange-300 font-bold">Social Media Management</p>
                      <h3 className="font-display text-2xl sm:text-3xl font-bold mt-1">Social Media Strategy</h3>
                    </div>
                  </div>
                  <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                    <div className="space-y-4">
                      <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                        {socialMedia.summary}
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                        {socialMedia.deliverables.slice(0, 4).map(item => (<div key={item} className="flex items-start gap-2 text-xs font-medium text-neutral-800">
                            <span className="text-brand font-bold mt-0.5">&#10003;</span>
                            <span>{item}</span>
                          </div>))}
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-3 pt-4 border-t border-neutral-200">
                      <button onClick={() => navigateTo('service:branding')} className="px-5 py-2.5 rounded-full bg-brand hover:bg-brandHover text-white text-xs font-bold transition-colors">
                        Explore Social Media &rarr;
                      </button>
                      <button onClick={() => prefillAndContact('Branding Design & Identity System')} className="px-5 py-2.5 rounded-full border border-neutral-300 hover:border-brand text-obsidian hover:text-brand text-xs font-bold transition-colors">
                        Grow Your Brand Online
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
  );
}
