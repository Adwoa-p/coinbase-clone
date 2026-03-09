// ArticleCard.jsx
// A reusable card for displaying articles across different sections.
// It handles: regular cards, video cards, dark/light variants, and highlighted link titles.
// Props are pretty self-explanatory but let me know if something's confusing!

import { cn } from "../../lib/utils";
import { Play } from "lucide-react";

// These are placeholder SVG illustrations since we don't have the real images yet.
// TODO: Replace these with actual <img> tags once assets are dropped into /public/images/
const PlaceholderIllustration = ({ dark = false, variant = 0 }) => {
  // A few different geometric shapes to vary the cards visually
  const variants = [
    // Bitcoin-ish
    <svg viewBox="0 0 200 150" className="w-full h-full" key="v0">
      <rect width="200" height="150" fill={dark ? "#1a1a2e" : "#e8f4f8"} />
      <circle cx="100" cy="75" r="45" fill="#f0b90b" />
      <text x="100" y="85" textAnchor="middle" fontSize="36" fontWeight="bold" fill="white">₿</text>
      <rect x="20" y="20" width="30" height="30" rx="4" fill="#16213e" opacity="0.6" />
      <rect x="150" y="100" width="25" height="25" rx="4" fill="#0f3460" opacity="0.5" />
    </svg>,
    // Ethereum-ish
    <svg viewBox="0 0 200 150" className="w-full h-full" key="v1">
      <rect width="200" height="150" fill={dark ? "#1a1a2e" : "#627EEA"} />
      <polygon points="100,20 130,75 100,90 70,75" fill="white" opacity="0.9" />
      <polygon points="100,90 130,75 100,130 70,75" fill="white" opacity="0.6" />
      <circle cx="40" cy="40" r="15" fill="white" opacity="0.2" />
      <circle cx="160" cy="110" r="20" fill="white" opacity="0.15" />
    </svg>,
    // DeFi network
    <svg viewBox="0 0 200 150" className="w-full h-full" key="v2">
      <rect width="200" height="150" fill={dark ? "#0d1117" : "#f0f9ff"} />
      <circle cx="100" cy="75" r="25" fill="#f0b90b" stroke="#e8a200" strokeWidth="2" />
      <circle cx="40" cy="40" r="15" fill="#16a34a" />
      <circle cx="160" cy="40" r="15" fill="#2563eb" />
      <circle cx="40" cy="110" r="15" fill="#dc2626" />
      <circle cx="160" cy="110" r="15" fill="#7c3aed" />
      <line x1="100" y1="50" x2="40" y2="40" stroke={dark ? "#4a5568" : "#cbd5e0"} strokeWidth="1.5" />
      <line x1="100" y1="50" x2="160" y2="40" stroke={dark ? "#4a5568" : "#cbd5e0"} strokeWidth="1.5" />
      <line x1="100" y1="100" x2="40" y2="110" stroke={dark ? "#4a5568" : "#cbd5e0"} strokeWidth="1.5" />
      <line x1="100" y1="100" x2="160" y2="110" stroke={dark ? "#4a5568" : "#cbd5e0"} strokeWidth="1.5" />
    </svg>,
    // Chart / trading
    <svg viewBox="0 0 200 150" className="w-full h-full" key="v3">
      <rect width="200" height="150" fill={dark ? "#0d1117" : "#f8fafc"} />
      <polyline points="20,120 50,90 80,100 110,60 140,70 170,30 190,40" fill="none" stroke="#16a34a" strokeWidth="2.5" />
      <polyline points="20,130 50,115 80,125 110,95 140,105 170,75 190,80" fill="none" stroke="#f0b90b" strokeWidth="2" strokeDasharray="4,2" />
      <line x1="20" y1="20" x2="20" y2="135" stroke={dark ? "#4a5568" : "#e2e8f0"} strokeWidth="1" />
      <line x1="20" y1="135" x2="190" y2="135" stroke={dark ? "#4a5568" : "#e2e8f0"} strokeWidth="1" />
    </svg>,
    // Wallet
    <svg viewBox="0 0 200 150" className="w-full h-full" key="v4">
      <rect width="200" height="150" fill={dark ? "#1a1a2e" : "#fef3c7"} />
      <rect x="40" y="50" width="120" height="80" rx="8" fill={dark ? "#374151" : "#78350f"} />
      <rect x="40" y="65" width="120" height="15" fill={dark ? "#4b5563" : "#92400e"} />
      <circle cx="145" cy="95" r="14" fill="#f0b90b" />
      <circle cx="145" cy="95" r="8" fill="#e8a200" />
    </svg>,
    // Futures / hourglass
    <svg viewBox="0 0 200 150" className="w-full h-full" key="v5">
      <rect width="200" height="150" fill={dark ? "#0d1117" : "#eff6ff"} />
      <polygon points="60,20 140,20 100,75" fill="#3b82f6" />
      <polygon points="60,130 140,130 100,75" fill="#1d4ed8" />
      <ellipse cx="100" cy="20" rx="40" ry="8" fill="#60a5fa" />
      <ellipse cx="100" cy="130" rx="40" ry="8" fill="#1e40af" />
      <circle cx="100" cy="75" r="8" fill="#f0b90b" />
    </svg>,
  ];

  return variants[variant % variants.length];
};

