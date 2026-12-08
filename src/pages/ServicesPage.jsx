import { useSite } from "../context/SiteContext.jsx";

function ServiceCard({ slug, num, flagship = false, title, summary, image, fallback, deliverables }) {
  const { navigateTo, prefillAndContact } = useSite();

  return (
    <div className={`group rounded-3xl bg-white border ${flagship ? 'border-brand/60 shadow-md' : 'border-neutral-200 shadow-sm'} overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col`}>
                    <div className="relative h-56 bg-obsidian overflow-hidden">
                      <img src={image} onError={(event) => { if (event.currentTarget.getAttribute("src") !== fallback) event.currentTarget.src = fallback; }} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent"></div>
                      <div className="absolute top-4 left-4 flex gap-2">
                        <span className="px-3 py-1 rounded-full bg-white text-obsidian text-[11px] font-bold shadow-sm">{num}</span>
                        {flagship ? (<span className="px-3 py-1 rounded-full bg-brand text-white text-[11px] font-bold uppercase tracking-wider">Flagship Service</span>) : null}
                      </div>
                      <h2 className="absolute bottom-4 left-5 font-display text-2xl font-bold text-white">{title}</h2>
                    </div>
                    <div className="p-7 flex-1 flex flex-col justify-between space-y-5">
                      <div>
                        <p className="text-sm text-neutral-600 leading-relaxed">{summary}</p>
                        <ul className="mt-4 space-y-1.5">
                          {deliverables.map(d => (<li key={d} className="text-xs font-medium text-neutral-800 flex items-center gap-2"><span className="text-brand font-bold">&#10003;</span><span>{d}</span></li>))}
                        </ul>
                      </div>
                      <div className="flex flex-wrap gap-3 pt-4 border-t border-neutral-200">
                        <button onClick={() => { navigateTo(`service:${slug}`); }} className="px-5 py-2.5 rounded-full bg-brand hover:bg-brandHover text-white text-xs font-bold transition-colors">
                          Explore {title} &rarr;
                        </button>
                        <button onClick={() => { prefillAndContact(title); }} className="px-5 py-2.5 rounded-full border border-neutral-300 hover:border-brand text-obsidian hover:text-brand text-xs font-bold transition-colors">
                          Request Consultation
                        </button>
                      </div>
                    </div>
                  </div>
  );
}

export default function ServicesPage() {

      
  return (
<div className="page-enter">
          <section className="relative bg-obsidian text-white py-16 sm:py-24 border-b border-neutral-800 overflow-hidden">
            <div className="pointer-events-none absolute -top-20 right-0 w-96 h-96 rounded-full bg-brand/25 blur-[120px]"></div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-brand">Full-Stack Capabilities</span>
              <h1 className="font-display text-4xl sm:text-5xl font-bold mt-3 max-w-3xl leading-tight">
                Eight Integrated Services Engineered to Scale Modern Brands.
              </h1>
              <p className="text-base text-muted mt-4 max-w-2xl leading-relaxed">
                Select any individual vertical below to explore our strategic methodology, deliverables, and how each pillar integrates into your growth engine.
              </p>
            </div>
          </section>

          <section className="py-16 sm:py-24 bg-neutral-50 text-obsidian">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <ServiceCard
                  slug={"branding"}
                  num={"01"}
                  title={"Branding"}
                  image={"https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1000&q=80"}
                  fallback={"https://placehold.co/900x600/141414/EC5200?text=Branding+Design"}
                  summary={"Branding creates perception and lowers acquisition friction. From geometric identity systems and packaging architecture to complete brand books, we sculpt memorable brands built to dominate."}
                  flagship
                  deliverables={["Brand Strategy, Positioning & Messaging Architecture", "Logo Systems & Geometric Brand Marks", "Comprehensive Brand Guidelines & Design Books"]}
                />
                <ServiceCard
                  slug={"web-design"}
                  num={"02"}
                  title={"Web Design & Development"}
                  image={"https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=80"}
                  fallback={"https://placehold.co/900x600/141414/FFFFFF?text=Web+Design+%26+Dev"}
                  summary={"Traffic means nothing if your destination creates friction. We design and engineer responsive Shopify, WordPress, and custom web architectures built obsessively around speed, clarity, and CRO."}
                  deliverables={["Bespoke UI/UX Wireframing & Interactive Prototypes", "Shopify & WordPress Custom Development", "High-Converting Campaign Landing Pages"]}
                />
                <ServiceCard
                  slug={"meme-marketing"}
                  num={"03"}
                  title={"Meme Marketing"}
                  image={"https://images.unsplash.com/photo-1611162618071-b39a2ec055fb?auto=format&fit=crop&w=1000&q=80"}
                  fallback={"https://placehold.co/900x600/141414/FFFFFF?text=Meme+Marketing"}
                  summary={"People ignore banner ads—they share culture. We craft witty, moment-marketing meme campaigns and creator-seeded trend formats that make your brand part of the daily conversation."}
                  deliverables={["Real-Time Moment Marketing & Trend Adaptation", "Brand-Safe Cultural Humor & Relatable Formats", "Curated Meme Page Seeding & Distribution"]}
                />
                <ServiceCard
                  slug={"influencer-marketing"}
                  num={"04"}
                  title={"Influencer Marketing"}
                  image={"https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=1000&q=80"}
                  fallback={"https://placehold.co/900x600/141414/EC5200?text=Influencer+Marketing"}
                  summary={"We align your brand with vetted regional, micro, and macro creators—managing discovery, narrative scripting, compliance, and paid ad whitelisting to turn trust into scalable market share."}
                  flagship
                  deliverables={["Creator Discovery, Vetting & Audience Audits", "Regional, Micro & Macro Talent Management", "Campaign Scripting & Creative Direction"]}
                />
                <ServiceCard
                  slug={"video-creation"}
                  num={"05"}
                  title={"Video Creation"}
                  image={"https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1000&q=80"}
                  fallback={"https://placehold.co/900x600/141414/FFFFFF?text=Video+Creation"}
                  summary={"Modern algorithms reward watch time. Our agile production and post-production studio crafts crisp Reels, dynamic product explainers, 2D/3D motion graphics, and high-converting video ads."}
                  deliverables={["High-Retention Instagram Reels & YouTube Shorts", "Performance Ad Video Editing & Hook Variations", "Brand Films & Commercial Showreels"]}
                />
                <ServiceCard
                  slug={"performance-marketing"}
                  num={"06"}
                  title={"Performance Marketing"}
                  image={"https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80"}
                  fallback={"https://placehold.co/900x600/141414/FFFFFF?text=Performance+Marketing"}
                  summary={"We plan, launch, and optimize paid advertising campaigns with audience research, creative testing, and conversion tracking to improve measurable business results."}
                  deliverables={["Meta & Google Ads Campaign Management", "Audience Targeting & Creative A/B Testing", "Conversion Tracking & ROAS Optimization"]}
                />
                <ServiceCard
                  slug={"concept-shoot"}
                  num={"07"}
                  title={"Concept Shoot"}
                  image={"https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1000&q=80"}
                  fallback={"https://placehold.co/900x600/141414/FFFFFF?text=Concept+Shoot"}
                  summary={"Your visuals define your perceived value in under a second. We conceptualize, art-direct, cast, and shoot bespoke product, model, and lifestyle campaigns tailored to your brand aesthetic."}
                  deliverables={["Campaign Concepting, Storyboarding & Moodboards", "Studio Product & Macro Commercial Photography", "Model Casting, Wardrobe Styling & Lifestyle Shoots"]}
                />
                <ServiceCard
                  slug={"social-media-management"}
                  num={"08"}
                  title={"Social Media Management"}
                  image={"https://images.unsplash.com/photo-1611926653458-09294b3142bf?auto=format&fit=crop&w=1000&q=80"}
                  fallback={"https://placehold.co/900x600/141414/FFFFFF?text=Social+Media+Management"}
                  summary={"We build consistent brand presence across social platforms through strategic content planning, creative publishing, community engagement, and performance reporting."}
                  deliverables={["Social Media Strategy & Content Calendars", "Creative Content Publishing & Community Management", "Social Analytics & Performance Reporting"]}
                />
              </div>
            </div>
          </section>
        </div>
  );
}
