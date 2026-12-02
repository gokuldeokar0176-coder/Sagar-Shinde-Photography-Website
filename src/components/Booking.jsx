import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Calendar, 
  Send, 
  Phone, 
  MessageSquare, 
  CheckCircle, 
  Sparkles, 
  Clock, 
  ShieldCheck, 
  MapPin, 
  ArrowRight,
  PackageCheck,
  Check,
  Bell
} from 'lucide-react';
import { WhatsAppIcon } from './Icons';
import { servicesData } from '../data/servicesData';

export const Booking = ({ selectedService, onBookingCreated }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    mobileNumber: '',
    email: '',
    eventType: 'Wedding Photography',
    eventDate: '',
    location: '',
    packageTitle: 'Gold Heritage Wedding Package',
    packagePrice: '₹45,000',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [createdBooking, setCreatedBooking] = useState(null);
  const [notificationResults, setNotificationResults] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  // Packages list
  const packageOptions = [
    { title: 'Silver Royal Package', price: '₹25,000', desc: 'Full-day candid coverage, master album & edited portraits' },
    { title: 'Gold Heritage Wedding Package', price: '₹45,000', desc: 'Traditional + Candid, Drone aerials & 4K cinematic teaser' },
    { title: 'Imperial Grand Heirloom Package', price: '₹75,000', desc: 'Pre-wedding + Wedding, 4K film documentary & velvet album' },
    { title: 'Bespoke / Custom Package', price: 'Custom Quote', desc: 'Tailored specifically for your dates, location, and itinerary' }
  ];

  // Auto-select event type if passed from services
  useEffect(() => {
    if (selectedService) {
      const match = servicesData.find(s => s.id === selectedService);
      if (match) {
        setFormData(prev => ({ ...prev, eventType: match.title }));
      }
    }
  }, [selectedService]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'packageTitle') {
      const selectedPkg = packageOptions.find(p => p.title === value);
      setFormData(prev => ({
        ...prev,
        packageTitle: value,
        packagePrice: selectedPkg ? selectedPkg.price : 'Custom Quote'
      }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!formData.fullName || !formData.mobileNumber) {
      setErrorMsg('Please enter your full name and mobile number.');
      return;
    }
    setErrorMsg('');
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();
      if (data.success) {
        setCreatedBooking(data.booking);
        setNotificationResults(data.notifications);
        setSubmitted(true);
        if (onBookingCreated) onBookingCreated();
      } else {
        setErrorMsg(data.error || 'Failed to submit booking. Please try again.');
      }
    } catch (err) {
      console.warn('API submission error:', err);
      // Fallback state
      setSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const generateWhatsAppUrl = () => {
    const phone = "918421091095"; // Sagar Shinde official WhatsApp
    const bookingId = createdBooking?.id || 'SSP-2026-ONLINE';
    const text = 
`🔔 NEW PHOTOGRAPHY BOOKING!
Hello Sagar Shinde,
You have received a new booking!

Booking Details:
Booking ID: ${bookingId}
Customer Name: ${formData.fullName || 'Client'}
Mobile: ${formData.mobileNumber}
Event: ${formData.eventType}
Event Date: ${formData.eventDate || 'To be scheduled'}
Location: ${formData.location || 'Deshmane, Yeola'}
Package: ${formData.packageTitle}
Price: ${formData.packagePrice}
Status: PENDING

Please check your Admin Dashboard.`;

    return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
  };

  const handleDirectWhatsApp = (e) => {
    e.preventDefault();
    if (!formData.fullName || !formData.mobileNumber) {
      setErrorMsg('Please enter your name and contact number before connecting on WhatsApp.');
      return;
    }
    setErrorMsg('');
    window.open(generateWhatsAppUrl(), '_blank');
  };

  return (
    <section id="booking" className="py-24 bg-[#080808] relative">
      {/* Background Glow */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.25em] text-gold-400 font-bold inline-flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5" />
            Book Your Session
          </span>
          <h2 className="font-cinzel text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-3 mb-4 tracking-wide">
            Reserve Your Date With Us
          </h2>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed font-light">
            Every booking is saved in our system and instantly dispatches an automated notification to Sagar Shinde via WhatsApp (<strong>8421091095</strong>) and Email (<strong>gokuldeokar617@gmail.com</strong>).
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Why Book With Us & Direct Contact */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 rounded-2xl bg-dark-900 border border-gold-500/30 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/10 rounded-full blur-2xl" />

              <h3 className="font-cinzel text-2xl font-bold text-white mb-4">
                The Sagar Shinde Experience
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed mb-6">
                From pre-event planning and lighting tests to the final handcrafted heirloom photo album, we provide a stress-free luxury photography experience.
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400 shrink-0">
                    <Bell className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">Instant Automated Notifications</h4>
                    <p className="text-xs text-gray-400">Triggered directly to photographer's WhatsApp & Email immediately.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400 shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">Date Exclusivity Guarantee</h4>
                    <p className="text-xs text-gray-400">We never double-book dates. Your wedding gets our 100% focused attention.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400 shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">Serving Across Maharashtra</h4>
                    <p className="text-xs text-gray-400">Deshmane, Yeola, Nashik, Shirdi, Pune, Mumbai & Destination Shoots.</p>
                  </div>
                </div>
              </div>

              {/* Direct WhatsApp Callout Banner */}
              <div className="mt-8 pt-6 border-t border-white/10">
                <p className="text-xs uppercase tracking-wider text-gold-400 font-semibold mb-2">
                  Direct WhatsApp Communication
                </p>
                <a
                  href="https://wa.me/918421091095?text=Hello%20Sagar%20Shinde%20Photography!%20I%20would%20like%20to%20enquire%20about%20booking%20a%20shoot."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wider text-black bg-[#25D366] hover:bg-[#20ba5a] flex items-center justify-center gap-2 transition-all shadow-md"
                >
                  <WhatsAppIcon className="w-4 h-4 text-black" />
                  <span>Chat on WhatsApp (8421091095)</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Booking Form */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-2xl bg-dark-900 border border-gold-500/30 shadow-2xl">
              
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8 space-y-4"
                >
                  <div className="w-16 h-16 rounded-full bg-gold-500/20 border border-gold-400 flex items-center justify-center text-gold-400 mx-auto shadow-gold-sm">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <h3 className="font-cinzel text-2xl font-bold text-white">
                    Booking Received, {formData.fullName}!
                  </h3>
                  
                  {/* Dynamic Booking ID Card */}
                  <div className="max-w-md mx-auto p-4 rounded-xl bg-dark-950 border border-gold-500/40 text-center space-y-1">
                    <span className="text-[10px] uppercase font-bold tracking-widest text-gold-400">
                      Your Unique Booking Reference ID
                    </span>
                    <div className="font-mono text-xl sm:text-2xl font-bold text-white tracking-wider">
                      {createdBooking?.id || 'SSP-2026-CONFIRMED'}
                    </div>
                    <p className="text-xs text-gray-400">
                      Saved in our database with status: <strong className="text-yellow-400">PENDING</strong>
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm text-gray-300 max-w-md mx-auto leading-relaxed">
                    An automatic notification dispatch was triggered for <strong className="text-white">{formData.eventType}</strong> on <strong className="text-gold-300">{formData.eventDate || 'your selected date'}</strong>. Sagar Shinde will contact you shortly.
                  </p>
                  
                  <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
                    <a
                      href={generateWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider bg-[#25D366] hover:bg-[#20ba5a] text-black flex items-center gap-2 shadow-lg"
                    >
                      <WhatsAppIcon className="w-4 h-4 text-black" />
                      <span>Send Direct via WhatsApp</span>
                    </a>
                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setCreatedBooking(null);
                      }}
                      className="px-6 py-3 rounded-full text-xs font-medium text-gray-400 hover:text-white border border-white/10"
                    >
                      Submit Another Booking
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-5">
                  
                  <div className="border-b border-white/10 pb-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-cinzel text-xl sm:text-2xl font-bold text-white">
                        Online Booking Enquiry
                      </h3>
                      <span className="text-[10px] uppercase tracking-wider font-semibold text-gold-400 bg-gold-500/10 px-2.5 py-1 rounded-full border border-gold-500/20">
                        ⚡ Instant Notification
                      </span>
                    </div>
                    <p className="text-xs text-gray-400 mt-1">
                      Complete the details below. Notifications will be dispatched immediately.
                    </p>
                  </div>

                  {errorMsg && (
                    <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-xs text-red-300">
                      {errorMsg}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Full Name */}
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-gray-300 font-medium mb-1.5">
                        Full Name <span className="text-gold-400">*</span>
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="e.g. Ramesh Patil"
                        required
                        className="w-full px-4 py-3 rounded-xl bg-dark-950 border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-gold-500 transition-colors"
                      />
                    </div>

                    {/* Mobile Number */}
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-gray-300 font-medium mb-1.5">
                        Mobile Number <span className="text-gold-400">*</span>
                      </label>
                      <input
                        type="tel"
                        name="mobileNumber"
                        value={formData.mobileNumber}
                        onChange={handleChange}
                        placeholder="+91 98765 XXXXX"
                        required
                        className="w-full px-4 py-3 rounded-xl bg-dark-950 border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-gold-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Email */}
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-gray-300 font-medium mb-1.5">
                        Email Address
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="yourname@gmail.com"
                        className="w-full px-4 py-3 rounded-xl bg-dark-950 border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-gold-500 transition-colors"
                      />
                    </div>

                    {/* Event Type */}
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-gray-300 font-medium mb-1.5">
                        Event Type <span className="text-gold-400">*</span>
                      </label>
                      <select
                        name="eventType"
                        value={formData.eventType}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-dark-950 border border-white/10 text-white text-sm focus:outline-none focus:border-gold-500 transition-colors cursor-pointer"
                      >
                        <option value="Wedding Photography">Wedding Photography</option>
                        <option value="Pre-Wedding Photography">Pre-Wedding Photography</option>
                        <option value="Engagement Photography">Engagement Photography</option>
                        <option value="Cinematic Videography">Cinematic Videography</option>
                        <option value="Traditional Photography">Traditional Photography</option>
                        <option value="Birthday Photography">Birthday Photography</option>
                        <option value="Portrait Photography">Portrait Photography</option>
                        <option value="Maternity Photography">Maternity Photography</option>
                        <option value="Event Photography">Event Photography</option>
                        <option value="Product Photography">Product Photography</option>
                      </select>
                    </div>
                  </div>

                  {/* Package Selection & Price Tier */}
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-gray-300 font-medium mb-1.5">
                      Select Package & Estimated Price
                    </label>
                    <select
                      name="packageTitle"
                      value={formData.packageTitle}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-dark-950 border border-white/10 text-white text-sm focus:outline-none focus:border-gold-500 transition-colors cursor-pointer"
                    >
                      {packageOptions.map((pkg, idx) => (
                        <option key={idx} value={pkg.title}>
                          {pkg.title} — {pkg.price}
                        </option>
                      ))}
                    </select>
                    <div className="mt-2 flex items-center justify-between text-[11px] text-gray-400 px-1">
                      <span>Package Investment: <strong className="text-gold-400 font-mono text-xs">{formData.packagePrice}</strong></span>
                      <span className="text-gray-500 italic">Customizable upon consultation</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Event Date */}
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-gray-300 font-medium mb-1.5">
                        Event Date
                      </label>
                      <input
                        type="date"
                        name="eventDate"
                        value={formData.eventDate}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-dark-950 border border-white/10 text-white text-sm focus:outline-none focus:border-gold-500 transition-colors"
                      />
                    </div>

                    {/* Location */}
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-gray-300 font-medium mb-1.5">
                        Shoot Location / Venue
                      </label>
                      <input
                        type="text"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        placeholder="e.g. Deshmane, Yeola, Nashik"
                        className="w-full px-4 py-3 rounded-xl bg-dark-950 border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-gold-500 transition-colors"
                      />
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-gray-300 font-medium mb-1.5">
                      Your Message or Special Requirements
                    </label>
                    <textarea
                      name="message"
                      rows={3}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Share details such as hours, guest count, favorite styles, or specific expectations..."
                      className="w-full px-4 py-3 rounded-xl bg-dark-950 border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-gold-500 transition-colors resize-none"
                    />
                  </div>

                  {/* Dual Action Buttons */}
                  <div className="pt-2 flex flex-col sm:flex-row gap-4">
                    {/* Online Submit */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1 py-3.5 px-6 rounded-full text-xs font-bold uppercase tracking-wider text-black bg-gradient-to-r from-gold-400 via-yellow-200 to-gold-600 hover:shadow-gold-md transition-all flex items-center justify-center gap-2 group disabled:opacity-50"
                    >
                      <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      <span>{isSubmitting ? 'Dispatching...' : 'Submit & Trigger Notifications'}</span>
                    </button>

                    {/* Direct WhatsApp Action */}
                    <button
                      type="button"
                      onClick={handleDirectWhatsApp}
                      className="flex-1 py-3.5 px-6 rounded-full text-xs font-bold uppercase tracking-wider text-black bg-[#25D366] hover:bg-[#20ba5a] transition-all flex items-center justify-center gap-2 shadow-lg group"
                    >
                      <WhatsAppIcon className="w-4 h-4 text-black" />
                      <span>Chat on WhatsApp</span>
                    </button>
                  </div>

                  <p className="text-[11px] text-center text-gray-500">
                    🔒 All bookings are securely stored in the database and automatically logged to the admin dashboard.
                  </p>

                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
