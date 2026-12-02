import express from 'express';
import { 
  createBooking, 
  getAllBookings, 
  getBookingById, 
  updateBookingStatus 
} from '../db.js';
import { 
  dispatchBookingNotifications, 
  retryNotification 
} from '../services/notificationManager.js';

const router = express.Router();

/**
 * POST /api/bookings
 * Create new booking and trigger automatic instant notifications
 */
router.post('/', async (req, res) => {
  try {
    const { 
      fullName, 
      mobileNumber, 
      email, 
      eventType, 
      eventDate, 
      location, 
      packageTitle, 
      packagePrice, 
      message 
    } = req.body;

    if (!fullName || !mobileNumber) {
      return res.status(400).json({ 
        success: false, 
        error: 'Full Name and Mobile Number are required.' 
      });
    }

    // 1. Save booking in DB
    const booking = createBooking({
      fullName,
      mobileNumber,
      email,
      eventType: eventType || 'Wedding Photography',
      eventDate,
      location,
      packageTitle: packageTitle || 'Custom Shoot',
      packagePrice: packagePrice || '₹25,000',
      message
    });

    console.log(`[API] New Booking Created: ${booking.id} for ${booking.fullName}`);

    // 2. Trigger notifications immediately
    const notificationResults = await dispatchBookingNotifications(booking, 'NEW_BOOKING');

    // 3. Return full response
    return res.status(201).json({
      success: true,
      message: 'Booking created and notifications triggered successfully.',
      booking: getBookingById(booking.id),
      notifications: notificationResults
    });
  } catch (err) {
    console.error('[API] Error creating booking:', err);
    return res.status(500).json({ 
      success: false, 
      error: 'Internal server error processing booking.' 
    });
  }
});

/**
 * GET /api/bookings
 * Retrieve list of bookings with optional filtering
 */
router.get('/', (req, res) => {
  try {
    const { status, search } = req.query;
    const bookings = getAllBookings({ status, search });
    return res.json({ success: true, count: bookings.length, bookings });
  } catch (err) {
    console.error('[API] Error fetching bookings:', err);
    return res.status(500).json({ success: false, error: 'Failed to fetch bookings.' });
  }
});

/**
 * GET /api/bookings/:id
 * Retrieve single booking by ID
 */
router.get('/:id', (req, res) => {
  try {
    const booking = getBookingById(req.params.id);
    if (!booking) {
      return res.status(404).json({ success: false, error: 'Booking not found.' });
    }
    return res.json({ success: true, booking });
  } catch (err) {
    return res.status(500).json({ success: false, error: 'Error retrieving booking.' });
  }
});

/**
 * PATCH /api/bookings/:id/status
 * Update booking status: APPROVED, REJECTED, PAID, CANCELLED
 */
router.patch('/:id/status', async (req, res) => {
  try {
    const { status, note } = req.body;
    const validStatuses = ['PENDING', 'APPROVED', 'REJECTED', 'PAID', 'CANCELLED'];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({ success: false, error: 'Invalid status provided.' });
    }

    const updated = updateBookingStatus(req.params.id, status, note);
    if (!updated) {
      return res.status(404).json({ success: false, error: 'Booking not found.' });
    }

    // Trigger status update notifications
    const eventMap = {
      APPROVED: 'BOOKING_APPROVED',
      REJECTED: 'BOOKING_REJECTED',
      PAID: 'PAYMENT_RECEIVED',
      CANCELLED: 'BOOKING_CANCELLED'
    };

    let notificationResults = null;
    if (eventMap[status]) {
      notificationResults = await dispatchBookingNotifications(updated, eventMap[status]);
    }

    return res.json({
      success: true,
      message: `Booking status updated to ${status}.`,
      booking: getBookingById(req.params.id),
      notifications: notificationResults
    });
  } catch (err) {
    console.error('[API] Error updating booking status:', err);
    return res.status(500).json({ success: false, error: 'Failed to update booking status.' });
  }
});

/**
 * POST /api/bookings/:id/retry
 * Retry failed notification (WHATSAPP, EMAIL, ALL)
 */
router.post('/:id/retry', async (req, res) => {
  try {
    const { channel } = req.body; // 'WHATSAPP' | 'EMAIL' | 'ALL'
    const results = await retryNotification(req.params.id, channel || 'ALL');
    return res.json({
      success: true,
      message: 'Notification retry executed.',
      results,
      booking: getBookingById(req.params.id)
    });
  } catch (err) {
    console.error('[API] Error retrying notification:', err);
    return res.status(500).json({ success: false, error: err.message || 'Retry failed.' });
  }
});

export default router;
