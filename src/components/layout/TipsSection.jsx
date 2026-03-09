// TipsSection.jsx
// "Tips and tutorials" — practical how-to articles.
// Layout: 2x2 grid of medium cards with a "See more" button.
// Some are video tutorials (show play button overlay), some are regular articles.

import { useState } from "react";
import { tipsArticles } from "../../data/articles";
import { ArticleCard } from "./ArticleCard";
import { SectionHeader, SeeMoreButton } from "./SectionHeader";
import { VideoModal } from "./VideoModal";

export function TipsSection() {
  // State for the video modal
  const [activeVideo, setActiveVideo] = useState(null);

  const handleCardClick = (article) => {
    // Only open modal for video articles
    if (article.isVideo) {
      setActiveVideo(article);
    }
    // For regular articles, you'd do navigation here
    // e.g. navigate(`/learn/${article.slug}`)
  };

  return (
    <section id="tips-tutorials" className="py-14 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section heading */}
        <SectionHeader
          title="Tips and tutorials"
          subtitle="Get practical, step-by-step answers to all things crypto"
        />

        {/* 2x2 grid of article cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {tipsArticles.map((article) => (
            <div
              key={article.id}
              onClick={() => handleCardClick(article)}
              className="cursor-pointer"
            >
              <ArticleCard article={article} size="medium" />
            </div>
          ))}
        </div>

        {/* CTA */}
        <SeeMoreButton label="See more tips and tutorials" href="#tips-all" />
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

export default TipsSection;
