import { createContext, useContext, useState, useEffect } from 'react';
import { PORTFOLIO_DATA } from '../data/PORTFOLIO_DATA.js';
import { BLOGS_DATA } from '../data/BLOGS_DATA.js';
import { hooks } from '../data/hooks.js';
const SiteContext = createContext(null);
export const useSite = () => useContext(SiteContext);
export function SiteProvider({ children }) {
  const [currentRoute, setRoute] = useState(() => decodeURIComponent(location.hash.slice(1)) || 'home');
  const [currentWorkFilter, setWorkFilter] = useState('All');
  const [currentTechTab, switchTechTab] = useState('capi');
  const [faqOpen, setFaq] = useState({});
  const [mobileOpen, setMobile] = useState(false);
  const [accordions, setAccordions] = useState({});
  const [chatOpen, setChat] = useState(false);
  const [messages, setMessages] = useState([]);
  const [prefilledSubject, setSubject] = useState('');
  const [contactSuccess, setContactSuccess] = useState(false);
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);
  const [caseItem, setCase] = useState(null);
  const [articleItem, setArticle] = useState(null);
  const [aiSector, setAiSector] = useState('FMCG');
  const [aiFormat, setAiFormat] = useState('AI Commercial Reel');
  const [aiOutput, setAiOutput] = useState(null);
  useEffect(() => { const sync = () => { setRoute(decodeURIComponent(location.hash.slice(1)) || 'home'); setMobile(false); }; window.addEventListener('hashchange', sync); return () => window.removeEventListener('hashchange', sync); }, []);
  function navigateTo(route) { setRoute(route); location.hash = route; setMobile(false); setContactSuccess(false); setFaq({}); window.scrollTo({top:0,behavior:'smooth'}); }
  function prefillAndContact(subject) { setSubject(subject); navigateTo('contact'); }
  function handleContactSubmit(event) { event.preventDefault(); event.currentTarget.reset(); setSubject(''); setContactSuccess(true); }
  function handleNewsletterSubmit(event) { event.preventDefault(); event.currentTarget.reset(); setNewsletterSuccess(true); }
  const value = { currentRoute, navigateTo, prefillAndContact, currentWorkFilter, setWorkFilter, currentTechTab, switchTechTab, faqOpen, toggleFaq: i => setFaq(old => ({...old,[i]:!old[i]})), mobileOpen, toggleMobileMenu: () => setMobile(v => !v), accordions, toggleMobileAccordion: id => setAccordions(old => ({...old,[id]:!old[id]})), chatOpen, toggleChatDrawer: () => setChat(v => !v), messages, sendQuickChat: topic => {setMessages(old => [...old,topic]);setSubject(topic);}, prefilledSubject, handleContactSubmit, contactSuccess, handleNewsletterSubmit, newsletterSuccess, caseItem, articleItem, openCaseModal: id => setCase(PORTFOLIO_DATA.find(p => p.id === id)), closeCaseModal: () => setCase(null), openArticleModal: id => setArticle(BLOGS_DATA.find(p => p.id === id)), closeArticleModal: () => setArticle(null), aiSector, setAiSector, aiFormat, setAiFormat, aiOutput, generateAiConcept: () => setAiOutput({title: `${aiSector} — ${aiFormat}`,hook:hooks[aiSector]}) };
  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}
