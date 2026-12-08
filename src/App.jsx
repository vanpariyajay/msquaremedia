
import HomePage from "./pages/HomePage.jsx";
import ServicesPage from "./pages/ServicesPage.jsx";
import IndustriesPage from "./pages/IndustriesPage.jsx";
import IndustryDetailPage from "./pages/IndustryDetailPage.jsx";
import AiGenerationPage from "./pages/AiGenerationPage.jsx";
import PortfolioPage from "./pages/PortfolioPage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import BlogsPage from "./pages/BlogsPage.jsx";
import ContactPage from "./pages/ContactPage.jsx";

// Individual Service Pages
import BrandingPage from "./pages/services/BrandingPage.jsx";
import WebDesignPage from "./pages/services/WebDesignPage.jsx";
import MemeMarketingPage from "./pages/services/MemeMarketingPage.jsx";
import InfluencerMarketingPage from "./pages/services/InfluencerMarketingPage.jsx";
import VideoCreationPage from "./pages/services/VideoCreationPage.jsx";
import PerformanceMarketingPage from "./pages/services/PerformanceMarketingPage.jsx";
import ConceptShootPage from "./pages/services/ConceptShootPage.jsx";
import SocialMediaManagementPage from "./pages/services/SocialMediaManagementPage.jsx";

import FMCGPage from "./pages/industries/FMCGPage.jsx";
import JewelleryPage from "./pages/industries/JewelleryPage.jsx";
import HospitalityPage from "./pages/industries/HospitalityPage.jsx";
import HealthSectorPage from "./pages/industries/HealthSectorPage.jsx";
import RealEstatePage from "./pages/industries/RealEstatePage.jsx";

// Common Components
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import CaseModal from "./components/CaseModal.jsx";
import ArticleModal from "./components/ArticleModal.jsx";
import StrategyDesk from "./components/StrategyDesk.jsx";

// Site Context
import { useSite } from "./context/SiteContext.jsx";

// Main Page Routes
const pages = {
  home: HomePage,
  services: ServicesPage,
  industries: IndustriesPage,
  industry: IndustryDetailPage,
  "ai-generation": AiGenerationPage,
  portfolio: PortfolioPage,
  about: AboutPage,
  blogs: BlogsPage,
  contact: ContactPage,
};

// Individual Service Page Routes
const servicePages = {
  branding: BrandingPage,
  "web-design": WebDesignPage,
  "meme-marketing": MemeMarketingPage,
  "influencer-marketing": InfluencerMarketingPage,
  "video-creation": VideoCreationPage,
  "performance-marketing": PerformanceMarketingPage,
  "concept-shoot": ConceptShootPage,
  "social-media-management": SocialMediaManagementPage,
};

const industryPages = {
  fmcg: FMCGPage,
  jewellery: JewelleryPage,
  hospitality: HospitalityPage,
  "health-sector": HealthSectorPage,
  "real-estate": RealEstatePage,
};

export default function App() {
  const { currentRoute } = useSite();

  const [route, slug] = currentRoute.split(":");

  // Select Main Page or Individual Service Page
  const Page =
  route === "service"
    ? servicePages[slug] || ServicesPage
    : route === "industry"
    ? industryPages[slug] || IndustriesPage
    : pages[route] || HomePage;

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-brand text-white text-[11px] sm:text-xs font-semibold tracking-[0.16em] uppercase py-2 px-4 text-center">
        Architects of Digital Dominance &bull; Creative Growth
        &amp; Commerce Ecosystem &bull; Ahmedabad
      </div>

      {/* Common Header */}
      <Header />

      {/* Dynamic Page Content */}
      <main className="min-h-screen">
        <Page key={currentRoute} slug={slug} />
      </main>

      {/* Common Footer */}
      <Footer />

      {/* Global Modals and Chat */}
      <CaseModal />
      <ArticleModal />
      <StrategyDesk />
    </>
  );
}
