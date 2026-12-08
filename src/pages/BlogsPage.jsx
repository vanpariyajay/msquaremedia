import { BLOGS_DATA } from "../data/BLOGS_DATA.js";
import { useSite } from "../context/SiteContext.jsx";

export default function BlogsPage() {
  const { openArticleModal } = useSite();

      
  return (
<div className="page-enter">
          <section className="relative bg-obsidian text-white py-16 sm:py-24 border-b border-neutral-800 overflow-hidden">
            <div className="pointer-events-none absolute -top-20 right-0 w-96 h-96 rounded-full bg-brand/25 blur-[120px]"></div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-brand">Editorial &amp; Playbooks</span>
              <h1 className="font-display text-4xl sm:text-5xl font-bold mt-3 max-w-3xl leading-tight">
                Insights on Branding, Creator Ecosystems &amp; Digital Growth.
              </h1>
              <p className="text-base text-muted mt-4 max-w-2xl leading-relaxed">
                Practical frameworks written by the strategists and creative directors building high-growth brands every day.
              </p>
            </div>
          </section>

          <section className="py-16 sm:py-24 bg-neutral-50 text-obsidian">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
              {BLOGS_DATA.map(post => (<article key={post.id} onClick={() => { openArticleModal(`${post.id}`); }} className="cursor-pointer group rounded-3xl bg-white border border-neutral-200 hover:border-brand/60 shadow-sm hover:shadow-xl p-8 transition-all flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-wider text-brand mb-3">
                      <span>{post.category}</span>
                      <span className="text-neutral-300">&bull;</span>
                      <span className="text-neutral-500">{post.readTime}</span>
                      <span className="text-neutral-300">&bull;</span>
                      <span className="text-neutral-500">{post.date}</span>
                    </div>
                    <h2 className="font-display text-2xl font-bold text-obsidian group-hover:text-brand transition-colors leading-snug">
                      {post.title}
                    </h2>
                    <p className="text-sm text-neutral-600 mt-3 leading-relaxed">{post.excerpt}</p>
                  </div>
                  <span className="inline-block mt-6 text-xs font-bold text-obsidian group-hover:text-brand">Read Full Playbook &rarr;</span>
                </article>))}
            </div>
          </section>
        </div>
  );
}
