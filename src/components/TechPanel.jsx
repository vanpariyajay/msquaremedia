
export default function TechPanel({ tab }) {


  return (
tab === "capi" ? (
          <div className="space-y-4">
            <span className="inline-block px-3 py-1 rounded-full bg-brand/15 text-brand text-[11px] font-bold uppercase tracking-wider">Server-Side Attribution</span>
            <h3 className="font-display text-2xl font-bold text-obsidian">Signal Recovery via Meta Conversions API (CAPI)</h3>
            <p className="text-sm text-neutral-600 leading-relaxed">
              Browser privacy blocks erode pixel visibility, forcing ad algorithms to bid blindly. We integrate direct server-to-server CAPI pipelines that feed clean purchase and lead events back to Meta and Google—improving match quality and stabilizing acquisition costs.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3">
              <div className="p-4 rounded-2xl bg-white border border-neutral-200 shadow-sm">
                <p className="font-display text-lg font-bold text-brand">9.0+</p>
                <p className="text-[11px] text-neutral-500 mt-1">Target Event Match Score</p>
              </div>
              <div className="p-4 rounded-2xl bg-white border border-neutral-200 shadow-sm">
                <p className="font-display text-lg font-bold text-obsidian">Zero Leakage</p>
                <p className="text-[11px] text-neutral-500 mt-1">Ad-Blocker Resilient Tracking</p>
              </div>
              <div className="p-4 rounded-2xl bg-white border border-neutral-200 shadow-sm">
                <p className="font-display text-lg font-bold text-obsidian">Cleaner ROAS</p>
                <p className="text-[11px] text-neutral-500 mt-1">Smarter Algorithmic Bidding</p>
              </div>
            </div>
          </div>
        ) : (
        <div className="space-y-4">
          <span className="inline-block px-3 py-1 rounded-full bg-brand/15 text-brand text-[11px] font-bold uppercase tracking-wider">Direct Buyer Velocity</span>
          <h3 className="font-display text-2xl font-bold text-obsidian">WhatsApp Conversational Commerce</h3>
          <p className="text-sm text-neutral-600 leading-relaxed">
            Replace slow email threads and abandoned forms with instant WhatsApp inquiry flows. We deploy pre-filled product prompts, automated cart recovery, and instant consultation routing directly inside India&rsquo;s most active messaging platform.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3">
            <div className="p-4 rounded-2xl bg-white border border-neutral-200 shadow-sm">
              <p className="font-display text-lg font-bold text-brand">90%+</p>
              <p className="text-[11px] text-neutral-500 mt-1">Message Open Engagement</p>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-neutral-200 shadow-sm">
              <p className="font-display text-lg font-bold text-obsidian">Instant</p>
              <p className="text-[11px] text-neutral-500 mt-1">Pre-Filled Product Inquiries</p>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-neutral-200 shadow-sm">
              <p className="font-display text-lg font-bold text-obsidian">Higher Close</p>
              <p className="text-[11px] text-neutral-500 mt-1">Frictionless Buyer Support</p>
            </div>
          </div>
        </div>
      )
  );
}
