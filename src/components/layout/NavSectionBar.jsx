// NavSectionBar.jsx
// The 4-icon nav row: Crypto basics | Tips and tutorials | Advanced trading | Futures
// Sits between the hero and the main content sections.

import { navSections } from "../../data/articles";

// Icon components using simple SVGs — close enough to the original design
// TODO: if you have the Coinbase icon set, swap these out!
const SectionIcon = ({ type }) => {
  const icons = {
    "Crypto basics": (
      // Brain with coin
      <svg viewBox="0 0 40 40" className="w-10 h-10">
        <circle cx="20" cy="20" r="18" fill="#e0f2fe" />
        <circle cx="25" cy="16" r="6" fill="#0ea5e9" />
        <path d="M12 24 Q15 18 20 20 Q25 22 26 24" fill="#0369a1" opacity="0.7" />
        <circle cx="16" cy="26" r="4" fill="#0284c7" />
      </svg>
    ),
    "Tips and tutorials": (
      // Stack of papers / book
      <svg viewBox="0 0 40 40" className="w-10 h-10">
        <rect x="8" y="10" width="24" height="28" rx="2" fill="#fef3c7" />
        <rect x="10" y="8" width="24" height="28" rx="2" fill="#fde68a" />
        <rect x="12" y="6" width="24" height="28" rx="2" fill="#f59e0b" />
        <line x1="16" y1="16" x2="32" y2="16" stroke="white" strokeWidth="2" />
        <line x1="16" y1="21" x2="32" y2="21" stroke="white" strokeWidth="2" />
        <line x1="16" y1="26" x2="26" y2="26" stroke="white" strokeWidth="2" />
      </svg>
    ),
    "Advanced trading": (
      // Candlestick chart
      <svg viewBox="0 0 40 40" className="w-10 h-10">
        <rect x="4" y="4" width="32" height="32" rx="4" fill="#f0fdf4" />
        <rect x="10" y="18" width="4" height="14" rx="1" fill="#16a34a" />
        <line x1="12" y1="14" x2="12" y2="18" stroke="#16a34a" strokeWidth="1.5" />
        <line x1="12" y1="32" x2="12" y2="35" stroke="#16a34a" strokeWidth="1.5" />
        <rect x="19" y="12" width="4" height="10" rx="1" fill="#ef4444" />
        <line x1="21" y1="8" x2="21" y2="12" stroke="#ef4444" strokeWidth="1.5" />
        <line x1="21" y1="22" x2="21" y2="26" stroke="#ef4444" strokeWidth="1.5" />
        <rect x="28" y="16" width="4" height="12" rx="1" fill="#16a34a" />
        <line x1="30" y1="12" x2="30" y2="16" stroke="#16a34a" strokeWidth="1.5" />
        <line x1="30" y1="28" x2="30" y2="32" stroke="#16a34a" strokeWidth="1.5" />
      </svg>
    ),
    "Futures": (
      // Orbit / planet
      <svg viewBox="0 0 40 40" className="w-10 h-10">
        <circle cx="20" cy="20" r="16" fill="#1e1b4b" />
        <circle cx="20" cy="20" r="7" fill="#4f46e5" />
        <ellipse cx="20" cy="20" rx="16" ry="6" fill="none" stroke="#818cf8" strokeWidth="1.5" />
        <circle cx="32" cy="18" r="3" fill="#a5b4fc" />
      </svg>
    ),
  };
  return icons[type] || <div className="w-10 h-10 bg-gray-200 rounded-full" />;
};

export function NavSectionBar() {
  return (
    <div className="border-y border-gray-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center gap-0 divide-x divide-gray-200">
          {navSections.map((section) => (
            <a
              key={section.label}
              href={section.href}
              className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 px-6 sm:px-10 py-4 hover:bg-gray-50 transition-colors group flex-1 sm:flex-none justify-center"
            >
              {/* Icon */}
              <div className="shrink-0">
                <SectionIcon type={section.label} />
              </div>
              {/* Label + "See more" */}
              <div className="text-center sm:text-left">
                <p className="text-sm font-bold text-gray-900 group-hover:text-blue-600 transition-colors whitespace-nowrap">
                  {section.label}
                </p>
                <p className="text-xs text-blue-600 font-medium flex items-center gap-0.5 justify-center sm:justify-start">
                  See more <span>→</span>
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

export default NavSectionBar;
