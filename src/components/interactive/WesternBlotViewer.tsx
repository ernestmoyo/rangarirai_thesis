import { useState } from "react";
import { ZoomIn, X } from "lucide-react";

interface WesternBlotViewerProps {
  src: string;
  alt: string;
  caption?: string;
}

export default function WesternBlotViewer({ src, alt, caption }: WesternBlotViewerProps) {
  const [zoomed, setZoomed] = useState(false);

  return (
    <>
      <div
        className="relative group cursor-zoom-in bg-neutral-50 dark:bg-neutral-900 rounded-xl overflow-hidden border border-neutral-200 dark:border-neutral-700"
        onClick={() => setZoomed(true)}
      >
        <img
          src={src}
          alt={alt}
          className="w-full h-auto object-contain p-3"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
          <ZoomIn className="w-6 h-6 text-white opacity-0 group-hover:opacity-70 transition-opacity drop-shadow-lg" />
        </div>
        {caption && (
          <p className="text-xs text-neutral-500 dark:text-neutral-400 px-3 pb-3">{caption}</p>
        )}
      </div>

      {zoomed && (
        <div className="figure-overlay" onClick={() => setZoomed(false)}>
          <button
            onClick={() => setZoomed(false)}
            className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
          <img src={src} alt={alt} className="max-w-[90vw] max-h-[90vh] object-contain" />
        </div>
      )}
    </>
  );
}
