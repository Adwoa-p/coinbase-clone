// CryptoBasicsSection.jsx
// The "Crypto basics" content section — matches the layout from screenshots 2 & 3.
// Layout: 2 large featured cards up top, then 4 smaller cards in a row, then "See more" button.

import { cryptoBasicsArticles } from "../../data/articles";
import { ArticleCard } from "./ArticleCard";
import { SectionHeader, SeeMoreButton } from "./SectionHeader";

export function CryptoBasicsSection() {
  // Split articles: first 2 are the large featured ones, next 4 go in the small grid
  const [featured1, featured2, ...rest] = cryptoBasicsArticles;

  return (
    <section id="crypto-basics" className="py-14 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section heading */}
        <SectionHeader
          title="Crypto basics"
          subtitle="New to crypto? Not for long — start with these guides and explainers"
        />

        {/* Top 2 large featured cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <ArticleCard article={featured1} size="large" />
          <ArticleCard article={featured2} size="large" />
        </div>

        {/* Bottom 4 smaller cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {rest.map((article) => (
            <ArticleCard key={article.id} article={article} size="small" />
          ))}
        </div>

        {/* CTA */}
        <SeeMoreButton label="See more crypto basics" href="#crypto-basics-all" />
      </div>
    </section>
  );
}

export default CryptoBasicsSection;
