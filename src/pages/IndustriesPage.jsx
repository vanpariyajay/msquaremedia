import { useSite } from "../context/SiteContext.jsx";

const industryCards = [
  {
    "slug": "fmcg",
    "num": "01",
    "title": "FMCG",
    "subtitle": "Fast-Moving Consumer Goods, Food, Beverages & Everyday Essentials",
    "summary": "Winning shelf space and daily household recall through vibrant packaging design, high-frequency meme & reel campaigns, creator tastings, and festive market dominance.",
    "image": "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1000&q=80",
    "fallback": "https://placehold.co/900x600/141414/EC5200?text=FMCG+Sector"
  },
  {
    "slug": "jewellery",
    "num": "02",
    "title": "Jewellery",
    "subtitle": "Fine Gold, Diamond, Lab-Grown & Heritage Luxury Retail",
    "summary": "Elevating craftsmanship into aspiration through macro concept shoots, luxury branding systems, bridal creator collaborations, and omnichannel showroom footfall campaigns.",
    "image": "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1000&q=80",
    "fallback": "https://placehold.co/900x600/141414/EC5200?text=Jewellery+Sector"
  },
  {
    "slug": "hospitality",
    "num": "03",
    "title": "Hospitality",
    "subtitle": "Boutique Hotels, Resorts, Fine Dining, Cafes & Event Destinations",
    "summary": "Turning spaces into must-visit experiences with sensory video storytelling, local creator tastings, experience-driven brand positioning, and direct booking web funnels.",
    "image": "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=80",
    "fallback": "https://placehold.co/900x600/141414/EC5200?text=Hospitality+Sector"
  },
  {
    "slug": "health-sector",
    "num": "04",
    "title": "Health Sector",
    "subtitle": "Hospitals, Specialty Clinics, Diagnostics, Pharma & Wellness Brands",
    "summary": "Building clinical credibility and patient confidence through empathetic brand identity, authoritative SEO content writing, doctor-led educational videos, and frictionless appointment portals.",
    "image": "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000&q=80",
    "fallback": "https://placehold.co/900x600/141414/EC5200?text=Health+Sector"
  },
  {
    "slug": "real-estate",
    "num": "05",
    "title": "Real Estate",
    "subtitle": "Luxury Residential Towers, Commercial Parks, Plotting & Architecture",
    "summary": "Accelerating site visits and project velocity through cinematic walkthrough Reels, architectural brand books, interactive project landing pages, and qualified buyer pipelines.",
    "image": "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80",
    "fallback": "https://placehold.co/900x600/141414/EC5200?text=Real+Estate+Sector"
  }
];

export default function IndustriesPage() {
  const { navigateTo, prefillAndContact } = useSite();

      
  return (
<div className="page-enter">
          <section className="relative bg-obsidian text-white py-16 sm:py-24 border-b border-neutral-800 overflow-hidden">
            <div className="pointer-events-none absolute -top-20 right-0 w-96 h-96 rounded-full bg-brand/25 blur-[120px]"></div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-brand">Vertical Mastery</span>
              <h1 className="font-display text-4xl sm:text-5xl font-bold mt-3 max-w-3xl leading-tight">
                Tailored Growth Architectures Across Five Core Industries.
              </h1>
              <p className="text-base text-muted mt-4 max-w-2xl leading-relaxed">
                Every sector has its own buyer psychology, trust triggers, and seasonal cycles. Explore how Msquaremedia engineers category leadership in your vertical.
              </p>
            </div>
          </section>

          <section className="py-16 sm:py-24 bg-neutral-50 text-obsidian">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
              {industryCards.map(ind => (<div key={ind.slug} className="group rounded-3xl border border-neutral-200 bg-white hover:border-brand/60 shadow-sm hover:shadow-xl transition-all overflow-hidden grid grid-cols-1 lg:grid-cols-12">
                  <div className="lg:col-span-5 relative min-h-[240px] bg-obsidian overflow-hidden">
                    <img src={ind.image} onError={(event) => { if (event.currentTarget.getAttribute("src") !== ind.fallback) event.currentTarget.src = ind.fallback; }} alt={`${ind.title}`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-brand text-white text-xs font-bold">Sector {ind.num}</span>
                  </div>
                  <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between space-y-5">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-brand">{ind.subtitle}</p>
                      <h2 className="font-display text-3xl font-bold text-obsidian mt-1">{ind.title}</h2>
                      <p className="text-sm sm:text-base text-neutral-600 mt-3 leading-relaxed">{ind.summary}</p>
                    </div>
                    <div className="flex flex-wrap gap-3 pt-2">
                      <button onClick={() => { navigateTo(`industry:${ind.slug}`); }} className="px-6 py-3 rounded-full bg-brand hover:bg-brandHover text-white text-xs font-bold transition-colors">
                        Explore {ind.title} Playbook &rarr;
                      </button>
                      <button onClick={() => { prefillAndContact(`${ind.title} Sector Growth Strategy`); }} className="px-6 py-3 rounded-full border border-neutral-300 hover:border-brand text-obsidian hover:text-brand text-xs font-bold transition-colors">
                        Book Sector Consultation
                      </button>
                    </div>
                  </div>
                </div>))}
            </div>
          </section>
        </div>
  );
}
