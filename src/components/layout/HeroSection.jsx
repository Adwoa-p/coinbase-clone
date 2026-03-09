// HeroSection.jsx
// The top section of the learn page — featured video on the left, popular links on the right.
// Matches the "Crypto questions, answered" layout from the screenshots.

import { useState } from "react";
import { Play } from "lucide-react";
import { featuredArticle, popularArticles } from "../../data/articles";
import { VideoModal } from "./VideoModal";

// SVG illustration for the featured video thumbnail
// It's a simplified version of the Mondrian-style grid thing from the screenshot
const FeaturedThumbnail = () => (
  <svg viewBox="0 0 600 340" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
    <rect width="600" height="340" fill="#b8c4bb" />
    {/* Browser chrome top bar */}
    <rect x="80" y="40" width="440" height="260" rx="4" fill="white" />
    <rect x="80" y="40" width="440" height="28" fill="#2d2d2d" rx="4" />
    <circle cx="98" cy="54" r="5" fill="#ff5f57" />
    <circle cx="114" cy="54" r="5" fill="#febc2e" />
    <circle cx="130" cy="54" r="5" fill="#28c840" />
    {/* Colorful blocks (Mondrian vibe) */}
    <rect x="80" y="68" width="160" height="80" fill="#1a1a1a" />
    <rect x="80" y="148" width="160" height="60" fill="#3b82f6" />
    <rect x="80" y="208" width="80" height="92" fill="#ef4444" />
    <rect x="160" y="208" width="80" height="92" fill="#f59e0b" />
    <rect x="240" y="68" width="280" height="232" fill="#f3f4f6" />
    {/* Grid lines on the right side */}
    {[0, 1, 2, 3, 4, 5, 6].map((i) => (
      <line key={`h${i}`} x1="240" y1={68 + i * 33} x2="520" y2={68 + i * 33} stroke="#e5e7eb" strokeWidth="1" />
    ))}
    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
      <line key={`v${i}`} x1={240 + i * 40} y1="68" x2={240 + i * 40} y2="300" stroke="#e5e7eb" strokeWidth="1" />
    ))}
    {/* Checkmarks on the grid */}
    <circle cx="320" cy="220" r="16" fill="#f59e0b" />
    <text x="320" y="225" textAnchor="middle" fontSize="14" fill="white">✓</text>
    <circle cx="380" cy="150" r="12" fill="#6b7280" opacity="0.7" />
    <text x="380" y="155" textAnchor="middle" fontSize="10" fill="white">✓</text>
  </svg>
);

export function HeroSection() {
  // Track whether the video modal is open and which video to play
  const [videoOpen, setVideoOpen] = useState(false);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Page heading */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
          Crypto questions, answered
        </h1>
        <p className="text-gray-500 mt-2 max-w-lg mx-auto text-sm">
          Beginner guides, practical tips, and market updates for first-timers,
          experienced investors, and everyone in between
        </p>
      </div>

      {/* Featured + Popular grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* ── Left: Featured article (takes up 2/3) ── */}
        <div className="lg:col-span-2">
          <h2 className="text-sm font-bold text-gray-900 mb-3 uppercase tracking-wide">
            Featured
          </h2>

          {/* Video thumbnail — click to open modal */}
          <button
            onClick={() => setVideoOpen(true)}
            className="relative w-full rounded-xl overflow-hidden group cursor-pointer"
            aria-label={`Play: ${featuredArticle.title}`}
          >
            <div className="w-full h-85 sm:h-95">
              <FeaturedThumbnail />
            </div>

            {/* Play button overlay */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-gray-700/80 flex items-center justify-center backdrop-blur-sm group-hover:bg-gray-600/90 transition-colors">
                <Play className="w-7 h-7 text-white ml-1" fill="white" />
              </div>
            </div>
          </button>

          {/* Article meta below the thumbnail */}
          <div className="mt-4">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-1">
              {featuredArticle.type}
            </p>
            <h3 className="text-xl font-extrabold text-gray-900 hover:text-blue-600 cursor-pointer transition-colors">
              {featuredArticle.title}
            </h3>
            <p className="text-sm text-gray-500 mt-1">{featuredArticle.excerpt}</p>
          </div>
        </div>

        {/* ── Right: Popular articles list ── */}
        <div className="lg:col-span-1">
          <h2 className="text-sm font-bold text-gray-900 mb-3 uppercase tracking-wide">
            Popular
          </h2>

          <ul className="divide-y divide-gray-100">
            {popularArticles.map((article) => (
              <li key={article.id}>
                <a
                  href={`#${article.slug}`}
                  className="block py-4 group"
                >
                  {/* Category */}
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-0.5">
                    {article.category}
                  </p>
                  {/* Title */}
                  <p className="text-sm font-bold text-gray-900 group-hover:text-blue-600 transition-colors leading-snug">
                    {article.title}
                  </p>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Video modal — pops up when featured video is clicked */}
      <VideoModal
        isOpen={videoOpen}
        onClose={() => setVideoOpen(false)}
        title={featuredArticle.title}
      />
    </section>
  );
}

export default HeroSection;
