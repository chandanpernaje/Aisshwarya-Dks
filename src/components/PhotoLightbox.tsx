import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';

export interface LightboxImage {
  src: string;
  alt: string;
  clarityClass?: string;
}

interface PhotoLightboxProps {
  image: LightboxImage | null;
  onClose: () => void;
}

export function PhotoLightbox({ image, onClose }: PhotoLightboxProps) {
  useEffect(() => {
    if (!image) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [image, onClose]);

  return (
    <AnimatePresence>
      {image && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={image.alt}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          onClick={onClose}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-plum-950/92 p-4 backdrop-blur-md sm:p-8"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="fixed top-5 right-5 z-[60] flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-plum-900/80 text-white/90 transition-colors hover:border-peach-400/60 hover:bg-plum-800 hover:text-peach-300"
          >
            <X className="h-5 w-5" />
          </button>

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[88vh] max-w-[92vw] overflow-hidden rounded-2xl border border-white/15 bg-plum-900 shadow-2xl"
          >
            <img
              src={image.src}
              alt={image.alt}
              referrerPolicy="no-referrer"
              className={`block max-h-[88vh] w-auto object-contain ${image.clarityClass ?? 'photo-clarity-hero'}`}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
