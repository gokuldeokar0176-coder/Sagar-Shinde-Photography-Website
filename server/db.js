import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_FILE = path.join(__dirname, '..', 'data', 'bookings.json');

// Initialize database file if not present
function initializeDb() {
  const dir = path.dirname(DB_FILE);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  if (!fs.existsSync(DB_FILE)) {
    const initialData = {
      bookings: [],
      notifications: [],
      counters: {
        bookingSequence: 1001
      }
    };
    fs.writeFileSync(DB_FILE, JSON.stringify(initialData, null, 2), 'utf-8');
  }
}

// Read database
function readDb() {
  initializeDb();
  try {
    const content = fs.readFileSync(DB_FILE, 'utf-8');
    return JSON.parse(content);
  } catch (err) {
    console.error('Error reading database file, recovering:', err);
    return { bookings: [], notifications: [], counters: { bookingSequence: 1001 } };
  }
}

// Save database atomically
function writeDb(data) {
  const tempFile = `${DB_FILE}.tmp`;
  fs.writeFileSync(tempFile, JSON.stringify(data, null, 2), 'utf-8');
  fs.renameSync(tempFile, DB_FILE);
}

// Generate dynamic booking ID: SSP-2026-XXXX
export function generateBookingId() {
  const db = readDb();
  const year = new Date().getFullYear();
  const seq = db.counters?.bookingSequence || 1001;
  db.counters = { ...(db.counters || {}), bookingSequence: seq + 1 };
  writeDb(db);
  return `SSP-${year}-${seq}`;
}

// Create new booking
export function createBooking(bookingData) {
  const db = readDb();
  const newBooking = {
    id: bookingData.id || generateBookingId(),
    fullName: bookingData.fullName || '',
    mobileNumber: bookingData.mobileNumber || '',
    email: bookingData.email || '',
    eventType: bookingData.eventType || 'Wedding Photography',
    eventDate: bookingData.eventDate || '',
    location: bookingData.location || '',
    packageTitle: bookingData.packageTitle || 'Custom Shoot',
    packagePrice: bookingData.packagePrice || '₹25,000',
    message: bookingData.message || '',
    status: 'PENDING', // PENDING, APPROVED, REJECTED, PAID, CANCELLED
    whatsappStatus: 'PENDING', // PENDING, SENT, FAILED, CONFIG_REQUIRED
    emailStatus: 'PENDING',
    whatsappDetails: null,
    emailDetails: null,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  db.bookings.unshift(newBooking);
  writeDb(db);
  return newBooking;
}

// Get all bookings with optional filters
export function getAllBookings(filter = {}) {
  const db = readDb();
  let list = db.bookings || [];

  if (filter.status && filter.status !== 'ALL') {
    list = list.filter(b => b.status === filter.status);
  }

  if (filter.search) {
    const q = filter.search.toLowerCase();
    list = list.filter(b => 
      b.id.toLowerCase().includes(q) ||
      b.fullName.toLowerCase().includes(q) ||
      b.mobileNumber.toLowerCase().includes(q) ||
      b.eventType.toLowerCase().includes(q) ||
      b.location.toLowerCase().includes(q)
    );
  }

  return list;
}

// Get booking by ID
export function getBookingById(id) {
  const db = readDb();
  return (db.bookings || []).find(b => b.id === id) || null;
}

// Update booking status
export function updateBookingStatus(id, newStatus, note = '') {
  const db = readDb();
  const booking = (db.bookings || []).find(b => b.id === id);
  if (!booking) return null;

  booking.status = newStatus;
  booking.updatedAt = new Date().toISOString();
  if (note) {
    booking.adminNotes = booking.adminNotes ? `${booking.adminNotes}\n${note}` : note;
  }

  writeDb(db);
  return booking;
}

// Update notification statuses on booking
export function updateBookingNotificationStatus(id, { whatsappStatus, emailStatus, whatsappDetails, emailDetails }) {
  const db = readDb();
  const booking = (db.bookings || []).find(b => b.id === id);
  if (!booking) return null;

  if (whatsappStatus) booking.whatsappStatus = whatsappStatus;
  if (emailStatus) booking.emailStatus = emailStatus;
  if (whatsappDetails !== undefined) booking.whatsappDetails = whatsappDetails;
  if (emailDetails !== undefined) booking.emailDetails = emailDetails;
  booking.updatedAt = new Date().toISOString();

  writeDb(db);
  return booking;
}

// Check duplicate notification
export function hasNotificationBeenSent(bookingId, eventType, channel) {
  const db = readDb();
  return (db.notifications || []).some(
    n => n.bookingId === bookingId && n.eventType === eventType && n.channel === channel && n.status === 'SENT'
  );
}

// Create notification record
export function createNotificationRecord(record) {
  const db = readDb();
  const newRecord = {
    id: `NOTIF-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    bookingId: record.bookingId,
    eventType: record.eventType, // NEW_BOOKING, APPROVED, REJECTED, PAYMENT_RECEIVED, CANCELLED
    channel: record.channel, // WHATSAPP, EMAIL, SYSTEM
    recipient: record.recipient,
    title: record.title || '',
    message: record.message || '',
    status: record.status, // SENT, FAILED, CONFIG_REQUIRED
    error: record.error || null,
    read: false,
    createdAt: new Date().toISOString()
  };

  db.notifications.unshift(newRecord);
  // Keep last 200 notifications
  if (db.notifications.length > 200) {
    db.notifications = db.notifications.slice(0, 200);
  }

  writeDb(db);
  return newRecord;
}

// Get notifications
export function getNotifications(limit = 50) {
  const db = readDb();
  return (db.notifications || []).slice(0, limit);
}

// Get unread notification count
export function getUnreadNotificationCount() {
  const db = readDb();
  return (db.notifications || []).filter(n => !n.read).length;
}

// Mark notifications read
export function markAllNotificationsRead() {
  const db = readDb();
  db.notifications.forEach(n => { n.read = true; });
  writeDb(db);
  return true;
}

initializeDb();
