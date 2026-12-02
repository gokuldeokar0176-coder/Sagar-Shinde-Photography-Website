import { 
  hasNotificationBeenSent, 
  createNotificationRecord, 
  updateBookingNotificationStatus,
  getBookingById
} from '../db.js';
import { sendWhatsAppNotification } from './whatsappService.js';
import { sendEmailNotification } from './emailService.js';

/**
 * Dispatch notifications for a booking event (NEW_BOOKING, APPROVED, REJECTED, PAYMENT_RECEIVED, CANCELLED)
 */
export async function dispatchBookingNotifications(booking, eventType = 'NEW_BOOKING', isRetry = false) {
  const results = {
    whatsapp: null,
    email: null
  };

  // 1. WhatsApp Notification Dispatch
  const alreadySentWA = !isRetry && hasNotificationBeenSent(booking.id, eventType, 'WHATSAPP');
  if (alreadySentWA) {
    console.log(`[Notification Manager] Skipping duplicate WhatsApp for ${booking.id} (${eventType})`);
    results.whatsapp = { status: 'SKIPPED_DUPLICATE' };
  } else {
    const waResult = await sendWhatsAppNotification(booking, eventType);
    results.whatsapp = waResult;

    createNotificationRecord({
      bookingId: booking.id,
      eventType,
      channel: 'WHATSAPP',
      recipient: waResult.recipient,
      title: `WhatsApp: ${eventType}`,
      message: waResult.message,
      status: waResult.status,
      error: waResult.error
    });
  }

  // 2. Email Notification Dispatch
  const alreadySentEmail = !isRetry && hasNotificationBeenSent(booking.id, eventType, 'EMAIL');
  if (alreadySentEmail) {
    console.log(`[Notification Manager] Skipping duplicate Email for ${booking.id} (${eventType})`);
    results.email = { status: 'SKIPPED_DUPLICATE' };
  } else {
    const emailResult = await sendEmailNotification(booking, eventType);
    results.email = emailResult;

    createNotificationRecord({
      bookingId: booking.id,
      eventType,
      channel: 'EMAIL',
      recipient: emailResult.recipient,
      title: `Email: ${eventType}`,
      message: emailResult.subject,
      status: emailResult.status,
      error: emailResult.error
    });
  }

  // 3. Update status on booking record
  updateBookingNotificationStatus(booking.id, {
    whatsappStatus: results.whatsapp?.status || 'PENDING',
    emailStatus: results.email?.status || 'PENDING',
    whatsappDetails: results.whatsapp?.error || results.whatsapp?.messageId || null,
    emailDetails: results.email?.error || results.email?.messageId || null
  });

  return results;
}

/**
 * Retry failed notification for a specific channel
 */
export async function retryNotification(bookingId, channel) {
  const booking = getBookingById(bookingId);
  if (!booking) {
    throw new Error(`Booking ${bookingId} not found`);
  }

  const results = {};

  if (channel === 'WHATSAPP' || channel === 'ALL') {
    const waResult = await sendWhatsAppNotification(booking, 'NEW_BOOKING');
    createNotificationRecord({
      bookingId: booking.id,
      eventType: 'RETRY_WHATSAPP',
      channel: 'WHATSAPP',
      recipient: waResult.recipient,
      title: `WhatsApp (Retry)`,
      message: waResult.message,
      status: waResult.status,
      error: waResult.error
    });
    updateBookingNotificationStatus(booking.id, {
      whatsappStatus: waResult.status,
      whatsappDetails: waResult.error || waResult.messageId || null
    });
    results.whatsapp = waResult;
  }

  if (channel === 'EMAIL' || channel === 'ALL') {
    const emailResult = await sendEmailNotification(booking, 'NEW_BOOKING');
    createNotificationRecord({
      bookingId: booking.id,
      eventType: 'RETRY_EMAIL',
      channel: 'EMAIL',
      recipient: emailResult.recipient,
      title: `Email (Retry)`,
      message: emailResult.subject,
      status: emailResult.status,
      error: emailResult.error
    });
    updateBookingNotificationStatus(booking.id, {
      emailStatus: emailResult.status,
      emailDetails: emailResult.error || emailResult.messageId || null
    });
    results.email = emailResult;
  }

  return results;
}
