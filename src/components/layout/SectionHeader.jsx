// SectionHeader.jsx
// Simple reusable section header with a title, subtitle, and optional "See more" button.
// Used for: Crypto basics, Tips and tutorials, Advanced trading, Futures, All Things Wallet

import { ArrowRight } from "lucide-react";
import { cn } from "../../lib/utils";

export function SectionHeader({ title, subtitle,className }) {
  return (
    <div className={cn("text-center mb-10", className)}>
      <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">{title}</h2>
      {subtitle && (
        <p className="text-gray-500 mt-2 text-sm">{subtitle}</p>
      )}
    </div>
  );
}

// The blue "See more X >" button used throughout the page
export function SeeMoreButton({ label, href = "#", className }) {
  return (
    <div className={cn("flex justify-center mt-8", className)}>
      <a
        href={href}
        className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-6 py-3 rounded-md transition-colors"
      >
        {label}
        <ArrowRight className="w-4 h-4" />
      </a>
    </div>
  );
}

export default SectionHeader;
