import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect } from "react";

export default function Lightbox({ items, index, onClose, onNav }) {
  const item = index != null ? items[index] : null;

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNav(1);
      if (e.key === "ArrowLeft") onNav(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, onNav]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          data-testid="gallery-lightbox"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[160] bg-charcoal/95 backdrop-blur-md flex items-center justify-center p-4 md:p-12"
          onClick={onClose}
        >
          <button onClick={onClose} data-testid="lightbox-close" aria-label="Close"
                  className="absolute top-6 right-6 text-ivory/70 hover:text-gold transition-colors z-10">
            <X size={28} strokeWidth={1} />
          </button>
          <button onClick={(e) => { e.stopPropagation(); onNav(-1); }} data-testid="lightbox-prev" aria-label="Previous"
                  className="absolute left-4 md:left-10 text-ivory/60 hover:text-gold transition-colors z-10">
            <ChevronLeft size={40} strokeWidth={1} />
          </button>
          <button onClick={(e) => { e.stopPropagation(); onNav(1); }} data-testid="lightbox-next" aria-label="Next"
                  className="absolute right-4 md:right-10 text-ivory/60 hover:text-gold transition-colors z-10">
            <ChevronRight size={40} strokeWidth={1} />
          </button>
          <motion.figure
            key={item.src}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="max-h-full text-center"
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
          >
            <img src={item.src} alt={item.title} className="max-h-[78vh] max-w-full object-contain mx-auto border border-ivory/10" />
            <figcaption className="mt-5">
              <span className="font-display text-2xl text-ivory">{item.title}</span>
              <span className="block font-micro text-[10px] tracking-[0.4em] uppercase text-gold mt-2">{item.tag}</span>
            </figcaption>
          </motion.figure>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
