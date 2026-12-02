import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  MapPin, 
  Phone, 
  Mail, 
  MessageSquare, 
  Clock, 
  Send, 
  Sparkles,
  CheckCircle2,
  ExternalLink
} from 'lucide-react';
import { InstagramIcon } from './Icons';

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;
    setSent(true);
  };

  return (
    <section id="contact" className="py-24 bg-[#0a0a0a] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.25em] text-gold-400 font-bold inline-flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5" />
            Connect With Us
          </span>
          <h2 className="font-cinzel text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-3 mb-4 tracking-wide">
            Let's Talk About Your Next Big Day
          </h2>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed font-light">
            Have questions about wedding coverage, studio portraits, or commercial shoots? Reach out through any of our channels below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Photographer Details & Interactive Links */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="p-8 rounded-2xl bg-dark-900 border border-gold-500/30 shadow-2xl space-y-6">
              
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-gold-400">Principal Artist</span>
                <h3 className="font-cinzel text-2xl font-bold text-white mt-1">Sagar Shinde</h3>
                <p className="text-xs text-gray-400">Founder • Sagar Shinde Photography</p>
              </div>

              {/* Direct Info List */}
              <div className="space-y-4 pt-2">
                
                {/* Location */}
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400 shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase tracking-wider text-gray-400">Studio Location</h4>
                    <p className="text-sm font-medium text-white mt-0.5">
                      Deshmane, Taluka Yeola, District Nashik,<br />
                      Maharashtra, India - 423401
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400 shrink-0 mt-0.5">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase tracking-wider text-gray-400">Direct Phone / Call</h4>
                    <a 
                      href="tel:+918421091095" 
                      className="text-sm font-medium text-gold-300 hover:text-white transition-colors block mt-0.5"
                    >
                      +91 84210 91095
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400 shrink-0 mt-0.5">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase tracking-wider text-gray-400">Email Address</h4>
                    <a 
                      href="mailto:gokuldeokar617@gmail.com" 
                      className="text-sm font-medium text-gray-200 hover:text-gold-300 transition-colors block mt-0.5"
                    >
                      gokuldeokar617@gmail.com
                    </a>
                  </div>
                </div>

                {/* Working Hours */}
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400 shrink-0 mt-0.5">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase tracking-wider text-gray-400">Studio Hours</h4>
                    <p className="text-sm font-medium text-white mt-0.5">
                      Mon – Sun: 9:00 AM – 9:00 PM (IST)
                    </p>
                  </div>
                </div>

              </div>

              {/* Direct Buttons: WhatsApp & Instagram */}
              <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href="https://wa.me/918421091095?text=Hello%20Sagar%20Shinde%20Photography!%20I%20have%20an%20enquiry."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wider bg-[#25D366] text-black hover:bg-[#20ba5a] flex items-center justify-center gap-2 shadow-md transition-all"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>

                <a
                  href="https://www.instagram.com/morya_photography_332/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:opacity-90 flex items-center justify-center gap-2 shadow-md transition-all"
                >
                  <InstagramIcon className="w-4 h-4" />
                  <span>Instagram</span>
                </a>
              </div>

            </div>

            {/* Google Maps Embed Placeholder for Deshmane / Yeola */}
            <div className="rounded-2xl overflow-hidden border border-gold-500/30 shadow-xl bg-dark-900">
              <div className="p-3 bg-dark-950 border-b border-white/5 flex items-center justify-between text-xs">
                <span className="text-gold-400 font-semibold flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" /> Studio Location: Deshmane, Yeola, Maharashtra
                </span>
                <a
                  href="https://maps.google.com/?q=Deshmane,+Yeola,+Maharashtra"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white flex items-center gap-1"
                >
                  <span>Open in Maps</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <iframe
                title="Sagar Shinde Photography Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d119799.30903335508!2d74.4093952!3d20.1478144!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bdde0f9b6c00d41%3A0xc3f848f08f8c2e98!2sYeola%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="220"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) contrast(110%)' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>

          </div>

          {/* Right Column: Contact Message Form */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-2xl bg-dark-900 border border-gold-500/30 shadow-2xl">
              
              <div className="border-b border-white/10 pb-4 mb-6">
                <h3 className="font-cinzel text-xl sm:text-2xl font-bold text-white">
                  Send a Quick Message
                </h3>
                <p className="text-xs text-gray-400 mt-1">
                  We reply within 24 hours. For same-day urgent inquiries, please call or WhatsApp directly.
                </p>
              </div>

              {sent ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-gold-500/20 border border-gold-400 flex items-center justify-center text-gold-400 mx-auto">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h4 className="font-cinzel text-xl font-bold text-white">Message Sent Successfully!</h4>
                  <p className="text-sm text-gray-300 max-w-sm mx-auto">
                    Thank you for reaching out. Sagar Shinde Photography will review your note and get back to you soon.
                  </p>
                  <button
                    onClick={() => {
                      setSent(false);
                      setFormData({ name: '', email: '', subject: '', message: '' });
                    }}
                    className="mt-4 px-5 py-2 rounded-full text-xs font-semibold text-gold-400 border border-gold-500/40 hover:bg-gold-500/10"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-gray-300 font-medium mb-1.5">
                        Your Name <span className="text-gold-400">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="John Doe"
                        className="w-full px-4 py-3 rounded-xl bg-dark-950 border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-gold-500 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-wider text-gray-300 font-medium mb-1.5">
                        Your Email <span className="text-gold-400">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="you@domain.com"
                        className="w-full px-4 py-3 rounded-xl bg-dark-950 border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-gold-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-gray-300 font-medium mb-1.5">
                      Subject
                    </label>
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="e.g. Wedding Photography in Nashik / Yeola"
                      className="w-full px-4 py-3 rounded-xl bg-dark-950 border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-gold-500 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-gray-300 font-medium mb-1.5">
                      Your Message <span className="text-gold-400">*</span>
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell us about your shoot date, venue, expectations, and any questions you have..."
                      className="w-full px-4 py-3 rounded-xl bg-dark-950 border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-gold-500 transition-colors resize-none"
                    />
                  </div>

                  <div>
                    <button
                      type="submit"
                      className="w-full py-3.5 px-6 rounded-full text-xs font-bold uppercase tracking-wider text-black bg-gradient-to-r from-gold-400 to-gold-600 hover:shadow-gold-md hover:scale-[1.01] transition-all flex items-center justify-center gap-2 group"
                    >
                      <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      <span>Send Direct Message</span>
                    </button>
                  </div>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