// Video overlay play button — mimics the Coinbase learn video thumbnails
const VideoOverlay = () => (
  <div className="absolute inset-0 flex items-center justify-center">
    <div className="w-14 h-14 rounded-full bg-gray-700/80 flex items-center justify-center backdrop-blur-sm">
      <Play className="w-5 h-5 text-white ml-1" fill="white" />
    </div>
  </div>
);

// Main ArticleCard component
// 'size' can be 'large' (featured 2-col), 'medium' (standard), or 'small' (4-col grid)
export function ArticleCard({
  article,
  size = "medium",
  className,
}) {
  const { category, title, excerpt, isVideo, dark, highlighted, bgColor } = article;

  // Figure out which illustration variant to use based on article id
  const illustrationVariant = (article.id || 0) % 6;

  return (
    <article
      className={cn(
        "group cursor-pointer rounded-lg overflow-hidden",
        size === "large" && "flex flex-col",
        className
      )}
    >
      {/* Thumbnail area */}
      <div
        className={cn(
          "relative overflow-hidden",
          size === "large" && "h-72",
          size === "medium" && "h-44",
          size === "small" && "h-40",
          bgColor || "bg-gray-100"
        )}
      >
        <div className="w-full h-full transition-transform duration-300 group-hover:scale-105">
          <PlaceholderIllustration dark={dark} variant={illustrationVariant} />
        </div>
        {/* Show play button on video cards */}
        {isVideo && <VideoOverlay />}
      </div>

      {/* Text content */}
      <div className={cn("pt-3 pb-2", size !== "small" && "px-0")}>
        {/* Category label (the small uppercase text above the title) */}
        {category && (
          <p className="text-xs font-semibold tracking-widest text-gray-400 uppercase mb-1">
            {category}
          </p>
        )}

        {/* Title — blue if it's a "highlighted" key term link, otherwise black */}
        <h3
          className={cn(
            "font-bold leading-snug transition-colors",
            size === "large" && "text-xl",
            size === "medium" && "text-base",
            size === "small" && "text-sm",
            highlighted
              ? "text-blue-600 group-hover:text-blue-700"
              : "text-gray-900 group-hover:text-blue-600"
          )}
        >
          {title}
        </h3>

        {/* Optional excerpt — only shown on larger cards */}
        {excerpt && size !== "small" && (
          <p className="text-sm text-gray-500 mt-1 line-clamp-2">{excerpt}</p>
        )}
      </div>
    </article>
  );
}

export default ArticleCard;
