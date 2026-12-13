import MaplestoneLoader from "@/components/loaders/MaplestoneLoader";
import ModelStage from "@/components/kit/ModelStage";
import HeroMaplestone from "@/components/sections/hero/HeroMaplestone";
import PortfolioMaplestone from "@/components/sections/portfolio/PortfolioMaplestone";
import FinancialsMaplestone from "@/components/sections/financials/FinancialsMaplestone";
import StrategyMaplestone from "@/components/sections/strategy/StrategyMaplestone";
import AboutMaplestone from "@/components/sections/about/AboutMaplestone";
import ContactMaplestone from "@/components/sections/contact/ContactMaplestone";

export default function HomePage() {
  return (
    <>
      <div className="kit-ground" aria-hidden="true" />
      <div className="kit-pattern" aria-hidden="true" />
      <ModelStage
        shape="stack"
        fixed={{ sm: { y: 0.8, scale: 0.7 }, scroll: { rotate: 540, tilt: 14, scale: 0.08, x: 0.05 } }}
        dpr={{ lg: 1.5, sm: 1.25 }}
      />
      <MaplestoneLoader />

      <div id="hero" data-webild-section="HeroMaplestone" data-webild-section-id="HeroMaplestone-1" data-section="hero">
        <HeroMaplestone />
      </div>

      <div id="portefeuille" data-webild-section="PortfolioMaplestone" data-webild-section-id="PortfolioMaplestone-1" data-section="portfolio">
        <PortfolioMaplestone />
      </div>

      <div id="performances" data-webild-section="FinancialsMaplestone" data-webild-section-id="FinancialsMaplestone-1" data-section="financials">
        <FinancialsMaplestone />
      </div>

      <div id="strategie" data-webild-section="StrategyMaplestone" data-webild-section-id="StrategyMaplestone-1" data-section="strategy">
        <StrategyMaplestone />
      </div>

      <div id="apropos" data-webild-section="AboutMaplestone" data-webild-section-id="AboutMaplestone-1" data-section="about">
        <AboutMaplestone />
      </div>

      <div id="contact" data-webild-section="ContactMaplestone" data-webild-section-id="ContactMaplestone-1" data-section="contact">
        <ContactMaplestone />
      </div>
    </>
  );
}
