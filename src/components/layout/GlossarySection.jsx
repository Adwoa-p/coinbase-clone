// GlossarySection.jsx
// The "What is..." section with clickable pill tags (Bitcoin, Blockchain, etc.)
// Sits between Crypto basics and Tips & tutorials in the original design.
// The grey background helps it visually break up the page — nice subtle touch from Coinbase!

import { useState } from "react";
import { glossaryTerms } from "../../data/articles";
import { cn } from "../../lib/utils";

export function GlossarySection() {
  // Track which term is "selected" for a visual active state
  // In a real app, this would navigate to the glossary article
  const [selected, setSelected] = useState(null);

  return (
    <section className="bg-gray-100 py-14">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

        {/* Section heading */}
        <h2 className="text-3xl font-extrabold text-gray-900 mb-8">What is...</h2>

        {/* Pill tags */}
        {/* flex-wrap centers them nicely at any screen width */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {glossaryTerms.map((term) => (
            <button
              key={term}
              onClick={() => setSelected(term === selected ? null : term)}
              className={cn(
                "px-4 py-2 rounded-md text-sm font-semibold border transition-all",
                selected === term
                  ? "bg-blue-600 border-blue-600 text-white shadow-sm"
                  : "bg-white border-gray-200 text-gray-800 hover:border-blue-400 hover:text-blue-600"
              )}
            >
              {term}
            </button>
          ))}
        </div>

        {/* Show a small hint when a term is selected */}
        {selected && (
          <p className="text-sm text-gray-500 mb-6 animate-pulse">
            📖 Navigate to the <strong>"{selected}"</strong> article →
          </p>
        )}

        {/* "See more" button */}
        <button className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-6 py-3 rounded-md transition-colors">
          See more
        </button>
      </div>
    </section>
  );
}

export default GlossarySection;
