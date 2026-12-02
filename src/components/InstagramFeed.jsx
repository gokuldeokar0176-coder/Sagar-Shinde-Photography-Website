import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Sparkles, Camera } from 'lucide-react';
import { InstagramIcon } from './Icons';
import { instagramPosts, instagramUsername, instagramProfileUrl } from '../data/instagramData';

export const InstagramFeed = () => {
  return (
    <section id="instagram" className="py-24 bg-[#080808] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Instagram Branding */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-gold-400 font-bold inline-flex items-center gap-2">
              <InstagramIcon className="w-3.5 h-3.5" />
              Instagram Feed
            </span>
            <h2 className="font-cinzel text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-2 tracking-wide">
              Follow On Instagram
            </h2>
            <p className="text-gray-400 text-sm mt-1 font-light">
              Real weddings, pre-wedding romance, and behind-the-scenes by Sagar Shinde.
            </p>
          </div>

          {/* Follow Profile CTA Button */}
          <div className="flex items-center gap-4">
            <a
              href={instagramProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider text-black bg-gradient-to-r from-gold-400 via-yellow-200 to-gold-600 hover:shadow-gold-md hover:scale-105 transition-all group"
            >
              <InstagramIcon className="w-4 h-4 text-black" />
              <span>FOLLOW ON INSTAGRAM</span>
              <span className="text-[11px] font-semibold text-neutral-800 opacity-90">
                ({instagramUsername})
              </span>
              <ExternalLink className="w-3.5 h-3.5 opacity-80 group-hover:opacity-100 transition-opacity" />
            </a>
          </div>
        </div>

        {/* Check if original photographs are available */}
        {!instagramPosts || instagramPosts.length === 0 ? (
          <div className="py-16 text-center max-w-md mx-auto rounded-2xl bg-dark-900/60 border border-gold-500/20 p-8 shadow-xl">
            <div className="w-16 h-16 rounded-full bg-black/60 border border-gold-500/40 flex items-center justify-center text-gold-400 mx-auto mb-4 shadow-gold-sm">
              <Camera className="w-7 h-7" />
            </div>
            <h3 className="font-cinzel text-xl font-bold text-white tracking-wide">
              Follow us on Instagram to see our latest work.
            </h3>
            <p className="text-gray-400 text-xs sm:text-sm mt-2 font-light leading-relaxed">
              Discover daily stories, reels, and fresh client sessions on our official Instagram page.
            </p>
            <div className="mt-6">
              <a
                href={instagramProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider text-black bg-gradient-to-r from-gold-400 to-gold-600"
              >
                <span>Visit {instagramUsername}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        ) : (
          /* Responsive Instagram Grid (Strictly Original Photos) */
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5">
            {instagramPosts.map((post, idx) => (
              <motion.a
                key={post.id}
                href={instagramProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="group relative aspect-square rounded-2xl overflow-hidden bg-dark-900 border border-white/10 hover:border-gold-500/60 shadow-lg cursor-pointer block"
              >
                {/* Original Photograph */}
                <img
                  src={post.image}
                  alt={post.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 filter brightness-95 group-hover:brightness-105"
                />

                {/* Top Corner Instagram Mini Icon */}
                <div className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-black/60 border border-gold-400/30 backdrop-blur-md flex items-center justify-center text-gold-300 opacity-80 group-hover:opacity-100 transition-opacity">
                  <InstagramIcon className="w-3.5 h-3.5" />
                </div>

                {/* Hover Dark/Gold Glass Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 text-center">
                  <div className="mb-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-black bg-gradient-to-r from-gold-300 to-yellow-200 px-2 py-0.5 rounded-full shadow-sm">
                      {post.category}
                    </span>
                  </div>
                  <h4 className="font-cinzel text-xs font-bold text-white line-clamp-1 drop-shadow mt-1">
                    {post.title}
                  </h4>
                  <span className="text-[10px] text-gold-300 mt-1 inline-flex items-center justify-center gap-1 font-medium">
                    <span>View on Instagram</span>
                    <ExternalLink className="w-3 h-3" />
                  </span>
                </div>
              </motion.a>
            ))}
          </div>
        )}

        {/* Bottom Handle Banner */}
        <div className="mt-10 text-center">
          <a
            href={instagramProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-gold-400 hover:text-gold-300 font-semibold transition-colors"
          >
            <span>Visit @morya_photography_332 on Instagram</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>
    </section>
  );
};
