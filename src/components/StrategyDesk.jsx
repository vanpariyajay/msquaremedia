import { useSite } from "../context/SiteContext.jsx";

export default function StrategyDesk() {
  const { navigateTo, chatOpen, toggleChatDrawer, messages, sendQuickChat } = useSite();

  return (
<div className="fixed bottom-5 right-5 z-40">
    <div id="chatDrawer" className={`${chatOpen ? "" : "hidden"} mb-3 w-80 sm:w-96 rounded-2xl bg-white text-obsidian shadow-2xl border border-neutral-200 overflow-hidden`}>
      <div className="bg-white border-b border-neutral-200 p-4 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-brand animate-pulse"></span>
          <div>
            <p className="font-display text-sm font-bold text-obsidian">M² Strategy Desk</p>
            <p className="text-[11px] text-neutral-500">Conversational Consultation</p>
          </div>
        </div>
        <button onClick={() => toggleChatDrawer()} className="text-neutral-400 hover:text-obsidian text-lg leading-none px-2">&times;</button>
      </div>
      <div id="chatMessages" className="p-4 space-y-3 max-h-64 overflow-y-auto bg-neutral-50 text-xs">
        <div className="bg-white border border-neutral-200 rounded-2xl rounded-tl-none p-3 text-neutral-700 leading-relaxed shadow-sm">
          Welcome to <strong>Msquaremedia</strong>. Looking to scale with <strong>Influencer Marketing</strong>, craft a signature <strong>Branding Design</strong>, or launch an AI campaign? Pick a quick topic below:
        </div>
        {messages.map((topic, i) => <div key={i} className="space-y-3"><div className="bg-brand text-white rounded-2xl rounded-tr-none p-3 ml-8">{topic}</div><div className="bg-white border border-neutral-200 rounded-2xl rounded-tl-none p-3 text-neutral-700 leading-relaxed shadow-sm">Great choice! Our specialists can walk you through a tailored <strong>{topic}</strong> roadmap. Click below to pre-fill your consultation brief.</div></div>)}
      </div>
      <div className="p-3 bg-white border-t border-neutral-200 space-y-2">
        <div className="flex flex-wrap gap-1.5">
          <button onClick={() => sendQuickChat('Influencer Marketing Campaign')} className="px-2.5 py-1.5 rounded-full bg-neutral-100 hover:bg-brand hover:text-white text-[11px] font-semibold transition-colors">Influencer Marketing</button>
          <button onClick={() => sendQuickChat('Branding Design Overhaul')} className="px-2.5 py-1.5 rounded-full bg-neutral-100 hover:bg-brand hover:text-white text-[11px] font-semibold transition-colors">Branding Design</button>
          <button onClick={() => sendQuickChat('AI Creative Production')} className="px-2.5 py-1.5 rounded-full bg-neutral-100 hover:bg-brand hover:text-white text-[11px] font-semibold transition-colors">AI Generation</button>
        </div>
        <button onClick={() => { toggleChatDrawer(); navigateTo('contact'); }} className="w-full py-2.5 rounded-xl bg-brand hover:bg-brandHover text-white text-xs font-bold transition-colors">
          Open Full Consultation Brief &rarr;
        </button>
      </div>
    </div>

    <button onClick={() => toggleChatDrawer()} className="flex items-center gap-2.5 px-5 py-3.5 rounded-full bg-brand hover:bg-brandHover text-white shadow-xl shadow-brand/30 text-xs font-bold tracking-wide transition-transform hover:scale-105">
      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/></svg>
      <span>Strategy Desk</span>
    </button>
  </div>
  );
}
