import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut, MapPin, Sparkles } from 'lucide-react';

export const Lightbox = ({ isOpen, currentIndex, images, onClose, onNext, onPrev }) => {
  const [isZoomed, setIsZoomed] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNext();
      if (e.key === 'ArrowLeft') onPrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onNext, onPrev, onClose]);

  useEffect(() => {
    setIsZoomed(false);
  }, [currentIndex]);

  if (!isOpen || !images || images.length === 0) return null;

  const currentImage = images[currentIndex];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-2xl"
      >
        {/* Top Control Bar */}
        <div className="absolute top-0 inset-x-0 p-4 sm:p-6 flex items-center justify-between z-50 bg-gradient-to-b from-black/80 to-transparent">
          <div className="flex items-center gap-3">
            <span className="text-xs uppercase tracking-widest text-gold-400 font-semibold px-3 py-1 rounded-full border border-gold-500/30 bg-black/60">
              {currentImage.category}
            </span>
            {currentImage.isOriginal && (
              <span className="text-xs uppercase tracking-widest text-black font-bold px-3 py-1 rounded-full bg-gradient-to-r from-yellow-300 via-gold-400 to-amber-500 shadow-gold-sm">
                ✨ Original Work
              </span>
            )}
            <span className="text-xs text-gray-400 font-mono">
              {currentIndex + 1} / {images.length}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsZoomed(!isZoomed)}
              className="p-2.5 rounded-full bg-dark-900/80 hover:bg-gold-500/20 text-gray-300 hover:text-gold-300 border border-white/10 transition-colors"
              title={isZoomed ? "Zoom Out" : "Zoom In"}
            >
              {isZoomed ? <ZoomOut className="w-5 h-5" /> : <ZoomIn className="w-5 h-5" />}
            </button>
            <button
              onClick={onClose}
              className="p-2.5 rounded-full bg-dark-900/80 hover:bg-red-500/20 text-gray-300 hover:text-red-400 border border-white/10 transition-colors"
              title="Close Preview (ESC)"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Navigation Previous Button */}
        <button
          onClick={onPrev}
          className="absolute left-3 sm:left-6 z-50 p-3 sm:p-4 rounded-full bg-black/60 hover:bg-gold-500/20 text-white hover:text-gold-300 border border-gold-500/30 transition-all hover:scale-110"
          aria-label="Previous Image"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        {/* Navigation Next Button */}
        <button
          onClick={onNext}
          className="absolute right-3 sm:right-6 z-50 p-3 sm:p-4 rounded-full bg-black/60 hover:bg-gold-500/20 text-white hover:text-gold-300 border border-gold-500/30 transition-all hover:scale-110"
          aria-label="Next Image"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Main Image Frame */}
        <div className="relative max-w-6xl max-h-[82vh] w-full mx-auto px-4 sm:px-12 flex flex-col items-center justify-center">
          <motion.div
            key={currentImage.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className={`relative overflow-hidden rounded-xl border border-gold-500/20 shadow-2xl transition-all duration-300 ${
              isZoomed ? 'cursor-zoom-out max-h-[88vh] scale-110' : 'cursor-zoom-in max-h-[72vh]'
            }`}
            onClick={() => setIsZoomed(!isZoomed)}
          >
            <img
              src={currentImage.image}
              alt={currentImage.title}
              className="max-h-[72vh] w-auto object-contain mx-auto select-none"
            />
          </motion.div>

          {/* Bottom Caption & Location */}
          <div className="mt-4 text-center max-w-xl">
            <h3 className="font-cinzel text-lg sm:text-xl font-bold text-white tracking-wide">
              {currentImage.title}
            </h3>
            <p className="text-xs sm:text-sm text-gray-300 mt-1 italic font-playfair">
              {currentImage.subtitle}
            </p>
            <div className="mt-2 inline-flex items-center gap-1.5 text-xs text-gold-400 font-medium">
              <MapPin className="w-3.5 h-3.5" />
              <span>{currentImage.location}</span>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
