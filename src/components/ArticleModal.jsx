import { useSite } from "../context/SiteContext.jsx";

export default function ArticleModal() {
  const { prefillAndContact, articleItem, closeArticleModal } = useSite();
const post = articleItem;
  return (
post ? (<div id="articleModal" className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4" onClick={(event) => { if (event.target === event.currentTarget) closeArticleModal(); }}>
    <div className="bg-white text-obsidian rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-neutral-200">
      <div id="articleModalBody" className="p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-brand">{post.category} &bull; {post.readTime}</span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-obsidian mt-1.5 leading-snug">{post.title}</h2>
            <p className="text-xs text-neutral-400 mt-1">Published {post.date} &mdash; Msquaremedia Strategy Desk</p>
          </div>
          <button onClick={() => closeArticleModal()} className="w-9 h-9 rounded-full bg-neutral-100 hover:bg-neutral-200 text-obsidian font-bold text-lg flex items-center justify-center shrink-0">&times;</button>
        </div>
        <div className="space-y-4 text-sm sm:text-base text-neutral-700 leading-relaxed pt-2 border-t border-neutral-200">
          {post.body.map(para => (<p key={para}>{para}</p>))}
        </div>
        <div className="mt-7 pt-5 border-t border-neutral-200 flex flex-wrap justify-between items-center gap-3">
          <button onClick={() => closeArticleModal()} className="px-5 py-2.5 rounded-full border border-neutral-300 text-xs font-bold text-obsidian">Close Reader</button>
          <button onClick={() => { closeArticleModal(); prefillAndContact(`${post.category} Consultation`); }} className="px-6 py-2.5 rounded-full bg-brand hover:bg-brandHover text-white text-xs font-bold">Discuss This Strategy &rarr;</button>
        </div>
      </div>
    </div>
  </div>) : null
  );
}
