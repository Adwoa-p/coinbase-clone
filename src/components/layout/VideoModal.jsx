// VideoModal.jsx
// A simple modal that pops up when you click a video card.
// Right now it just shows an iframe with a YouTube embed placeholder.
// In production, you'd hook this up to your actual video hosting (Wistia, Vimeo, etc.)

import { useEffect } from "react";
import { X } from "lucide-react";

export function VideoModal({ isOpen, onClose, title }) {
  // Close on Escape key — good UX habit!
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
      // Prevent scrolling behind the modal
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    // Backdrop — click outside to close
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    >
      {/* Modal box — stop propagation so clicking inside doesn't close it */}
      <div
        className="relative w-full max-w-3xl mx-4 bg-gray-900 rounded-xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-10 w-8 h-8 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center text-white transition-colors"
          aria-label="Close video"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Video title */}
        <div className="px-4 pt-4 pb-2">
          <p className="text-xs uppercase tracking-widest text-gray-400 font-semibold mb-1">
            Video Tutorial
          </p>
          <h3 className="text-white font-bold text-lg">{title}</h3>
        </div>

        {/* 16:9 iframe wrapper — TODO: replace src with real video URL */}
        <div className="relative pb-[56.25%] h-0">
          <div className="absolute inset-0 flex items-center justify-center bg-gray-800">
            <div className="text-center text-gray-400">
              <div className="w-20 h-20 rounded-full bg-gray-700 flex items-center justify-center mx-auto mb-3">
                <span className="text-4xl">▶</span>
              </div>
              <p className="text-sm font-medium text-gray-300">{title}</p>
              <p className="text-xs text-gray-500 mt-1">
                🎬 Real video coming soon — drop your embed URL in VideoModal.jsx!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default VideoModal;
