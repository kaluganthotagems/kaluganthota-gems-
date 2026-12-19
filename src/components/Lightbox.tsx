import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";
import { useEffect } from "react";
import { FadeImage } from "./FadeImage";
import { DiagramPlate } from "./DiagramPlate";
import type { DiagramKey } from "../lib/blogUtils";

interface LightboxProps {
  isOpen: boolean;
  onClose: () => void;
  src?: string;
  diagramKey?: DiagramKey;
  alt: string;
  caption?: string;
  meta?: string;
}

export function Lightbox({ isOpen, onClose, src, diagramKey, alt, caption, meta }: LightboxProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={caption || alt}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/95 backdrop-blur-md p-4 sm:p-8"
          onClick={onClose}
        >
          <button
            type="button"
            className="absolute top-6 right-6 p-2 text-paper/70 hover:text-paper transition-colors z-10 cursor-pointer"
            onClick={onClose}
            aria-label="Close lightbox"
          >
            <X className="h-8 w-8" />
          </button>

          <motion.div
            initial={{ scale: 0.94, opacity: 0, y: 16 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0, y: 8 }}
            transition={{ type: "spring", damping: 28, stiffness: 300 }}
            className="relative max-h-full max-w-5xl w-full flex flex-col items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            {diagramKey ? (
              <div className="w-full max-w-lg overflow-hidden rounded-sm shadow-2xl shadow-black/60">
                <DiagramPlate diagramKey={diagramKey} />
              </div>
            ) : (
              src && (
                <FadeImage
                  src={src}
                  alt={alt}
                  referrerPolicy="no-referrer"
                  className="max-h-[75vh] w-auto object-contain rounded-sm shadow-2xl shadow-black/60"
                />
              )
            )}
            {(caption || meta) && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15, duration: 0.4 }}
                className="mt-6 text-center"
              >
                {caption && (
                  <p className="text-paper/95 font-serif text-xl md:text-2xl max-w-2xl leading-relaxed">
                    {caption}
                  </p>
                )}
                {meta && (
                  <p className="mt-2 text-xs font-mono text-paper/65">
                    {meta}
                  </p>
                )}
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
