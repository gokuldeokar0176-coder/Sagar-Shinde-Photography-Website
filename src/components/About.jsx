import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Award, Camera, Film, Heart, Sparkles, CheckCircle2 } from 'lucide-react';

export const About = () => {
  const highlights = [
    { title: '8+ Years of Mastery', desc: 'Crafting timeless photographic legacies across Maharashtra.' },
    { title: 'Cinema Grade Equipment', desc: 'Full-frame Sony Alpha & FX series, master G-Master prime lenses & 4K drones.' },
    { title: 'Artistic Color Grading', desc: 'Custom filmic color palettes tailored to Indian skin tones and royal attire.' },
    { title: 'Unobtrusive Candids', desc: 'Capturing genuine emotional tears, unforced smiles, and sacred rituals.' }
  ];

  return (
    <section id="about" className="py-24 bg-[#0a0a0a] relative overflow-hidden">
      {/* Subtle gold ambient glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Profile Image Column */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Outer Decorative Gold Frame */}
              <div className="absolute -inset-3 rounded-2xl bg-gradient-to-tr from-gold-500/30 via-transparent to-gold-400/20 blur-sm" />
              
              <div className="relative rounded-2xl overflow-hidden border border-gold-500/30 bg-dark-900 shadow-2xl">
                <img
                  src="/images/sagar-shinde.jpg"
                  alt="Sagar Shinde - Lead Photographer & Cinematographer"
                  className="w-full h-[520px] object-cover object-top hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                
                {/* Floating Photographer Badge */}
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-black/80 backdrop-blur-md border border-gold-500/30">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-cinzel text-lg font-bold text-white tracking-wide">Sagar Shinde</h4>
                      <p className="text-xs text-gold-400 font-medium">Founder & Lead Cinematographer</p>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-gold-500/20 border border-gold-400/40 flex items-center justify-center text-gold-400">
                      <Camera className="w-5 h-5" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Location Badge Accent */}
              <div className="absolute -bottom-5 -right-3 sm:-right-5 bg-dark-950 border border-gold-500/40 px-4 py-2.5 rounded-xl shadow-xl flex items-center gap-2">
                <MapPin className="w-4 h-4 text-gold-400" />
                <span className="text-xs font-semibold text-gray-200">Deshmane, Yeola</span>
              </div>
            </div>
          </div>

          {/* Bio & Experience Details Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <span className="text-xs uppercase tracking-[0.25em] text-gold-400 font-bold flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5" />
                About The Artist
              </span>
              <h2 className="font-cinzel text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight">
                Crafting Visual Poetry Behind Every Shutter
              </h2>
            </div>

            <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
              Hello, I am <strong className="text-gold-300 font-semibold">Sagar Shinde</strong>, a passionate visual storyteller based out of 
              <strong className="text-white"> Deshmane, Yeola</strong> in Maharashtra.
              Yeola is globally renowned for its regal Paithani silks and deep cultural roots — and this heritage deeply inspires my artistic vision.
            </p>

            <p className="text-gray-400 text-sm leading-relaxed">
              For over <strong className="text-gold-400">8 years</strong>, I have had the immense privilege of documenting hundreds of weddings, family milestones, and cinematic stories. My approach blends timeless royal portraiture with discreet, heart-melting candid moments. I believe every photograph should evoke the exact warmth, goosebumps, and tears of joy you felt on that day.
            </p>

            {/* Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {highlights.map((item, idx) => (
                <div 
                  key={idx}
                  className="p-4 rounded-xl bg-dark-850/80 border border-white/5 hover:border-gold-500/30 transition-all duration-300"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-semibold text-white">{item.title}</h4>
                      <p className="text-xs text-gray-400 mt-1 leading-normal">{item.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Quote / Philosophy Box */}
            <div className="p-5 rounded-xl border-l-4 border-gold-500 bg-gradient-to-r from-gold-500/10 to-transparent">
              <p className="font-playfair italic text-sm sm:text-base text-gold-200">
                “A great photograph is not merely seen; it is deeply felt. Our promise is to make your memories immortal.”
              </p>
              <span className="block text-xs uppercase tracking-widest text-gold-400 font-semibold mt-2">
                — Sagar Shinde
              </span>
            </div>

            {/* Call to action */}
            <div className="pt-2 flex items-center gap-4">
              <a
                href="#services"
                className="inline-flex items-center text-xs uppercase tracking-wider font-bold text-gold-400 hover:text-gold-300 transition-colors group"
              >
                <span>Explore Services</span>
                <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
              </a>
              <span className="text-gray-600">|</span>
              <a
                href="#contact"
                className="inline-flex items-center text-xs uppercase tracking-wider font-bold text-gray-300 hover:text-white transition-colors"
              >
                Get in Touch
              </a>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};
