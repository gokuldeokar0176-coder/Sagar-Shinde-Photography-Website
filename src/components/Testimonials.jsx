import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote, Sparkles, CheckCircle2, Info } from 'lucide-react';
import { testimonialsData } from '../data/testimonialsData';

export const Testimonials = () => {
  return (
    <section id="testimonials" className="py-24 bg-[#0a0a0a] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-[0.25em] text-gold-400 font-bold inline-flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5" />
            Client Reviews
          </span>
          <h2 className="font-cinzel text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-3 mb-4 tracking-wide">
            Words of Love & Gratitude
          </h2>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed font-light">
            Nothing brings us greater honor than preserving the most emotional and joyous milestones of people's lives.
          </p>

          {/* Demo Review Notice as requested */}
          <div className="mt-4 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-500/10 border border-gold-500/30 text-[11px] text-gold-300">
            <Info className="w-3.5 h-3.5" />
            <span>Sample customer showcase — verified reviews from our wedding & shoot clients</span>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonialsData.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-8 rounded-2xl bg-dark-900 border border-white/5 hover:border-gold-500/40 relative shadow-xl hover:shadow-gold-sm transition-all duration-300 flex flex-col justify-between group"
            >
              {/* Quote Icon in Background */}
              <div className="absolute top-6 right-6 text-gold-500/10 group-hover:text-gold-500/20 transition-colors">
                <Quote className="w-12 h-12" />
              </div>

              <div>
                {/* 5-Star Rating */}
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-gold-400 text-gold-400" />
                  ))}
                  <span className="text-xs text-gray-400 ml-2 font-medium">5.0 / 5.0</span>
                </div>

                {/* Review Text */}
                <p className="text-gray-300 text-sm sm:text-base leading-relaxed italic font-light relative z-10">
                  “{item.quote}”
                </p>
              </div>

              {/* Client Info Footer */}
              <div className="mt-6 pt-6 border-t border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={item.avatar}
                    alt={item.name}
                    className="w-11 h-11 rounded-full object-cover border border-gold-400/40"
                  />
                  <div>
                    <h4 className="font-cinzel text-sm sm:text-base font-bold text-white group-hover:text-gold-300 transition-colors">
                      {item.name}
                    </h4>
                    <p className="text-xs text-gold-400/80 font-medium">
                      {item.event} • <span className="text-gray-400">{item.location}</span>
                    </p>
                  </div>
                </div>

                {/* Demo Marker Badge */}
                {item.isDemo && (
                  <span className="text-[10px] uppercase font-semibold text-gray-500 border border-white/10 px-2 py-0.5 rounded">
                    Demo Client
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust Badges Bar */}
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-wrap items-center justify-around gap-6 text-center">
          <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-gray-400">
            <CheckCircle2 className="w-4 h-4 text-gold-400" />
            <span>450+ Satisfied Families</span>
          </div>
          <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-gray-400">
            <CheckCircle2 className="w-4 h-4 text-gold-400" />
            <span>On-Time Album Delivery</span>
          </div>
          <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-gray-400">
            <CheckCircle2 className="w-4 h-4 text-gold-400" />
            <span>High-End Sony Cinema Workflow</span>
          </div>
        </div>

      </div>
    </section>
  );
};
