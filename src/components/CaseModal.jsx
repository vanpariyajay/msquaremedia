import { useSite } from "../context/SiteContext.jsx";

export default function CaseModal() {
  const { prefillAndContact, caseItem, closeCaseModal } = useSite();
const item = caseItem;
  return (
item ? (<div id="caseModal" className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4" onClick={(event) => { if (event.target === event.currentTarget) closeCaseModal(); }}>
    <div className="bg-white text-obsidian rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-neutral-200">
      <div id="caseModalBody" className="p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <span className="px-3 py-1 rounded-full bg-brand text-white text-[10px] font-bold uppercase tracking-wider">{item.category}</span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-obsidian mt-2">{item.title}</h2>
            <p className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mt-0.5">{item.industry} &bull; {item.metric}</p>
          </div>
          <button onClick={() => closeCaseModal()} className="w-9 h-9 rounded-full bg-neutral-100 hover:bg-neutral-200 text-obsidian font-bold text-lg flex items-center justify-center shrink-0">&times;</button>
        </div>
        <img src={item.image} onError={(event) => { if (event.currentTarget.src !== item.fallback) event.currentTarget.src = item.fallback; }} alt={`${item.title}`} className="w-full h-56 object-cover rounded-2xl mb-6" />
        <div className="space-y-4 text-sm text-neutral-700 leading-relaxed">
          <div>
            <h3 className="font-display text-xs font-bold uppercase tracking-wider text-brand mb-1">The Challenge</h3>
            <p>{item.challenge}</p>
          </div>
          <div>
            <h3 className="font-display text-xs font-bold uppercase tracking-wider text-brand mb-1">The M² Strategy</h3>
            <p>{item.strategy}</p>
          </div>
          <div className="rounded-2xl bg-neutral-50 border border-neutral-200 p-5">
            <h3 className="font-display text-xs font-bold uppercase tracking-wider text-obsidian mb-2.5">Measured Outcomes</h3>
            <ul className="space-y-1.5">
              {item.results.map(r => (<li key={r} className="flex items-center gap-2 text-xs font-semibold text-obsidian"><span className="text-brand">&#10003;</span><span>{r}</span></li>))}
            </ul>
          </div>
        </div>
        <div className="mt-6 pt-5 border-t border-neutral-200 flex flex-wrap justify-end gap-3">
          <button onClick={() => closeCaseModal()} className="px-5 py-2.5 rounded-full border border-neutral-300 text-xs font-bold text-obsidian">Close</button>
          <button onClick={() => { closeCaseModal(); prefillAndContact(`Similar Project to ${item.title}`); }} className="px-6 py-2.5 rounded-full bg-brand hover:bg-brandHover text-white text-xs font-bold">Build Similar Results &rarr;</button>
        </div>
      </div>
    </div>
  </div>) : null
  );
}
