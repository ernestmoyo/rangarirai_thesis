import { useState } from "react";
import { motion } from "framer-motion";
import { ZoomIn, X } from "lucide-react";
import { useAudience } from "../../contexts/AudienceContext";
import type { FigureInfo } from "../data/figureData";

interface FigureCardProps {
  figure: FigureInfo;
  className?: string;
}

export default function FigureCard({ figure, className = "" }: FigureCardProps) {
  const [zoomed, setZoomed] = useState(false);
  const { isExpert } = useAudience();

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        className={`bg-white dark:bg-neutral-800 rounded-2xl overflow-hidden shadow-lg border border-neutral-200 dark:border-neutral-700 ${className}`}
      >
        {/* Image */}
        <div
          className="relative group cursor-zoom-in bg-neutral-50 dark:bg-neutral-900 p-4"
          onClick={() => setZoomed(true)}
        >
          <img
            src={figure.imageFile}
            alt={figure.altText}
            className="w-full h-auto object-contain max-h-80"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
            <ZoomIn className="w-8 h-8 text-white opacity-0 group-hover:opacity-80 transition-opacity drop-shadow-lg" />
          </div>
        </div>

        {/* Caption */}
        <div className="p-5">
          <p className="text-xs font-semibold text-primary-600 dark:text-primary-400 uppercase tracking-wider mb-1">
            {figure.figureNumber}
          </p>
          <h3 className="text-base font-bold text-neutral-900 dark:text-white mb-2">
            {figure.title}
          </h3>
          <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
            {isExpert ? figure.expertCaption : figure.caption}
          </p>
        </div>
      </motion.div>

      {/* Zoom overlay */}
      {zoomed && (
        <div
          className="figure-overlay"
          onClick={() => setZoomed(false)}
        >
          <button
            onClick={() => setZoomed(false)}
            className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors"
            aria-label="Close zoom"
          >
            <X className="w-6 h-6" />
          </button>
          <img
            src={figure.imageFile}
            alt={figure.altText}
            className="max-w-[90vw] max-h-[90vh] object-contain"
          />
          <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/80 text-sm bg-black/50 px-4 py-2 rounded-lg">
            {figure.figureNumber}: {figure.title}
          </p>
        </div>
      )}
    </>
  );
}
