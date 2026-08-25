import React from 'react';
import { X, Calendar, Tag, ExternalLink } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';

export const MediaModal: React.FC = () => {
  const { selectedMedia, setSelectedMedia } = usePortfolio();

  if (!selectedMedia) return null;

  return (
    <div
      id="media-modal-backdrop"
      onClick={() => setSelectedMedia(null)}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/90 backdrop-blur-lg animate-in fade-in duration-200"
    >
      <div
        id="media-modal-content"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl rounded-3xl bg-white dark:bg-[#070913] border border-slate-200 dark:border-cyan-500/30 text-slate-900 dark:text-white shadow-2xl overflow-hidden p-6 sm:p-8 animate-in zoom-in-95 duration-200"
      >
        <button
          onClick={() => setSelectedMedia(null)}
          className="absolute top-5 right-5 z-10 p-2.5 rounded-full bg-slate-900/80 text-white hover:bg-slate-800 transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        {/* High-res Image */}
        <div className="relative max-h-[60vh] w-full rounded-2xl overflow-hidden bg-slate-950 mb-6 flex items-center justify-center">
          <img
            src={selectedMedia.imageUrl}
            alt={selectedMedia.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-contain max-h-[60vh]"
          />
        </div>

        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <span className="px-3 py-1 rounded-lg text-xs font-mono font-semibold bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
              {selectedMedia.category}
            </span>
            <span className="text-xs font-mono text-slate-500 dark:text-slate-400 flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-cyan-500" />
              {selectedMedia.date}
            </span>
          </div>

          <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-2">
            {selectedMedia.title}
          </h3>

          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed mb-4 font-light">
            {selectedMedia.caption}
          </p>

          {selectedMedia.tags && selectedMedia.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-200 dark:border-slate-800">
              {selectedMedia.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-0.5 rounded-md text-xs font-mono text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
