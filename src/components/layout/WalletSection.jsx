// WalletSection.jsx
// "All Things Wallet" — earn yield, dive into crypto apps, control your holdings.
// Layout from screenshots 9 & 10: 2 large featured cards, then 2 more medium cards below.

import { useState } from "react";
import { walletArticles } from "../../data/articles";
import { ArticleCard } from "./ArticleCard";
import { SectionHeader, SeeMoreButton } from "./SectionHeader";
import { VideoModal } from "./VideoModal";

export function WalletSection() {
  const [activeVideo, setActiveVideo] = useState(null);

  // First 2 are the large featured ones, last 2 are the medium cards below
  const featuredWallet = walletArticles.slice(0, 2);
  const moreWallet = walletArticles.slice(2);

  return (
    <section id="wallet" className="py-14 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section heading */}
        <SectionHeader
          title="All Things Wallet"
          subtitle="Earn yield, dive into crypto apps, control your holdings, and much more"
        />

        {/* Top 2 large cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {featuredWallet.map((article) => (
            <div
              key={article.id}
              onClick={() => article.isVideo && setActiveVideo(article)}
              className={article.isVideo ? "cursor-pointer" : ""}
            >
              <ArticleCard article={article} size="large" />
            </div>
          ))}
        </div>

        {/* Bottom 2 medium cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {moreWallet.map((article) => (
            <div
              key={article.id}
              onClick={() => article.isVideo && setActiveVideo(article)}
              className={article.isVideo ? "cursor-pointer" : ""}
            >
              <ArticleCard article={article} size="large" />
            </div>
          ))}
        </div>

        {/* CTA */}
        <SeeMoreButton label="See more Wallet articles" href="#wallet-all" />
      </div>

      {/* Video modal */}
      <VideoModal
        isOpen={!!activeVideo}
        onClose={() => setActiveVideo(null)}
        title={activeVideo?.title || ""}
      />
    </section>
  );
}

export default WalletSection;
