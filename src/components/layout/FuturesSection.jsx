// FuturesSection.jsx
// "Futures" section — the visually distinct dark/geometric cards from screenshots 8 & 9.
// The original design uses very bold black + blue geometric illustrations.
// I've made abstract SVG placeholders that capture the same aesthetic until we get real assets.

import { futuresArticles } from "../../data/articles";
import { SectionHeader, SeeMoreButton } from "./SectionHeader";

// Abstract geometric SVG for each futures card — inspired by the bold blue/black design
const FuturesIllustration = ({ index }) => {
  // Different geometric compositions for variety across the 4 cards
  const compositions = [
    // Card 1: Concentric arcs (like the "rooted in agriculture" card)
    <svg viewBox="0 0 340 200" key="f1" xmlns="http://www.w3.org/2000/svg">
      <rect width="340" height="200" fill="#0d0d0d" />
      <rect width="170" height="200" fill="#2563eb" />
      {/* Concentric white arcs on the left */}
      {[20, 35, 50, 65, 80, 95].map((r, i) => (
        <path key={i} d={`M ${170 - r},200 A ${r} ${r} 0 0 1 ${170},${200 - r}`} fill="none" stroke="white" strokeWidth="1.2" opacity={0.6 + i * 0.05} />
      ))}
      {/* Labels (mimicking the original) */}
      <text x="185" y="80" fill="white" fontSize="9" fontFamily="monospace" opacity="0.7">FUTURES CONTRACT</text>
      <text x="185" y="92" fill="white" fontSize="8" fontFamily="monospace" opacity="0.5">$6,000 ($600 × 10)</text>
      <text x="185" y="130" fill="#60a5fa" fontSize="8" fontFamily="monospace">CORN</text>
      <text x="185" y="142" fill="white" fontSize="8" fontFamily="monospace" opacity="0.5">$200</text>
      <text x="185" y="155" fill="#4ade80" fontSize="7" fontFamily="monospace">+11% ▲</text>
      <text x="12" y="120" fill="white" fontSize="8" fontFamily="monospace" opacity="0.7">ROOTED IN</text>
      <text x="12" y="132" fill="white" fontSize="8" fontFamily="monospace" opacity="0.7">AGRICULTURE</text>
      <text x="12" y="170" fill="white" fontSize="7" fontFamily="monospace" opacity="0.4">EST-1600</text>
      {/* Price tag */}
      <rect x="8" y="10" width="60" height="18" rx="2" fill="#ef4444" opacity="0.9" />
      <text x="13" y="22" fill="white" fontSize="7" fontFamily="monospace">▼ $6,000</text>
    </svg>,

    // Card 2: Large circle arc (contract expiration)
    <svg viewBox="0 0 340 200" key="f2" xmlns="http://www.w3.org/2000/svg">
      <rect width="340" height="200" fill="#0d0d0d" />
      <rect x="170" y="0" width="170" height="200" fill="#2563eb" />
      {/* Large arc */}
      <circle cx="340" cy="0" r="200" fill="none" stroke="#93c5fd" strokeWidth="60" opacity="0.3" />
      <circle cx="340" cy="0" r="120" fill="none" stroke="#1d4ed8" strokeWidth="40" />
      {/* Labels */}
      <text x="15" y="50" fill="white" fontSize="8" fontFamily="monospace" opacity="0.6">CONTRACT</text>
      <text x="15" y="62" fill="white" fontSize="8" fontFamily="monospace" opacity="0.6">EXPIRATION</text>
      <text x="15" y="74" fill="#60a5fa" fontSize="8" fontFamily="monospace">BITF27</text>
      <text x="15" y="110" fill="white" fontSize="8" fontFamily="monospace" opacity="0.6">BTC</text>
      <text x="15" y="122" fill="white" fontSize="8" fontFamily="monospace">$100,000</text>
      <text x="15" y="134" fill="#4ade80" fontSize="7" fontFamily="monospace">+1.673% ▲</text>
      <text x="180" y="110" fill="white" fontSize="9" fontFamily="monospace" opacity="0.8">FUTURES</text>
      <text x="180" y="122" fill="white" fontSize="9" fontFamily="monospace" opacity="0.8">CONTRACTS</text>
      <text x="180" y="136" fill="white" fontSize="8" fontFamily="monospace" opacity="0.5">$1,000</text>
      <text x="180" y="148" fill="white" fontSize="7" fontFamily="monospace" opacity="0.4">($100,000 × 10)</text>
    </svg>,

    // Card 3: Roll / close composition
    <svg viewBox="0 0 340 200" key="f3" xmlns="http://www.w3.org/2000/svg">
      <rect width="340" height="200" fill="#0d0d0d" />
      <rect x="0" y="0" width="170" height="200" fill="#2563eb" />
      {/* Big white circle */}
      <circle cx="250" cy="130" r="90" fill="white" />
      {/* Small blue circle */}
      <circle cx="160" cy="170" r="40" fill="#1e40af" />
      <text x="60" y="120" fill="white" fontSize="8" fontFamily="monospace">CONTRACT</text>
      <text x="60" y="132" fill="white" fontSize="8" fontFamily="monospace">EXPIRATION</text>
      <text x="60" y="144" fill="#bfdbfe" fontSize="8" fontFamily="monospace">BITF27</text>
      <text x="60" y="164" fill="white" fontSize="9" fontFamily="monospace" fontWeight="bold">FUTURES</text>
      <text x="60" y="176" fill="white" fontSize="9" fontFamily="monospace" fontWeight="bold">CONTRACTS</text>
      <text x="60" y="186" fill="#bfdbfe" fontSize="8" fontFamily="monospace">CLOSE</text>
      <text x="160" y="190" fill="white" fontSize="7" fontFamily="monospace">FUTURES</text>
    </svg>,

    // Card 4: Price target / ETH chart
    <svg viewBox="0 0 340 200" key="f4" xmlns="http://www.w3.org/2000/svg">
      <rect width="340" height="200" fill="#0d0d0d" />
      {/* Chart area */}
      <polyline points="20,160 60,140 100,150 140,110 180,120 220,80 260,90 300,50" fill="none" stroke="#4ade80" strokeWidth="1.5" opacity="0.7" />
      {/* Tick marks on x-axis */}
      {[40, 80, 120, 160, 200, 240, 280].map((x) => (
        <line key={x} x1={x} y1="170" x2={x} y2="175" stroke="#6b7280" strokeWidth="1" />
      ))}
      <line x1="20" y1="170" x2="320" y2="170" stroke="#374151" strokeWidth="1" />
      {/* ETH price box */}
      <rect x="10" y="10" width="100" height="50" rx="3" fill="#1f2937" />
      <text x="18" y="28" fill="white" fontSize="9" fontFamily="monospace">ETH</text>
      <text x="18" y="42" fill="white" fontSize="11" fontFamily="monospace" fontWeight="bold">$3,519.41</text>
      <text x="18" y="54" fill="#4ade80" fontSize="8" fontFamily="monospace">+23% ▲</text>
      {/* Price target callout */}
      <rect x="200" y="100" width="130" height="70" rx="3" fill="#2563eb" />
      <text x="210" y="118" fill="white" fontSize="8" fontFamily="monospace" fontWeight="bold">PRICE TARGET</text>
      <text x="210" y="130" fill="white" fontSize="9" fontFamily="monospace">$2,000</text>
      <text x="210" y="148" fill="#bfdbfe" fontSize="7" fontFamily="monospace">HEDGE IF</text>
      <text x="210" y="158" fill="#bfdbfe" fontSize="7" fontFamily="monospace">DROPS BELOW</text>
      <text x="210" y="168" fill="#bfdbfe" fontSize="7" fontFamily="monospace">$2,000</text>
    </svg>,
  ];

  return compositions[index] || compositions[0];
};

export function FuturesSection() {
  return (
    <section id="futures" className="py-14 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section heading */}
        <SectionHeader
          title="Futures"
          subtitle="New to futures trading? Get up to speed on the basics."
        />

        {/* 2x2 grid of futures cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {futuresArticles.map((article, index) => (
            <article
              key={article.id}
              className="group cursor-pointer"
            >
              {/* Dark geometric thumbnail */}
              <div className="rounded-xl overflow-hidden h-48 transition-transform duration-300 group-hover:scale-[1.02]">
                <FuturesIllustration index={index} />
              </div>

              {/* Title — no category label on futures cards (matches original) */}
              <h3 className="mt-3 font-bold text-gray-900 group-hover:text-blue-600 transition-colors leading-snug">
                {article.title}
              </h3>
            </article>
          ))}
        </div>

        {/* CTA */}
        <SeeMoreButton label="See more about futures" href="#futures-all" />
      </div>
    </section>
  );
}

export default FuturesSection;
