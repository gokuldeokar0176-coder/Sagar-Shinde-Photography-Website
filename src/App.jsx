import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Gallery } from './components/Gallery';
import { Booking } from './components/Booking';
import { Testimonials } from './components/Testimonials';
import { InstagramFeed } from './components/InstagramFeed';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { AdminDashboard } from './components/AdminDashboard';
import { MessageSquare } from 'lucide-react';

export function App() {
  const [selectedService, setSelectedService] = useState(null);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  const fetchUnread = async () => {
    try {
      const res = await fetch('/api/notifications');
      if (res.ok) {
        const data = await res.json();
        setUnreadCount(data.unreadCount || 0);
      }
    } catch {
      // Backend may be offline or starting up
    }
  };

  useEffect(() => {
    fetchUnread();
    const interval = setInterval(fetchUnread, 8000);
    return () => clearInterval(interval);
  }, []);

  const handleSelectService = (serviceId) => {
    setSelectedService(serviceId);
  };

  return (
    <div className="min-h-screen bg-[#080808] text-gray-100 flex flex-col font-sans selection:bg-gold-500/30 selection:text-gold-200">
      {/* Top Luxury Navbar */}
      <Navbar 
        onSelectService={handleSelectService} 
        onOpenAdmin={() => setIsAdminOpen(true)}
        unreadCount={unreadCount}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* 1. Home / Hero Section */}
        <Hero />

        {/* 2. About Me Section */}
        <About />

        {/* 3. Services Section */}
        <Services onSelectService={handleSelectService} />

        {/* 4. Portfolio / Gallery Section with Lightbox */}
        <Gallery />

        {/* 5. Booking Section with WhatsApp Integration */}
        <Booking selectedService={selectedService} onBookingCreated={fetchUnread} />

        {/* 6. Testimonials Section */}
        <Testimonials />

        {/* 7. Instagram Section */}
        <InstagramFeed />

        {/* 8. Contact Section */}
        <Contact />
      </main>

      {/* 9. Footer */}
      <Footer />

      {/* 10. Admin Notification & Booking Dashboard Modal */}
      <AdminDashboard 
        isOpen={isAdminOpen} 
        onClose={() => {
          setIsAdminOpen(false);
          fetchUnread();
        }} 
      />

      {/* Floating Fast WhatsApp Action Button */}
      <a
        href="https://wa.me/918421091095?text=Hello%20Sagar%20Shinde%20Photography!%20I%20am%20interested%20in%20booking%20a%20shoot."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 bg-[#25D366] hover:bg-[#20ba5a] text-black p-3.5 rounded-full shadow-2xl hover:scale-110 transition-all duration-300 flex items-center justify-center group"
        aria-label="Direct WhatsApp Message"
      >
        <MessageSquare className="w-6 h-6 text-black" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs group-hover:ml-2 transition-all duration-500 ease-in-out text-xs font-bold uppercase tracking-wider text-black">
          Chat With Sagar
        </span>
      </a>
    </div>
  );
}

export default App;
