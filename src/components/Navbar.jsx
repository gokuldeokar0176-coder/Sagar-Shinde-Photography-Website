import React, { useState, useEffect } from 'react';
import { Camera, Menu, X, Phone, Calendar, ShieldCheck, Bell } from 'lucide-react';

export const Navbar = ({ onSelectService, onOpenAdmin, unreadCount = 0 }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#gallery' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Instagram', href: '#instagram' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (href) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-black/90 backdrop-blur-md border-b border-gold-500/20 py-3 shadow-lg shadow-black/80'
          : 'bg-gradient-to-b from-black/80 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo & Monogram */}
          <a
            href="#home"
            className="flex items-center space-x-3 group text-left focus:outline-none"
          >
            <div className="w-10 h-10 rounded-full border border-gold-500/40 bg-dark-900/80 flex items-center justify-center text-gold-400 group-hover:border-gold-400 group-hover:shadow-gold-sm transition-all duration-300">
              <Camera className="w-5 h-5 text-gold-400 group-hover:scale-110 transition-transform" />
            </div>
            <div>
              <span className="block font-cinzel text-lg sm:text-xl font-bold tracking-wider text-white group-hover:text-gold-300 transition-colors">
                SAGAR SHINDE
              </span>
              <span className="block text-[10px] tracking-[0.25em] text-gold-400/90 font-medium uppercase">
                Photography • Yeola
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs uppercase tracking-widest text-gray-300 hover:text-gold-400 transition-colors font-medium relative group py-1"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-gold-400 to-gold-600 transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center space-x-3">
            {/* Admin Portal Button */}
            <button
              onClick={onOpenAdmin}
              className="relative inline-flex items-center space-x-1.5 px-3 py-2 rounded-full border border-gold-500/40 bg-gold-500/10 hover:bg-gold-500/20 text-gold-300 hover:text-gold-100 transition-all text-xs font-semibold uppercase tracking-wider group"
              title="Admin Notifications & Booking Management"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-gold-400 group-hover:scale-110 transition-transform" />
              <span>Admin</span>
              {unreadCount > 0 ? (
                <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 text-[10px] font-bold text-black bg-gradient-to-r from-gold-400 to-yellow-300 rounded-full animate-pulse shadow-sm">
                  {unreadCount}
                </span>
              ) : (
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              )}
            </button>

            <a
              href="https://wa.me/918421091095?text=Hello%20Sagar%20Shinde%20Photography!%20I%20would%20like%20to%20enquire%20about%20a%20shoot."
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-300 hover:text-gold-400 p-2 transition-colors flex items-center space-x-1.5 text-xs font-medium"
              title="Quick WhatsApp Chat: +91 84210 91095"
            >
              <Phone className="w-4 h-4 text-gold-400" />
              <span className="hidden xl:inline">+91 84210 91095</span>
            </a>

            <a
              href="#booking"
              className="relative inline-flex items-center justify-center px-4 py-2.5 overflow-hidden text-xs font-semibold uppercase tracking-wider text-black transition duration-300 ease-out rounded-full shadow-md group bg-gradient-to-r from-gold-400 via-yellow-200 to-gold-600 hover:shadow-gold-md"
            >
              <span className="absolute inset-0 w-full h-full bg-white/20 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out"></span>
              <Calendar className="w-3.5 h-3.5 mr-1.5" />
              <span>Book a Shoot</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-gray-300 hover:text-gold-400 focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-dark-950/98 backdrop-blur-xl border-b border-gold-500/20 px-6 py-6 animate-fade-in">
          <div className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => handleNavClick(link.href)}
                className="text-sm uppercase tracking-widest text-gray-200 hover:text-gold-400 transition-colors py-2 border-b border-white/5"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-4 flex flex-col gap-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (onOpenAdmin) onOpenAdmin();
                }}
                className="w-full text-center py-2.5 rounded-full text-xs font-bold uppercase tracking-wider border border-gold-500/50 bg-gold-500/10 text-gold-300 hover:bg-gold-500/20 flex items-center justify-center gap-2"
              >
                <ShieldCheck className="w-4 h-4 text-gold-400" />
                <span>Admin Dashboard</span>
                {unreadCount > 0 && (
                  <span className="px-1.5 py-0.2 text-[10px] font-bold text-black bg-gold-400 rounded-full">
                    {unreadCount} new
                  </span>
                )}
              </button>
              <a
                href="#booking"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-3 rounded-full text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-gold-400 to-gold-600 text-black shadow-gold-sm"
              >
                Book Your Shoot
              </a>
              <a
                href="https://wa.me/918421091095?text=Hello%20Sagar%20Shinde%20Photography!%20I%20would%20like%20to%20enquire%20about%20a%20shoot."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center py-2.5 rounded-full text-xs font-medium border border-gold-500/40 text-gold-300 hover:bg-gold-500/10 flex items-center justify-center gap-2"
              >
                <Phone className="w-3.5 h-3.5" /> WhatsApp: +91 84210 91095
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
