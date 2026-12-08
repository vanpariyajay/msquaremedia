import { useSite } from "../context/SiteContext.jsx";

export default function ContactPage() {
  const { prefilledSubject, handleContactSubmit, contactSuccess } = useSite();

      
  return (
<div className="page-enter">
          <section className="relative bg-obsidian text-white py-16 sm:py-20 border-b border-neutral-800 overflow-hidden">
            <div className="pointer-events-none absolute -top-20 right-0 w-96 h-96 rounded-full bg-brand/25 blur-[130px]"></div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-brand">Initiate Your Blueprint</span>
              <h1 className="font-display text-4xl sm:text-5xl font-bold mt-3 max-w-3xl leading-tight">
                Let&rsquo;s Engineer Your Brand&rsquo;s Next Growth Chapter.
              </h1>
              <p className="text-base text-muted mt-4 max-w-2xl leading-relaxed">
                Share your goals below. Our strategy team in Ahmedabad will review your brand footprint and schedule a focused consultation call.
              </p>
            </div>
          </section>

          <section className="py-16 sm:py-24 bg-neutral-50 text-obsidian">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
              {/* Left Pure White Contact Card with Brand Orange Top Bar */}
              <div className="lg:col-span-5 rounded-3xl bg-white text-obsidian p-8 sm:p-10 flex flex-col justify-between space-y-8 border border-neutral-200 border-t-4 border-t-brand shadow-lg">
                <div className="space-y-4">
                  <span className="inline-block px-3 py-1 rounded-full bg-brand text-white text-[10px] font-bold uppercase tracking-widest">Direct Strategy Desk</span>
                  <h2 className="font-display text-3xl font-bold text-obsidian leading-tight">Stop Competing.<br />Start Commanding.</h2>
                  <p className="text-sm text-neutral-600 leading-relaxed">
                    Whether you are launching a flagship Influencer Marketing wave, refreshing your Brand Design, or scaling your entire digital ecosystem, we are ready to build.
                  </p>
                </div>

                <div className="space-y-5 pt-6 border-t border-neutral-200">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-brand font-bold">Headquarters</p>
                    <p className="text-base font-semibold text-obsidian mt-1">Ahmedabad, Gujarat, India</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-brand font-bold">Business Inquiries</p>
                    <p className="text-base font-semibold text-obsidian mt-1">hello@msquaremedia.co</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-brand font-bold">Digital Headquarters</p>
                    <p className="text-base font-semibold text-obsidian mt-1">www.msquaremedia.co</p>
                  </div>
                </div>
              </div>

              {/* Right Pure White Consultation Brief Form */}
              <div className="lg:col-span-7 rounded-3xl bg-white border border-neutral-200 shadow-lg p-7 sm:p-10">
                <h2 className="font-display text-2xl font-bold text-obsidian mb-6">Project Consultation Brief</h2>
                <form id="contactForm" onSubmit={handleContactSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contactName" className="block text-xs font-bold uppercase tracking-wider text-neutral-600 mb-1.5">Full Name *</label>
                      <input type="text" id="contactName" required placeholder="Your full name" className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm text-obsidian focus:outline-none focus:border-brand" />
                    </div>
                    <div>
                      <label htmlFor="contactBrand" className="block text-xs font-bold uppercase tracking-wider text-neutral-600 mb-1.5">Brand / Company *</label>
                      <input type="text" id="contactBrand" required placeholder="Brand or business name" className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm text-obsidian focus:outline-none focus:border-brand" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contactEmail" className="block text-xs font-bold uppercase tracking-wider text-neutral-600 mb-1.5">Work Email *</label>
                      <input type="email" id="contactEmail" required placeholder="you@brand.com" className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm text-obsidian focus:outline-none focus:border-brand" />
                    </div>
                    <div>
                      <label htmlFor="contactPhone" className="block text-xs font-bold uppercase tracking-wider text-neutral-600 mb-1.5">Phone / WhatsApp *</label>
                      <input type="tel" id="contactPhone" required placeholder="+91 00000 00000" className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm text-obsidian focus:outline-none focus:border-brand" />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contactPillar" className="block text-xs font-bold uppercase tracking-wider text-neutral-600 mb-1.5">Primary Focus Area</label>
                    <select id="contactPillar" className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm text-obsidian focus:outline-none focus:border-brand">
                      <option value="Influencer Marketing">Influencer Marketing (Flagship)</option>
                      <option value="Branding Design">Branding Design (Flagship)</option>
                      <option value="Web Design & Development">Web Design &amp; Development</option>
                      <option value="Meme Marketing">Meme Marketing</option>
                      <option value="Video Creation & Editing">Video Creation &amp; Editing</option>
                      <option value="E-Commerce Management">E-Commerce Management</option>
                      <option value="Concept Shoot">Concept Shoot</option>
                      <option value="Content Writing">Content Writing</option>
                      <option value="AI Generation">AI Generation</option>
                      <option value="Full 360 Ecosystem">Full 360&deg; Growth Ecosystem</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contactBrief" className="block text-xs font-bold uppercase tracking-wider text-neutral-600 mb-1.5">Objectives &amp; Brand Context</label>
                    <textarea id="contactBrief" rows="4" placeholder="Tell us about your brand, website/Instagram link, and key goals..." className="w-full px-4 py-3 rounded-xl bg-neutral-50 border border-neutral-300 text-sm text-obsidian focus:outline-none focus:border-brand" defaultValue={prefilledSubject ? "Inquiry regarding: " + prefilledSubject + "\n" : ""} />
                  </div>

                  <button type="submit" className="w-full py-3.5 rounded-full bg-brand hover:bg-brandHover text-white text-sm font-bold tracking-wide transition-all shadow-lg shadow-brand/25">
                    Submit Strategic Brief &rarr;
                  </button>
                </form>

                {/* Inline Success Confirmation Box (Pure White, Zero alert()) */}
                <div id="contactSuccessBox" className={`${contactSuccess ? "" : "hidden"} mt-6 rounded-2xl bg-neutral-50 text-obsidian p-6 border border-neutral-200 border-l-4 border-l-brand shadow-sm`}>
                  <p className="text-xs font-bold uppercase tracking-wider text-brand">Brief Received</p>
                  <h3 className="font-display text-lg font-bold text-obsidian mt-1">Thank You for Reaching Out to Msquaremedia.</h3>
                  <p className="text-xs text-neutral-600 mt-1.5 leading-relaxed">
                    Our strategy desk has logged your consultation request and will connect with you shortly via email or WhatsApp.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
  );
}
