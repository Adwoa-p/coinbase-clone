import  Navbar  from "../components/layout/Navbar";
import { HeroSection } from "../components/layout/HeroSection";
import { NavSectionBar } from "../components/layout/NavSectionBar";
import { CryptoBasicsSection } from "../components/layout/CryptoBasicsSection";
import { GlossarySection } from "../components/layout/GlossarySection";
import { TipsSection } from "../components/layout/TipsSection";
import { AdvancedTradingSection } from "../components/layout/AdvancedTradingSection";
import { FuturesSection } from "../components/layout/FuturesSection";
import { WalletSection } from "../components/layout/WalletSection";
import Footer  from "../components/layout/Footer";

function Learn() {
  return (
    // min-h-screen makes sure the footer is always pushed to the bottom
    <div className="min-h-screen bg-white font-sans antialiased">

      {/* Sticky top nav */}
      <Navbar />

      {/* Main page content */}
      <main className="">
        {/* Hero: "Crypto questions, answered" */}
        <HeroSection />

        {/* Category nav row: Crypto basics | Tips | Advanced | Futures */}
        <NavSectionBar />

        {/* Content sections — ordered to match the original page scroll */}
        <CryptoBasicsSection />
        <GlossarySection />
        <TipsSection />
        <AdvancedTradingSection />
        <FuturesSection />
        <WalletSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default Learn
