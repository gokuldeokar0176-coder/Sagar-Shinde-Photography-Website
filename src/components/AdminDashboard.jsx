import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  Bell, 
  CheckCircle, 
  XCircle, 
  Clock, 
  DollarSign, 
  AlertTriangle, 
  RotateCw, 
  Phone, 
  Mail, 
  MapPin, 
  Calendar, 
  Volume2, 
  VolumeX, 
  Settings, 
  Search, 
  ExternalLink,
  ShieldCheck,
  Sparkles,
  Info
} from 'lucide-react';
import { WhatsAppIcon } from './Icons';

// Synthesise luxury audio chime using Web Audio API
function playLuxuryNotificationChime() {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();

    const now = ctx.currentTime;
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();

    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(880, now); // A5 note
    osc1.frequency.exponentialRampToValueAtTime(1320, now + 0.15); // E6 note

    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(440, now);
    osc2.frequency.exponentialRampToValueAtTime(660, now + 0.15);

    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);

    osc1.connect(gain);
    osc2.connect(gain);
    gain.connect(ctx.destination);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 0.6);
    osc2.stop(now + 0.6);
  } catch (e) {
    console.warn('Audio chime playback error:', e);
  }
}

export const AdminDashboard = ({ isOpen, onClose }) => {
  const [bookings, setBookings] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [showConfigModal, setShowConfigModal] = useState(false);
  const [systemStatus, setSystemStatus] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [actionMessage, setActionMessage] = useState('');

  const previousCountRef = useRef(0);

  // Fetch bookings, notifications, and system status
  const fetchData = async () => {
    try {
      // 1. Fetch bookings
      const bRes = await fetch('/api/bookings');
      if (bRes.ok) {
        const bData = await bRes.json();
        setBookings(bData.bookings || []);
      }

      // 2. Fetch notifications
      const nRes = await fetch('/api/notifications');
      if (nRes.ok) {
        const nData = await nRes.json();
        setNotifications(nData.notifications || []);
        
        // Check for new notification sound trigger
        if (nData.unreadCount > previousCountRef.current) {
          if (soundEnabled) {
            playLuxuryNotificationChime();
          }
        }
        previousCountRef.current = nData.unreadCount;
        setUnreadCount(nData.unreadCount || 0);
      }

      // 3. Fetch system config status
      const sRes = await fetch('/api/notifications/system-status');
      if (sRes.ok) {
        const sData = await sRes.json();
        setSystemStatus(sData);
      }
    } catch (err) {
      console.warn('Error polling admin data:', err);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchData();
      const interval = setInterval(fetchData, 4000);
      return () => clearInterval(interval);
    }
  }, [isOpen, soundEnabled]);

  // Mark all notifications read
  const handleMarkAllRead = async () => {
    try {
      await fetch('/api/notifications/mark-read', { method: 'PATCH' });
      setUnreadCount(0);
      previousCountRef.current = 0;
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  // Update status (Approve, Reject, Paid, Cancel)
  const handleUpdateStatus = async (id, status) => {
    setIsLoading(true);
    try {
      const res = await fetch(`/api/bookings/${id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      const data = await res.json();
      if (data.success) {
        setActionMessage(`Status updated to ${status}. Notification triggered.`);
        setTimeout(() => setActionMessage(''), 4000);
        if (soundEnabled) playLuxuryNotificationChime();
        fetchData();
        if (selectedBooking && selectedBooking.id === id) {
          setSelectedBooking(data.booking);
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  // Retry notification
  const handleRetryNotification = async (id, channel) => {
    setIsLoading(true);
    try {
      const res = await fetch(`/api/bookings/${id}/retry`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ channel })
      });
      const data = await res.json();
      if (data.success) {
        setActionMessage(`Retry executed for ${channel}.`);
        setTimeout(() => setActionMessage(''), 4000);
        fetchData();
        if (selectedBooking && selectedBooking.id === id) {
          setSelectedBooking(data.booking);
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  // Filter bookings
  const filteredBookings = bookings.filter(b => {
    const matchesStatus = statusFilter === 'ALL' || b.status === statusFilter;
    const matchesSearch = !searchQuery || 
      b.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.mobileNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.eventType.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-2 sm:p-4 md:p-6 overflow-hidden">
      <div className="relative w-full max-w-7xl h-[92vh] bg-dark-900 border border-gold-500/30 rounded-2xl shadow-2xl flex flex-col overflow-hidden text-gray-200">
        
        {/* Top Control Bar */}
        <div className="p-4 sm:p-6 border-b border-white/10 bg-dark-950/80 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gold-500/20 border border-gold-400/50 flex items-center justify-center text-gold-400 shadow-gold-sm">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-cinzel text-lg sm:text-xl font-bold text-white tracking-wide">
                  SAGAR SHINDE ADMIN
                </h2>
                <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/30">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  Live Server
                </span>
              </div>
              <p className="text-xs text-gray-400">
                Instant WhatsApp & Email Notification Dispatch Center
              </p>
            </div>
          </div>

          {/* Quick Header Actions */}
          <div className="flex items-center gap-3">
            {/* Sound Toggle */}
            <button
              onClick={() => {
                setSoundEnabled(!soundEnabled);
                if (!soundEnabled) playLuxuryNotificationChime();
              }}
              className={`p-2.5 rounded-xl border transition-colors flex items-center gap-1.5 text-xs font-semibold ${
                soundEnabled 
                  ? 'border-gold-500/40 bg-gold-500/10 text-gold-300' 
                  : 'border-white/10 bg-dark-900 text-gray-400'
              }`}
              title={soundEnabled ? 'Chime Sound Enabled' : 'Chime Sound Muted'}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4 text-gold-400" /> : <VolumeX className="w-4 h-4" />}
              <span className="hidden sm:inline">{soundEnabled ? 'Sound On' : 'Muted'}</span>
            </button>

            {/* Config & API Health Drawer */}
            <button
              onClick={() => setShowConfigModal(true)}
              className="p-2.5 rounded-xl border border-white/10 hover:border-gold-500/40 bg-dark-900 text-gray-300 hover:text-white transition-colors flex items-center gap-1.5 text-xs font-semibold"
              title="API Credentials & Configuration"
            >
              <Settings className="w-4 h-4 text-gold-400" />
              <span className="hidden sm:inline">API Setup</span>
            </button>

            {/* Unread Alerts Badge */}
            <button
              onClick={handleMarkAllRead}
              className="relative p-2.5 rounded-xl border border-gold-500/30 bg-black/60 hover:bg-gold-500/10 text-gray-300 transition-colors flex items-center gap-1.5 text-xs font-semibold"
              title="Mark all notifications as read"
            >
              <Bell className="w-4 h-4 text-gold-400" />
              {unreadCount > 0 ? (
                <span className="bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.2 rounded-full animate-pulse">
                  {unreadCount}
                </span>
              ) : (
                <span className="text-[10px] text-gray-400">0</span>
              )}
            </button>

            {/* Close Modal */}
            <button
              onClick={onClose}
              className="p-2.5 rounded-xl border border-white/10 hover:border-red-500/40 bg-dark-900 text-gray-400 hover:text-red-400 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Action alert toast */}
        {actionMessage && (
          <div className="bg-gold-500/20 border-b border-gold-500/40 px-6 py-2.5 text-xs text-gold-200 flex items-center justify-between animate-fade-in">
            <span>✨ {actionMessage}</span>
            <button onClick={() => setActionMessage('')} className="text-gold-400 hover:text-white">✕</button>
          </div>
        )}

        {/* Dashboard Main Workspace */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
          
          {/* Left Column: Bookings Table & Controls (8 Cols) */}
          <div className="lg:col-span-8 flex flex-col border-r border-white/5 overflow-hidden">
            
            {/* Filter Bar & Search */}
            <div className="p-4 border-b border-white/5 bg-dark-900 flex flex-wrap items-center justify-between gap-3">
              {/* Status Filter Tabs */}
              <div className="flex flex-wrap items-center gap-1.5">
                {['ALL', 'PENDING', 'APPROVED', 'PAID', 'REJECTED', 'CANCELLED'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setStatusFilter(tab)}
                    className={`px-3 py-1.5 rounded-lg text-[11px] font-bold uppercase tracking-wider transition-all ${
                      statusFilter === tab
                        ? 'bg-gradient-to-r from-gold-400 to-gold-600 text-black shadow-sm'
                        : 'bg-dark-950 text-gray-400 hover:text-white border border-white/5'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {/* Search input */}
              <div className="relative flex-1 sm:max-w-xs min-w-[200px]">
                <Search className="w-3.5 h-3.5 absolute left-3 top-3 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search ID, customer, phone..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 rounded-xl bg-dark-950 border border-white/10 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-gold-500"
                />
              </div>
            </div>

            {/* Bookings List Table */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {filteredBookings.length === 0 ? (
                <div className="py-20 text-center text-gray-500 text-xs">
                  No bookings found matching current filters.
                </div>
              ) : (
                filteredBookings.map((b) => (
                  <div
                    key={b.id}
                    onClick={() => setSelectedBooking(b)}
                    className={`p-4 rounded-xl border transition-all cursor-pointer ${
                      selectedBooking?.id === b.id
                        ? 'border-gold-500 bg-gold-500/10 shadow-gold-sm'
                        : 'border-white/5 hover:border-gold-500/40 bg-dark-950/60 hover:bg-dark-950'
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold text-gold-400">{b.id}</span>
                          <span className="text-xs text-gray-400">•</span>
                          <h4 className="font-cinzel text-sm font-bold text-white">{b.fullName}</h4>
                        </div>
                        <p className="text-xs text-gray-400 mt-0.5 flex items-center gap-2">
                          <span className="text-gold-300 font-medium">{b.eventType}</span>
                          <span>•</span>
                          <span>{b.eventDate || 'Date TBD'}</span>
                          <span>•</span>
                          <span>{b.location}</span>
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        {/* Status Badge */}
                        <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                          b.status === 'APPROVED' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' :
                          b.status === 'PAID' ? 'bg-green-500/20 text-green-300 border border-green-500/30' :
                          b.status === 'REJECTED' ? 'bg-red-500/20 text-red-400 border border-red-500/30' :
                          b.status === 'CANCELLED' ? 'bg-gray-500/20 text-gray-400 border border-gray-500/30' :
                          'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30'
                        }`}>
                          {b.status}
                        </span>

                        <span className="text-xs font-bold text-white font-mono bg-dark-900 px-2 py-1 rounded border border-white/10">
                          {b.packagePrice}
                        </span>
                      </div>
                    </div>

                    {/* Notification badges strip */}
                    <div className="mt-3 pt-3 border-t border-white/5 flex flex-wrap items-center justify-between text-[11px] gap-2">
                      <div className="flex items-center gap-3">
                        {/* WhatsApp Status */}
                        <div className="flex items-center gap-1">
                          <WhatsAppIcon className="w-3.5 h-3.5 text-emerald-400" />
                          <span className="text-gray-400">WhatsApp:</span>
                          <span className={`font-semibold ${
                            b.whatsappStatus === 'SENT' ? 'text-emerald-400' :
                            b.whatsappStatus === 'CONFIG_REQUIRED' ? 'text-yellow-400' : 'text-red-400'
                          }`}>
                            {b.whatsappStatus}
                          </span>
                        </div>

                        {/* Email Status */}
                        <div className="flex items-center gap-1">
                          <Mail className="w-3.5 h-3.5 text-blue-400" />
                          <span className="text-gray-400">Email:</span>
                          <span className={`font-semibold ${
                            b.emailStatus === 'SENT' ? 'text-emerald-400' :
                            b.emailStatus === 'CONFIG_REQUIRED' ? 'text-yellow-400' : 'text-red-400'
                          }`}>
                            {b.emailStatus}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] text-gray-500">
                          {new Date(b.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

          </div>

          {/* Right Column: Selected Booking Detail & Notification Audit (4 Cols) */}
          <div className="lg:col-span-4 flex flex-col bg-dark-950/40 overflow-hidden">
            
            {selectedBooking ? (
              <div className="flex-1 flex flex-col overflow-y-auto p-4 sm:p-5 space-y-5">
                <div className="border-b border-white/10 pb-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-gold-400">{selectedBooking.id}</span>
                    <span className="text-xs text-gray-400">{new Date(selectedBooking.createdAt).toLocaleDateString()}</span>
                  </div>
                  <h3 className="font-cinzel text-xl font-bold text-white mt-1">
                    {selectedBooking.fullName}
                  </h3>
                  <div className="flex items-center gap-3 mt-2">
                    <a
                      href={`tel:${selectedBooking.mobileNumber}`}
                      className="inline-flex items-center gap-1 text-xs text-gold-300 hover:text-white bg-gold-500/10 px-2.5 py-1 rounded-lg border border-gold-500/20"
                    >
                      <Phone className="w-3 h-3" />
                      <span>{selectedBooking.mobileNumber}</span>
                    </a>
                    {selectedBooking.email && (
                      <a
                        href={`mailto:${selectedBooking.email}`}
                        className="inline-flex items-center gap-1 text-xs text-gray-300 hover:text-white bg-white/5 px-2.5 py-1 rounded-lg"
                      >
                        <Mail className="w-3 h-3" />
                        <span>Email</span>
                      </a>
                    )}
                  </div>
                </div>

                {/* Details Breakdown */}
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between py-1 border-b border-white/5">
                    <span className="text-gray-400">Event Type:</span>
                    <span className="font-semibold text-white">{selectedBooking.eventType}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-white/5">
                    <span className="text-gray-400">Event Date:</span>
                    <span className="font-semibold text-white">{selectedBooking.eventDate || 'TBD'}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-white/5">
                    <span className="text-gray-400">Venue / Location:</span>
                    <span className="font-semibold text-white">{selectedBooking.location}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-white/5">
                    <span className="text-gray-400">Package:</span>
                    <span className="font-semibold text-gold-300">{selectedBooking.packageTitle}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-white/5">
                    <span className="text-gray-400">Agreed Price:</span>
                    <span className="font-bold text-white text-sm font-mono">{selectedBooking.packagePrice}</span>
                  </div>
                </div>

                {selectedBooking.message && (
                  <div className="p-3 rounded-lg bg-black/40 border border-white/5 text-xs text-gray-300">
                    <strong className="text-gold-400 block mb-1">Customer Note:</strong>
                    {selectedBooking.message}
                  </div>
                )}

                {/* Action Controls for Sagar Shinde */}
                <div className="space-y-2 pt-2 border-t border-white/10">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400">
                    Manage Booking Status
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      disabled={isLoading}
                      onClick={() => handleUpdateStatus(selectedBooking.id, 'APPROVED')}
                      className="py-2 px-3 rounded-lg text-xs font-bold uppercase tracking-wider bg-emerald-600/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-600 hover:text-white transition-all flex items-center justify-center gap-1.5"
                    >
                      <CheckCircle className="w-3.5 h-3.5" /> Approve
                    </button>

                    <button
                      disabled={isLoading}
                      onClick={() => handleUpdateStatus(selectedBooking.id, 'PAID')}
                      className="py-2 px-3 rounded-lg text-xs font-bold uppercase tracking-wider bg-green-600/20 text-green-300 border border-green-500/40 hover:bg-green-600 hover:text-white transition-all flex items-center justify-center gap-1.5"
                    >
                      <DollarSign className="w-3.5 h-3.5" /> Mark Paid
                    </button>

                    <button
                      disabled={isLoading}
                      onClick={() => handleUpdateStatus(selectedBooking.id, 'REJECTED')}
                      className="py-2 px-3 rounded-lg text-xs font-bold uppercase tracking-wider bg-red-600/20 text-red-300 border border-red-500/40 hover:bg-red-600 hover:text-white transition-all flex items-center justify-center gap-1.5"
                    >
                      <XCircle className="w-3.5 h-3.5" /> Reject
                    </button>

                    <button
                      disabled={isLoading}
                      onClick={() => handleUpdateStatus(selectedBooking.id, 'CANCELLED')}
                      className="py-2 px-3 rounded-lg text-xs font-bold uppercase tracking-wider bg-gray-600/20 text-gray-300 border border-gray-500/40 hover:bg-gray-600 hover:text-white transition-all flex items-center justify-center gap-1.5"
                    >
                      <AlertTriangle className="w-3.5 h-3.5" /> Cancel
                    </button>
                  </div>
                </div>

                {/* Delivery Logs & Retry Section */}
                <div className="p-3.5 rounded-xl bg-dark-900 border border-white/5 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-gold-400">
                      Notification Audit Log
                    </span>
                    <button
                      disabled={isLoading}
                      onClick={() => handleRetryNotification(selectedBooking.id, 'ALL')}
                      className="text-[10px] font-bold uppercase tracking-wider text-gold-300 hover:text-white flex items-center gap-1 bg-gold-500/10 px-2 py-0.5 rounded border border-gold-500/30"
                    >
                      <RotateCw className="w-3 h-3" /> Retry All
                    </button>
                  </div>

                  {/* WhatsApp delivery card */}
                  <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 text-[11px] space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1 font-semibold text-gray-300">
                        <WhatsAppIcon className="w-3 h-3 text-emerald-400" /> WhatsApp (8421091095)
                      </span>
                      <span className={`text-[10px] font-bold px-1.5 py-0.2 rounded ${
                        selectedBooking.whatsappStatus === 'SENT' ? 'bg-emerald-500/20 text-emerald-400' :
                        selectedBooking.whatsappStatus === 'CONFIG_REQUIRED' ? 'bg-yellow-500/20 text-yellow-300' : 'bg-red-500/20 text-red-400'
                      }`}>
                        {selectedBooking.whatsappStatus}
                      </span>
                    </div>
                    {selectedBooking.whatsappDetails && (
                      <p className="text-[10px] text-gray-400 truncate" title={selectedBooking.whatsappDetails}>
                        {selectedBooking.whatsappDetails}
                      </p>
                    )}
                  </div>

                  {/* Email delivery card */}
                  <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 text-[11px] space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1 font-semibold text-gray-300">
                        <Mail className="w-3 h-3 text-blue-400" /> Email (gokuldeokar617@gmail.com)
                      </span>
                      <span className={`text-[10px] font-bold px-1.5 py-0.2 rounded ${
                        selectedBooking.emailStatus === 'SENT' ? 'bg-emerald-500/20 text-emerald-400' :
                        selectedBooking.emailStatus === 'CONFIG_REQUIRED' ? 'bg-yellow-500/20 text-yellow-300' : 'bg-red-500/20 text-red-400'
                      }`}>
                        {selectedBooking.emailStatus}
                      </span>
                    </div>
                    {selectedBooking.emailDetails && (
                      <p className="text-[10px] text-gray-400 truncate" title={selectedBooking.emailDetails}>
                        {selectedBooking.emailDetails}
                      </p>
                    )}
                  </div>
                </div>

              </div>
            ) : (
              /* If no booking is selected: show Recent Notifications Feed */
              <div className="flex-1 flex flex-col p-4 sm:p-5 overflow-hidden">
                <div className="border-b border-white/10 pb-3 flex items-center justify-between">
                  <h3 className="font-cinzel text-sm font-bold text-white flex items-center gap-2">
                    <Bell className="w-4 h-4 text-gold-400" />
                    Instant Activity Feed
                  </h3>
                  <button
                    onClick={handleMarkAllRead}
                    className="text-[10px] uppercase font-semibold text-gray-400 hover:text-gold-300"
                  >
                    Clear All
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto space-y-2 pt-3">
                  {notifications.length === 0 ? (
                    <p className="text-center text-gray-500 text-xs py-10">No recent notifications.</p>
                  ) : (
                    notifications.map((n) => (
                      <div
                        key={n.id}
                        className={`p-3 rounded-lg border text-xs space-y-1 ${
                          !n.read 
                            ? 'bg-gold-500/10 border-gold-500/30' 
                            : 'bg-black/30 border-white/5 text-gray-400'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-white text-[11px]">{n.title}</span>
                          <span className="text-[9px] text-gray-500 font-mono">
                            {new Date(n.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                        <p className="text-[10px] text-gray-300 truncate">{n.message}</p>
                        <div className="flex items-center gap-2 text-[9px]">
                          <span className="text-gray-400">Target: {n.recipient}</span>
                          <span>•</span>
                          <span className={n.status === 'SENT' ? 'text-emerald-400' : 'text-yellow-400'}>
                            {n.status}
                          </span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

          </div>

        </div>

      </div>

      {/* API Setup & Credentials Modal */}
      {showConfigModal && (
        <div className="fixed inset-0 z-60 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="max-w-2xl w-full bg-dark-900 border border-gold-500/40 rounded-2xl p-6 shadow-2xl max-h-[85vh] overflow-y-auto space-y-5 text-xs text-gray-300">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h3 className="font-cinzel text-lg font-bold text-white flex items-center gap-2">
                <Settings className="w-5 h-5 text-gold-400" />
                API Credentials Configuration Guide
              </h3>
              <button onClick={() => setShowConfigModal(false)} className="text-gray-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Current Health Overview */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3 rounded-xl bg-black/50 border border-white/5 space-y-1.5">
                <span className="font-bold text-white flex items-center gap-1.5">
                  <WhatsAppIcon className="w-3.5 h-3.5 text-emerald-400" /> WhatsApp Cloud API
                </span>
                <p className="text-[11px] text-gray-400">Target: <strong>8421091095</strong></p>
                <span className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded ${
                  systemStatus?.whatsapp?.configured ? 'bg-emerald-500/20 text-emerald-300' : 'bg-yellow-500/20 text-yellow-300'
                }`}>
                  {systemStatus?.whatsapp?.configured ? 'ACTIVE & VERIFIED' : 'SETUP REQUIRED IN .ENV'}
                </span>
              </div>

              <div className="p-3 rounded-xl bg-black/50 border border-white/5 space-y-1.5">
                <span className="font-bold text-white flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-blue-400" /> Email SMTP (Nodemailer)
                </span>
                <p className="text-[11px] text-gray-400">Target: <strong>gokuldeokar617@gmail.com</strong></p>
                <span className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded ${
                  systemStatus?.email?.configured ? 'bg-emerald-500/20 text-emerald-300' : 'bg-yellow-500/20 text-yellow-300'
                }`}>
                  {systemStatus?.email?.configured ? 'ACTIVE & VERIFIED' : 'SETUP REQUIRED IN .ENV'}
                </span>
              </div>
            </div>

            {/* Step 1: WhatsApp Cloud API Instructions */}
            <div className="p-4 rounded-xl bg-dark-950 border border-emerald-500/20 space-y-2">
              <h4 className="font-bold text-emerald-400 text-sm">
                1. How to enable real WhatsApp Business Cloud API delivery:
              </h4>
              <ol className="list-decimal list-inside space-y-1 text-gray-300">
                <li>Log in to <a href="https://developers.facebook.com" target="_blank" rel="noopener noreferrer" className="text-gold-300 underline">developers.facebook.com</a></li>
                <li>Go to <strong>My Apps</strong> &gt; Create App &gt; Select <strong>Business</strong>.</li>
                <li>Add the <strong>WhatsApp</strong> product to your app.</li>
                <li>Under <strong>WhatsApp &gt; API Setup</strong>, copy:
                  <ul className="list-disc list-inside ml-4 text-gray-400">
                    <li><code>Phone number ID</code> &rarr; set as <code>WHATSAPP_PHONE_NUMBER_ID</code> in <code>.env</code></li>
                    <li><code>Temporary or Permanent Access Token</code> &rarr; set as <code>WHATSAPP_ACCESS_TOKEN</code> in <code>.env</code></li>
                  </ul>
                </li>
              </ol>
            </div>

            {/* Step 2: Gmail SMTP Instructions */}
            <div className="p-4 rounded-xl bg-dark-950 border border-blue-500/20 space-y-2">
              <h4 className="font-bold text-blue-400 text-sm">
                2. How to enable real Gmail SMTP delivery:
              </h4>
              <ol className="list-decimal list-inside space-y-1 text-gray-300">
                <li>Go to your Google Account at <a href="https://myaccount.google.com/security" target="_blank" rel="noopener noreferrer" className="text-gold-300 underline">myaccount.google.com/security</a></li>
                <li>Turn on <strong>2-Step Verification</strong>.</li>
                <li>Search for <strong>"App Passwords"</strong> (or visit <code>myaccount.google.com/apppasswords</code>).</li>
                <li>Create an App Password named <em>"Sagar Shinde Photography"</em>.</li>
                <li>Copy the 16-character code and paste it into <code>.env</code> as:
                  <code className="block mt-1 bg-black/60 p-1.5 rounded text-gold-300">SMTP_PASS=your_16_char_password</code>
                </li>
              </ol>
            </div>

            <p className="text-[11px] text-gray-500 italic">
              🔒 Note: All credentials reside strictly in your local <code>.env</code> file and are never sent or exposed to frontend client browsers.
            </p>

            <div className="text-right">
              <button
                onClick={() => setShowConfigModal(false)}
                className="px-5 py-2 rounded-full bg-gradient-to-r from-gold-400 to-gold-600 text-black font-bold uppercase tracking-wider text-xs"
              >
                Close Guide
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
