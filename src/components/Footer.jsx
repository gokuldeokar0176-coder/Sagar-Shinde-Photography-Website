import React from 'react';
import { Camera, MapPin, Phone, Mail, ArrowUp, Heart, MessageSquare } from 'lucide-react';
import { InstagramIcon } from './Icons';

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-black text-gray-400 border-t border-gold-500/20 relative pt-16 pb-12 overflow-hidden">
      {/* Decorative ambient gold glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-gold-500/50 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/5">
          
          {/* Brand & Slogan Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full border border-gold-500/40 bg-dark-900 flex items-center justify-center text-gold-400">
                <Camera className="w-5 h-5" />
              </div>
              <div>
                <span className="block font-cinzel text-xl font-bold tracking-wider text-white">
                  SAGAR SHINDE
                </span>
                <span className="block text-[10px] tracking-[0.25em] text-gold-400 font-semibold uppercase">
                  PHOTOGRAPHY
                </span>
              </div>
            </div>

            {/* Slogan */}
            <p className="font-playfair italic text-lg text-gold-200 mt-3">
              “Every Picture Has a Story.”
            </p>

            <p className="text-sm text-gray-400 leading-relaxed max-w-sm">
              Luxury photography & cinematic videography based in Deshmane, Yeola, Maharashtra. Preserving memories into timeless visual art.
            </p>

            <div className="pt-2 flex items-center space-x-3">
              <a
                href="https://www.instagram.com/morya_photography_332/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-dark-900 border border-white/10 hover:border-gold-400 flex items-center justify-center text-gray-300 hover:text-gold-300 transition-colors"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/918421091095"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-dark-900 border border-white/10 hover:border-gold-400 flex items-center justify-center text-gray-300 hover:text-gold-300 transition-colors"
                aria-label="WhatsApp"
              >
                <MessageSquare className="w-4 h-4" />
              </a>
              <a
                href="tel:+918421091095"
                className="w-9 h-9 rounded-full bg-dark-900 border border-white/10 hover:border-gold-400 flex items-center justify-center text-gray-300 hover:text-gold-300 transition-colors"
                aria-label="Phone"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-cinzel text-sm font-bold uppercase tracking-wider text-white">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#home" className="hover:text-gold-400 transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-gold-400 transition-colors">About Sagar</a></li>
              <li><a href="#services" className="hover:text-gold-400 transition-colors">Our Services</a></li>
              <li><a href="#gallery" className="hover:text-gold-400 transition-colors">Portfolio Gallery</a></li>
              <li><a href="#booking" className="hover:text-gold-400 transition-colors">Book a Shoot</a></li>
              <li><a href="#testimonials" className="hover:text-gold-400 transition-colors">Testimonials</a></li>
              <li><a href="#contact" className="hover:text-gold-400 transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-cinzel text-sm font-bold uppercase tracking-wider text-white">
              Key Services
            </h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#services" className="hover:text-gold-400 transition-colors">Wedding Photography</a></li>
              <li><a href="#services" className="hover:text-gold-400 transition-colors">Pre-Wedding Shoots</a></li>
              <li><a href="#services" className="hover:text-gold-400 transition-colors">Cinematic 4K Films</a></li>
              <li><a href="#services" className="hover:text-gold-400 transition-colors">Traditional Ceremonies</a></li>
              <li><a href="#services" className="hover:text-gold-400 transition-colors">Birthday & Milestones</a></li>
              <li><a href="#services" className="hover:text-gold-400 transition-colors">Editorial Portraits</a></li>
            </ul>
          </div>

          {/* Location & Studio Column */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-cinzel text-sm font-bold uppercase tracking-wider text-white">
              Studio Location
            </h4>
            <div className="space-y-2.5 text-xs">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                <span>
                  Deshmane, Yeola,<br />
                  District Nashik, Maharashtra 423401
                </span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-gold-400 shrink-0" />
                <a href="tel:+918421091095" className="hover:text-gold-300 transition-colors">+91 84210 91095</a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-gold-400 shrink-0" />
                <a href="mailto:gokuldeokar617@gmail.com" className="hover:text-gold-300 transition-colors">gokuldeokar617@gmail.com</a>
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Bar with Copyright & Scroll to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p className="text-gray-500 text-center sm:text-left">
            © {new Date().getFullYear()} <strong className="text-gray-300">SAGAR SHINDE PHOTOGRAPHY</strong>. All Rights Reserved. Location: Deshmane, Yeola, Maharashtra.
          </p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/10 hover:border-gold-500/40 text-gray-400 hover:text-gold-300 transition-colors"
            title="Back to Top"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
