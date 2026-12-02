import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Sparkles, Image as ImageIcon, Calendar, Award, Star } from 'lucide-react';

export const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Cinematic Imagery with Ken Burns Effect */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center scale-105 transition-transform duration-10000 ease-out"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2000&q=85')`,
            animation: 'pulseSubtle 14s infinite alternate'
          }}
        />
        {/* Multilayer Luxury Overlays for High Contrast & Gold Glow */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-black/75 to-black/85" />
        <div className="absolute inset-0 bg-radial-at-c from-gold-500/10 via-transparent to-transparent opacity-60" />
        <div className="absolute inset-0 bg-grid-pattern opacity-20" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-16 sm:py-24">
        {/* Top Tagline Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold-500/30 bg-black/60 backdrop-blur-md mb-6 shadow-gold-sm"
        >
          <Sparkles className="w-4 h-4 text-gold-400 animate-pulse" />
          <span className="text-xs uppercase tracking-[0.25em] text-gold-300 font-semibold">
            Premier Photography & Videography • Deshmane, Yeola
          </span>
        </motion.div>

        {/* Brand Name Title */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="font-cinzel text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-wider text-white uppercase drop-shadow-2xl"
        >
          SAGAR SHINDE
          <span className="block text-2xl sm:text-3xl md:text-4xl font-light tracking-[0.3em] text-gold-400 mt-2 font-serif">
            PHOTOGRAPHY
          </span>
        </motion.h1>

        {/* Primary Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-6 sm:mt-8"
        >
          <h2 className="font-playfair text-2xl sm:text-3xl md:text-4xl italic text-gray-100 max-w-3xl mx-auto font-normal leading-relaxed">
            “Capturing Moments, Creating Memories.”
          </h2>
        </motion.div>

        {/* Short Professional Introduction */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-6 text-sm sm:text-base md:text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed font-light"
        >
          Rooted in the royal cultural tapestry of <span className="text-gold-300 font-medium">Deshmane, Yeola</span>.
          We transform the raw passion of your weddings, intimate pre-weddings, and timeless life events into majestic, cinema-grade heirlooms.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
        >
          <a
            href="#gallery"
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full text-xs sm:text-sm font-bold uppercase tracking-widest text-black bg-gradient-to-r from-gold-300 via-gold-400 to-gold-600 hover:shadow-gold-lg hover:scale-105 transition-all duration-300 group"
          >
            <ImageIcon className="w-4 h-4 mr-2 text-black group-hover:scale-110 transition-transform" />
            View Portfolio
          </a>

          <a
            href="#booking"
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full text-xs sm:text-sm font-bold uppercase tracking-widest text-gold-300 border border-gold-500/50 bg-black/40 hover:bg-gold-500/10 hover:border-gold-400 hover:text-white transition-all duration-300 backdrop-blur-md group"
          >
            <Calendar className="w-4 h-4 mr-2 text-gold-400 group-hover:scale-110 transition-transform" />
            Book Your Shoot
          </a>
        </motion.div>

        {/* Quick Highlights Counters */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-16 pt-8 border-t border-gold-500/20 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-4xl mx-auto"
        >
          <div className="flex flex-col items-center">
            <span className="font-cinzel text-2xl sm:text-3xl font-bold text-gold-400">8+</span>
            <span className="text-xs uppercase tracking-wider text-gray-400 mt-1">Years Experience</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="font-cinzel text-2xl sm:text-3xl font-bold text-gold-400">450+</span>
            <span className="text-xs uppercase tracking-wider text-gray-400 mt-1">Weddings & Events</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="font-cinzel text-2xl sm:text-3xl font-bold text-gold-400">25K+</span>
            <span className="text-xs uppercase tracking-wider text-gray-400 mt-1">Photos Captured</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="flex items-center text-gold-400">
              <span className="font-cinzel text-2xl sm:text-3xl font-bold">4.9</span>
              <Star className="w-4 h-4 fill-gold-400 ml-1" />
            </div>
            <span className="text-xs uppercase tracking-wider text-gray-400 mt-1">Client Satisfaction</span>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <div className="mt-12 flex justify-center">
          <a
            href="#about"
            className="text-gold-400/60 hover:text-gold-300 transition-colors animate-bounce p-2"
            aria-label="Scroll to About section"
          >
            <ArrowDown className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
};
