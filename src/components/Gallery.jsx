import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Maximize2, MapPin, Sparkles, Filter, Camera } from 'lucide-react';
import { portfolioCategories, portfolioImages } from '../data/portfolioData';
import { Lightbox } from './Lightbox';

export const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const filteredImages = activeCategory === 'all'
    ? portfolioImages
    : portfolioImages.filter(img => img.category === activeCategory);

  const openLightbox = (index) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  };

  const handleNext = () => {
    setCurrentImageIndex((prev) => (prev + 1) % filteredImages.length);
  };

  const handlePrev = () => {
    setCurrentImageIndex((prev) => (prev - 1 + filteredImages.length) % filteredImages.length);
  };

  return (
    <section id="gallery" className="py-24 bg-[#0a0a0a] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-[0.25em] text-gold-400 font-bold inline-flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5" />
            Curated Portfolio
          </span>
          <h2 className="font-cinzel text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-3 mb-4 tracking-wide">
            Moments Preserved in Gold
          </h2>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed font-light">
            Explore our visual chronicles across royal weddings, heartfelt pre-weddings, intimate portraits, and cinematic celebrations.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
          {portfolioCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2 rounded-full text-xs uppercase tracking-wider font-semibold transition-all duration-300 relative ${
                activeCategory === cat.id
                  ? 'bg-gradient-to-r from-gold-400 to-gold-600 text-black shadow-gold-sm scale-105'
                  : 'bg-dark-900 text-gray-400 hover:text-white border border-white/5 hover:border-gold-500/30'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Empty State: Clean "Photos Coming Soon" Message */}
        {filteredImages.length === 0 ? (
          <div className="py-20 text-center max-w-md mx-auto rounded-2xl bg-dark-900/60 border border-gold-500/20 p-8 shadow-xl">
            <div className="w-16 h-16 rounded-full bg-black/60 border border-gold-500/40 flex items-center justify-center text-gold-400 mx-auto mb-4 shadow-gold-sm">
              <Camera className="w-7 h-7" />
            </div>
            <h3 className="font-cinzel text-xl sm:text-2xl font-bold text-white tracking-wide">
              Photos Coming Soon
            </h3>
            <p className="text-gray-400 text-xs sm:text-sm mt-2 font-light leading-relaxed">
              We are currently curating and uploading authentic client photographs for this category. Stay tuned!
            </p>
          </div>
        ) : (
          <>
            {/* Masonry / Dynamic Grid */}
            <motion.div
              layout
              className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
            >
              <AnimatePresence>
                {filteredImages.map((image, index) => {
                  return (
                    <motion.div
                      layout
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.4 }}
                      key={image.id}
                      onClick={() => openLightbox(index)}
                      className="group relative break-inside-avoid rounded-2xl overflow-hidden border border-white/10 hover:border-gold-500/50 bg-dark-900 cursor-pointer shadow-lg hover:shadow-gold-md transition-all duration-500"
                    >
                      {/* Image with Aspect Ratios */}
                      <div className={`w-full overflow-hidden ${
                        image.aspectRatio === 'tall' ? 'min-h-[440px]' :
                        image.aspectRatio === 'wide' ? 'min-h-[260px]' : 'min-h-[340px]'
                      }`}>
                        <img
                          src={image.image}
                          alt={image.title}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-95 group-hover:brightness-105"
                        />
                      </div>

                      {/* Hover Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-6 flex flex-col justify-end">
                        
                        {/* Top Right Zoom Icon */}
                        <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 border border-gold-400/40 backdrop-blur-md flex items-center justify-center text-gold-400 transform -translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                          <Maximize2 className="w-4 h-4" />
                        </div>

                        {/* Category Tag & Original Work Badge */}
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-[10px] font-bold uppercase tracking-widest text-gold-400 bg-gold-500/10 px-2.5 py-1 rounded-full border border-gold-500/20">
                            {image.category}
                          </span>
                          {image.isOriginal && (
                            <span className="text-[10px] font-bold uppercase tracking-wider text-black bg-gradient-to-r from-gold-300 via-gold-400 to-yellow-200 px-2.5 py-0.5 rounded-full shadow-sm">
                              ✨ Original
                            </span>
                          )}
                        </div>

                        {/* Title */}
                        <h3 className="font-cinzel text-lg sm:text-xl font-bold text-white mt-2 drop-shadow">
                          {image.title}
                        </h3>

                        {/* Subtitle / Quote */}
                        <p className="text-xs text-gray-300 mt-1 line-clamp-2 font-light">
                          {image.subtitle}
                        </p>

                        {/* Location Badge */}
                        <div className="mt-3 flex items-center text-xs text-gold-300 font-medium">
                          <MapPin className="w-3.5 h-3.5 mr-1" />
                          <span>{image.location}</span>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </motion.div>

            {/* Bottom Portfolio Count Info */}
            <div className="mt-12 text-center text-xs text-gray-400 uppercase tracking-widest">
              Displaying <span className="text-gold-400 font-semibold">{filteredImages.length}</span> authentic photographs
            </div>
          </>
        )}

      </div>

      {/* Lightbox Modal */}
      <Lightbox
        isOpen={lightboxOpen}
        currentIndex={currentImageIndex}
        images={filteredImages}
        onClose={() => setLightboxOpen(false)}
        onNext={handleNext}
        onPrev={handlePrev}
      />
    </section>
  );
};
