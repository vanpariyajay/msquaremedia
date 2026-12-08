import { SERVICES_DATA } from "../data/SERVICES_DATA.js";
import { INDUSTRIES_DATA } from "../data/INDUSTRIES_DATA.js";
import { useSite } from "../context/SiteContext.jsx";
import { FaWhatsapp, FaInstagram, FaLinkedinIn } from "react-icons/fa";
export default function Footer() {
  const { navigateTo, handleNewsletterSubmit, newsletterSuccess } = useSite();

  return (
<footer className="bg-obsidian border-t border-neutral-800 text-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">

        {/* Brand Column */}
        <div className="lg:col-span-4 space-y-5">
          <button onClick={() => navigateTo('home')} className="flex items-center gap-3 text-left">
            <svg className="w-10 h-10 shrink-0" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 22H48L60 36L72 22H100V108H76L60 92L44 108H12V22Z" fill="#FFFFFF" />
              <text x="92" y="100" fill="#0A0A0A" fontFamily="Inter, sans-serif" fontWeight="800" fontSize="13" letterSpacing="1.2" transform="rotate(-90 92 100)">Media</text>
              <rect x="96" y="8" width="20" height="20" rx="2" fill="#EC5200" />
              <text x="106" y="23" textAnchor="middle" fill="#FFFFFF" fontFamily="Space Grotesk, sans-serif" fontWeight="700" fontSize="14">2</text>
            </svg>
            <div>
              <span className="block font-display text-lg font-bold uppercase tracking-wider">Msquaremedia</span>
              <span className="block text-[10px] uppercase tracking-[0.2em] text-brand font-bold">Architects of Digital Dominance</span>
            </div>
          </button>
          <p className="text-sm text-muted leading-relaxed">
            A full-stack digital growth, branding, and creator commerce agency headquartered in Ahmedabad. We build modern brands at the intersection of stunning design and measurable commercial growth.
          </p>
          {/* Newsletter Inline */}
          <form onSubmit={handleNewsletterSubmit} className="flex gap-2 pt-2">
            <input type="email" id="newsletterEmail" required placeholder="Your work email for playbooks" className="flex-1 min-w-0 px-4 py-2.5 rounded-xl bg-white text-obsidian border border-neutral-300 text-xs placeholder-neutral-400 focus:outline-none focus:border-brand" />
            <button type="submit" className="px-4 py-2.5 rounded-xl bg-brand hover:bg-brandHover text-white text-xs font-bold transition-colors shrink-0">Join</button>
          </form>
          <p id="newsletterFeedback" className={`${newsletterSuccess ? "" : "hidden"} text-xs text-brand font-semibold`}>Subscribed! Watch your inbox for our next growth brief.</p>
        </div>

        {/* Services Column */}
        <div className="lg:col-span-3">
          <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-brand mb-4">Services</h4>
          <ul className="space-y-2.5 text-sm text-muted" id="footerServicesList">{SERVICES_DATA.map(s => (<li key={s.slug}><button onClick={() => { navigateTo(`service:${s.slug}`); }} className="hover:text-white transition-colors text-left">{s.title}</button></li>))}</ul>
        </div>

        {/* Industries & Explore Column */}
        <div className="lg:col-span-2">
          <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-brand mb-4">Industries</h4>
          <ul className="space-y-2.5 text-sm text-muted mb-6" id="footerIndustriesList">{INDUSTRIES_DATA.map(ind => (<li key={ind.slug}><button onClick={() => { navigateTo(`industry:${ind.slug}`); }} className="hover:text-white transition-colors text-left">{ind.title}</button></li>))}</ul>
          <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-brand mb-3">Company</h4>
          <ul className="space-y-2 text-sm text-muted">
            <li><button onClick={() => navigateTo('ai-generation')} className="hover:text-white transition-colors">AI Generation</button></li>
            <li><button onClick={() => navigateTo('portfolio')} className="hover:text-white transition-colors">Portfolio</button></li>
            <li><button onClick={() => navigateTo('about')} className="hover:text-white transition-colors">About Us</button></li>
            <li><button onClick={() => navigateTo('blogs')} className="hover:text-white transition-colors">Blogs</button></li>
          </ul>
        </div>

        {/* HQ & Contact Column */}
        <div className="lg:col-span-3 space-y-4">
  <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-brand">
    Headquarters
  </h4>

  <p className="text-sm text-muted leading-relaxed">
    Ahmedabad, Gujarat, India
    <br />
    Serving High-Growth Brands Across India &amp; Global Markets
  </p>

  <div className="space-y-1 text-sm">
    <p className="text-white font-semibold">
      hello@msquaremedia.co
    </p>
    <p className="text-muted">
      www.msquaremedia.co
    </p>
  </div>

  <button
    onClick={() => navigateTo("contact")}
    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-obsidian hover:bg-brand hover:text-white text-xs font-bold transition-all"
  >
    Start a Conversation &rarr;
  </button>

  {/* Social Media Icons */}
  <div className="flex items-center gap-3 pt-2">

    {/* WhatsApp */}
    <a
      href="https://wa.me/YOUR_PHONE_NUMBER"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp"
      className="w-10 h-10 flex items-center justify-center rounded-full border border-white/20 text-white hover:bg-brand hover:border-brand transition-all duration-300"
    >
      <FaWhatsapp size={19} />
    </a>

    {/* Instagram */}
    <a
      href="https://www.instagram.com/YOUR_USERNAME/"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Instagram"
      className="w-10 h-10 flex items-center justify-center rounded-full border border-white/20 text-white hover:bg-brand hover:border-brand transition-all duration-300"
    >
      <FaInstagram size={18} />
    </a>

    {/* LinkedIn */}
    <a
      href="https://www.linkedin.com/company/YOUR_COMPANY/"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="LinkedIn"
      className="w-10 h-10 flex items-center justify-center rounded-full border border-white/20 text-white hover:bg-brand hover:border-brand transition-all duration-300"
    >
      <FaLinkedinIn size={17} />
    </a>

  </div>
</div>
      </div>

      {/* Footer Bottom Bar */}
      <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted">
        <p>&copy; 2026 Msquaremedia (M&sup2;). All Rights Reserved.</p>
        <p className="font-semibold text-white/85">Stop Competing. Start Dominating.</p>
      </div>
    </div>
  </footer>
  );
}
