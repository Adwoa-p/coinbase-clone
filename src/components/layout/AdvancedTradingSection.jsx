// AdvancedTradingSection.jsx
// "Advanced trading" section — for users who already know the basics.
// Layout: 2 larger cards up top, then 2 more with video overlays, then CTA.

import { useState } from "react";
import { advancedArticles } from "../../data/articles";
import { ArticleCard } from "./ArticleCard";
import { SectionHeader, SeeMoreButton } from "./SectionHeader";
import { VideoModal } from "./VideoModal";

export function AdvancedTradingSection() {
  const [activeVideo, setActiveVideo] = useState(null);

  // Split the articles: first 2 are the regular top pair, next 2 are the video guides
  const topArticles = advancedArticles.slice(0, 2);
  const videoArticles = advancedArticles.slice(2);

  return (
    <section id="advanced-trading" className="py-14 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section heading */}
        <SectionHeader
          title="Advanced trading"
          subtitle="Ready to advance? Learn the tools and terminology you need to take control of your trades."
        />

        {/* Top 2 regular articles */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {topArticles.map((article) => (
            <ArticleCard key={article.id} article={article} size="large" />
          ))}
        </div>

        {/* Bottom 2 video guides */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {videoArticles.map((article) => (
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
        <SeeMoreButton label="See more advanced trading" href="#advanced-all" />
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

export default AdvancedTradingSection;
