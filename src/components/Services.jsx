import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  HeartHandshake, 
  Flame, 
  Video, 
  Sparkles, 
  Crown, 
  User, 
  Gift, 
  Heart, 
  Calendar, 
  Layers, 
  ArrowRight,
  Check,
  Maximize2,
  MapPin,
  Camera,
  Film,
  Award,
  ShieldCheck,
  PhoneCall
} from 'lucide-react';
import { servicesCategories, servicesData } from '../data/servicesData';
import { Lightbox } from './Lightbox';

const iconMap = {
  HeartHandshake,
  Flame,
  Video,
  Sparkles,
  Crown,
  User,
  Gift,
  Heart,
  Calendar,
  Layers
};

export const Services = ({ onSelectService }) => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const filteredServices = activeCategory === 'all'
    ? servicesData
    : servicesData.filter(service => service.category === activeCategory);

  // Map services into Lightbox compatible image format
  const lightboxImages = filteredServices.map(service => ({
    id: service.id,
    title: service.title,
    subtitle: `${service.tagline} • ${service.photoTitle}`,
    image: service.image,
    category: service.category,
    location: service.location,
    isOriginal: true
  }));

  const openPreview = (index, e) => {
    if (e) e.stopPropagation();
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const handleNext = () => {
    setLightboxIndex(prev => (prev + 1) % lightboxImages.length);
  };

  const handlePrev = () => {
    setLightboxIndex(prev => (prev - 1 + lightboxImages.length) % lightboxImages.length);
  };

  const handleServiceBook = (serviceId) => {
    if (onSelectService) {
      onSelectService(serviceId);
    }
    const bookingSection = document.getElementById('booking');
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="py-24 bg-[#080808] relative overflow-hidden">
      {/* Decorative Golden Ambiance Glows */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold-500/40 to-transparent" />
      <div className="absolute top-40 -left-48 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-40 -right-48 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold-500/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-xs uppercase tracking-[0.25em] text-gold-400 font-bold inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/30 shadow-gold-sm">
              <Sparkles className="w-3.5 h-3.5" />
              Bespoke Visual Offerings
            </span>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-cinzel text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-4 mb-4 tracking-wide"
          >
            Our Photography & Videography Services
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-400 text-sm sm:text-base leading-relaxed font-light"
          >
            Preserving sacred ceremonies and grand celebrations with authentic artistry. Every service below is demonstrated with our real client photography captured across Yeola, Nashik, and Maharashtra.
          </motion.p>
        </div>

        {/* Studio Highlights & Trust Badges */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto mb-12"
        >
          <div className="p-3.5 rounded-xl bg-dark-900/80 border border-gold-500/20 backdrop-blur-sm flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400 shrink-0">
              <Camera className="w-4 h-4" />
            </div>
            <div>
              <span className="block text-[10px] text-gray-400 uppercase tracking-wider">Portfolio</span>
              <span className="block text-xs font-bold text-white font-cinzel">100% Real Shoots</span>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-dark-900/80 border border-gold-500/20 backdrop-blur-sm flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400 shrink-0">
              <Film className="w-4 h-4" />
            </div>
            <div>
              <span className="block text-[10px] text-gray-400 uppercase tracking-wider">Production</span>
              <span className="block text-xs font-bold text-white font-cinzel">4K Cinema Master</span>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-dark-900/80 border border-gold-500/20 backdrop-blur-sm flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400 shrink-0">
              <Award className="w-4 h-4" />
            </div>
            <div>
              <span className="block text-[10px] text-gray-400 uppercase tracking-wider">Albums</span>
              <span className="block text-xs font-bold text-white font-cinzel">Velvet Heirloom</span>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-dark-900/80 border border-gold-500/20 backdrop-blur-sm flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400 shrink-0">
              <MapPin className="w-4 h-4" />
            </div>
            <div>
              <span className="block text-[10px] text-gray-400 uppercase tracking-wider">Location</span>
              <span className="block text-xs font-bold text-white font-cinzel">Yeola & Nashik</span>
            </div>
          </div>
        </motion.div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-14">
          {servicesCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded-full text-xs uppercase tracking-wider font-semibold transition-all duration-300 relative ${
                activeCategory === cat.id
                  ? 'bg-gradient-to-r from-gold-400 to-gold-600 text-black shadow-gold-sm scale-105'
                  : 'bg-dark-900 text-gray-400 hover:text-white border border-white/5 hover:border-gold-500/30'
              }`}
            >
              {cat.label}
              {cat.id === 'all' && (
                <span className="ml-1.5 opacity-80 text-[10px]">({servicesData.length})</span>
              )}
            </button>
          ))}
        </div>

        {/* Responsive Grid of Luxury Service Cards */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {filteredServices.map((service, index) => {
              const IconComponent = iconMap[service.icon] || Sparkles;

              return (
                <motion.div
                  layout
                  key={service.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.45, delay: index * 0.05 }}
                  className="group relative rounded-2xl sm:rounded-3xl bg-gradient-to-b from-[#111111] via-[#0d0d0d] to-[#080808] border border-gold-500/20 hover:border-gold-400/80 transition-all duration-500 overflow-hidden flex flex-col shadow-2xl hover:shadow-[0_20px_45px_rgba(212,175,55,0.18)]"
                >
                  {/* Image Container with 16:10 Aspect Ratio, No Distortion */}
                  <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-black">
                    <img
                      src={service.image}
                      alt={service.title}
                      loading="lazy"
                      className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-700 ease-out filter brightness-95 group-hover:brightness-105"
                    />

                    {/* Gradient Overlay for Depth and Contrast */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-black/30 to-transparent pointer-events-none" />

                    {/* Top Left: Authentic Shoot Location Tag */}
                    <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/75 border border-white/10 backdrop-blur-md text-[10px] font-medium text-gray-200 shadow-md">
                      <MapPin className="w-3 h-3 text-gold-400" />
                      <span>{service.location}</span>
                    </div>

                    {/* Top Right: Highlight Badge */}
                    <div className="absolute top-4 right-4 flex items-center gap-2">
                      {service.badge && (
                        <span className={`text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-lg ${
                          service.popular
                            ? 'bg-gradient-to-r from-gold-400 to-gold-600 text-black shadow-gold-sm font-extrabold'
                            : 'bg-black/80 border border-gold-500/40 text-gold-300 backdrop-blur-md'
                        }`}>
                          {service.badge}
                        </span>
                      )}

                      {/* Zoom / Lightbox Preview Button */}
                      <button
                        onClick={(e) => openPreview(index, e)}
                        className="w-8 h-8 rounded-full bg-black/70 hover:bg-gold-500 text-gray-300 hover:text-black border border-white/15 hover:border-gold-400 backdrop-blur-md flex items-center justify-center transition-all duration-300 shadow-md"
                        title="View Full High-Resolution Photograph"
                        aria-label="Expand photo"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Bottom Floating Icon Badge */}
                    <div className="absolute bottom-4 left-6 flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-black/90 border border-gold-500/50 backdrop-blur-md flex items-center justify-center text-gold-400 group-hover:border-gold-300 group-hover:text-gold-200 transition-all duration-300 shadow-lg group-hover:scale-105">
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <span className="text-[10px] uppercase font-bold tracking-widest text-gold-300/90 drop-shadow bg-black/60 px-2.5 py-0.5 rounded-full border border-gold-500/20 backdrop-blur-sm">
                        Original Client Shoot
                      </span>
                    </div>
                  </div>

                  {/* Card Content Area */}
                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                    <div>
                      {/* Tagline */}
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-gold-400/90 block">
                        {service.tagline}
                      </span>

                      {/* Service Title */}
                      <h3 className="font-cinzel text-xl sm:text-2xl font-bold text-white mt-1.5 group-hover:text-gold-300 transition-colors tracking-wide">
                        {service.title}
                      </h3>

                      {/* Description */}
                      <p className="text-gray-400 text-xs sm:text-sm mt-3 leading-relaxed font-light">
                        {service.description}
                      </p>

                      {/* Feature Bullet Points */}
                      <ul className="mt-5 space-y-2.5 border-t border-white/5 pt-5">
                        {service.features.map((feat, fIdx) => (
                          <li key={fIdx} className="flex items-start text-xs text-gray-300 leading-normal">
                            <span className="w-4 h-4 rounded-full bg-gold-500/10 border border-gold-500/30 flex items-center justify-center mr-2.5 mt-0.5 shrink-0 text-gold-400">
                              <Check className="w-2.5 h-2.5" />
                            </span>
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Pricing & Booking CTA Footer */}
                    <div className="mt-6 pt-5 border-t border-white/5 space-y-3">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-gray-400 uppercase tracking-wider text-[11px]">Investment</span>
                        <span className="text-gold-300 font-bold font-cinzel text-sm">{service.priceRange}</span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                        <button
                          onClick={() => handleServiceBook(service.id)}
                          className="w-full py-2.5 px-4 rounded-xl text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-gold-400 via-yellow-300 to-gold-500 text-black hover:shadow-gold-md hover:scale-[1.02] flex items-center justify-center gap-1.5 transition-all duration-300"
                        >
                          <span>Book Shoot</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>

                        <button
                          onClick={(e) => openPreview(index, e)}
                          className="w-full py-2.5 px-3 rounded-xl text-xs font-semibold uppercase tracking-wider text-gray-300 hover:text-white border border-white/10 hover:border-gold-500/40 hover:bg-gold-500/10 flex items-center justify-center gap-1.5 transition-all duration-300"
                        >
                          <Maximize2 className="w-3.5 h-3.5 text-gold-400" />
                          <span>View Photo</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Custom Package & Consultation Callout */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20 p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-dark-900 via-dark-850 to-dark-900 border border-gold-500/30 text-center max-w-4xl mx-auto shadow-2xl relative overflow-hidden"
        >
          {/* Decorative Background Flare */}
          <div className="absolute top-0 right-1/4 w-64 h-64 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10">
            <span className="text-xs uppercase tracking-[0.25em] text-gold-400 font-bold inline-block mb-3">
              Custom Tailored Itineraries
            </span>
            <h3 className="font-cinzel text-2xl sm:text-3xl font-bold text-white tracking-wide">
              Planning a Destination Wedding or Multi-Day Event?
            </h3>
            <p className="text-gray-400 text-xs sm:text-sm mt-3 max-w-2xl mx-auto leading-relaxed">
              We design custom bespoke coverage packages for destination weddings, multi-day Sangeet & Haldi celebrations, and intimate family rituals across Maharashtra.
            </p>
            
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#booking"
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider text-black bg-gradient-to-r from-gold-400 to-gold-600 hover:shadow-gold-md hover:scale-105 transition-all shadow-lg"
              >
                <span>Request Custom Package Quote</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </a>

              <a
                href="https://wa.me/918421091095?text=Hello%20Sagar%20Shinde%20Photography!%20I%20would%20like%20to%20discuss%20a%20custom%20photography%20package."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 rounded-full text-xs font-semibold uppercase tracking-wider text-gold-300 hover:text-white border border-gold-500/40 hover:border-gold-400 hover:bg-gold-500/10 transition-all gap-2"
              >
                <PhoneCall className="w-4 h-4 text-gold-400" />
                <span>Call / WhatsApp Sagar</span>
              </a>
            </div>
          </div>
        </motion.div>

      </div>

      {/* Full Screen Lightbox Modal */}
      <Lightbox
        isOpen={lightboxOpen}
        currentIndex={lightboxIndex}
        images={lightboxImages}
        onClose={() => setLightboxOpen(false)}
        onNext={handleNext}
        onPrev={handlePrev}
      />
    </section>
  );
};
