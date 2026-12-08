import Hero from "../components/Hero.jsx";
import Marquee from "../components/Marquee.jsx";
import FlagshipSpotlight from "../components/FlagshipSpotlight.jsx";
import Philosophy from "../components/Philosophy.jsx";
import ServicesGrid from "../components/ServicesGrid.jsx";
import TechnicalSwitcher from "../components/TechnicalSwitcher.jsx";
import FeaturedPortfolio from "../components/FeaturedPortfolio.jsx";
import IndustriesGrid from "../components/IndustriesGrid.jsx";
import Process from "../components/Process.jsx";
import FAQ from "../components/FAQ.jsx";
import FinalCTA from "../components/FinalCTA.jsx";

export default function HomePage() {
 return <div className="page-enter">
  <Hero />
  <Marquee />
  <FlagshipSpotlight />
  <Philosophy />
  <ServicesGrid />  
  <FeaturedPortfolio />
  <IndustriesGrid />
  <Process />
  <FAQ />
  <FinalCTA />
 </div>;
}
