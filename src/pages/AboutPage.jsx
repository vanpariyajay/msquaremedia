import { hooks } from "../data/hooks.js";
import { useSite } from "../context/SiteContext.jsx";

export default function AboutPage() {
  const { prefillAndContact } = useSite();

      
  return (
<div className="page-enter">
          <section className="relative bg-obsidian text-white py-16 sm:py-24 border-b border-neutral-800 overflow-hidden">
            <div className="pointer-events-none absolute -top-20 right-0 w-96 h-96 rounded-full bg-brand/25 blur-[120px]"></div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-brand">Who We Are</span>
              <h1 className="font-display text-4xl sm:text-5xl font-bold mt-3 max-w-3xl leading-tight">
                Architects of Digital Dominance.
              </h1>
              <p className="text-base text-muted mt-4 max-w-2xl leading-relaxed">
                Headquartered in Ahmedabad, Msquaremedia (M&sup2;) is a collective of brand designers, creator strategists, filmmakers, and growth technologists united by a single obsession: building brands that command their industry.
              </p>
            </div>
          </section>

          {/* Pure White Story & Core DNA Section */}
          <section className="py-16 sm:py-24 bg-white text-obsidian border-b border-neutral-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6 space-y-5">
                <span className="text-xs font-bold uppercase tracking-[0.22em] text-brand">Our Mission</span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-obsidian leading-tight">
                  Transforming Digital Presence Into Your Most Profitable Asset.
                </h2>
                <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                  Ambitious founders should never have to juggle five disconnected freelancers for branding, creators, video shoots, websites, and ads. Msquaremedia replaces vendor chaos with one synchronized creative and commercial powerhouse.
                </p>
                <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                  Whether sculpting an iconic visual identity or orchestrating a high-velocity influencer campaign, we treat your capital with fiduciary rigor and relentless creative polish.
                </p>
              </div>
              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-neutral-50 border border-neutral-200 p-6">
                  <span className="font-display text-xs font-bold text-brand">01 // FIDUCIARY</span>
                  <h3 className="font-display text-lg font-bold mt-2">Capital Stewardship</h3>
                  <p className="text-xs text-neutral-600 mt-1.5 leading-relaxed">Every campaign decision is anchored in sustainable commercial return, not empty vanity metrics.</p>
                </div>
                <div className="rounded-2xl bg-neutral-50 border border-neutral-200 p-6">
                  <span className="font-display text-xs font-bold text-brand">02 // VELOCITY</span>
                  <h3 className="font-display text-lg font-bold mt-2">Creative Agility</h3>
                  <p className="text-xs text-neutral-600 mt-1.5 leading-relaxed">From concept shoots to AI motion pipelines, we ship scroll-stopping assets at market speed.</p>
                </div>
                <div className="rounded-2xl bg-neutral-50 border border-neutral-200 p-6">
                  <span className="font-display text-xs font-bold text-brand">03 // CLARITY</span>
                  <h3 className="font-display text-lg font-bold mt-2">Radical Transparency</h3>
                  <p className="text-xs text-neutral-600 mt-1.5 leading-relaxed">Clean dashboards, candid strategy reviews, and complete clarity on deliverables and impact.</p>
                </div>
                <div className="rounded-2xl bg-neutral-50 border border-neutral-200 p-6">
                  <span className="font-display text-xs font-bold text-brand">04 // CRAFT</span>
                  <h3 className="font-display text-lg font-bold mt-2">Unrelenting Passion</h3>
                  <p className="text-xs text-neutral-600 mt-1.5 leading-relaxed">We obsess over typography, lighting, hooks, and conversion details so your brand never blends in.</p>
                </div>
              </div>
            </div>
          </section>

          {/* Manifesto Banner (REPLACED BLACK WITH CRISP PURE WHITE RECTANGLE ON LIGHT CANVAS) */}
          <section className="py-20 bg-neutral-50 border-b border-neutral-200">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="rounded-3xl bg-white border border-neutral-200 border-t-4 border-t-brand shadow-lg p-8 sm:p-12 text-center space-y-6">
                <p className="text-xs uppercase tracking-[0.25em] text-brand font-bold">Our Manifesto</p>
                <blockquote className="font-editorial text-2xl sm:text-4xl font-bold text-obsidian leading-snug">
                  &ldquo;Modern brands are not built on aesthetics alone. They are built at the exact intersection of stunning design and ruthless unit economics.&rdquo;
                </blockquote>
                <p className="text-xs uppercase tracking-[0.22em] text-brand font-semibold">&mdash; Msquaremedia (M&sup2;)</p>
              </div>
            </div>
          </section>

          {/* Careers Block (CRISP WHITE CONTRAST) */}
          <section className="py-20 bg-white text-obsidian">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="rounded-3xl bg-neutral-50 border border-neutral-200 p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
                <div className="max-w-2xl">
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand">Careers in Ahmedabad</span>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-obsidian mt-2">Build Extraordinary Brands With Us</h2>
                  <p className="text-sm text-neutral-600 mt-2 leading-relaxed">
                    We are always looking for sharp Brand Designers, Influencer Campaign Managers, Video Editors, and AI Visual Artists who take pride in elite execution.
                  </p>
                </div>
                <button onClick={() => prefillAndContact('Careers — Join Msquaremedia Team')} className="px-7 py-3.5 rounded-full bg-brand hover:bg-brandHover text-white text-xs font-bold transition-colors shrink-0">
                  Send Your Portfolio &rarr;
                </button>
              </div>
            </div>
          </section>
        </div>
  );
}
