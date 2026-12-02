import express from 'express';
import { 
  getNotifications, 
  getUnreadNotificationCount, 
  markAllNotificationsRead 
} from '../db.js';
import dotenv from 'dotenv';
dotenv.config();

const router = express.Router();

/**
 * GET /api/notifications
 * Fetch recent notifications and unread counter
 */
router.get('/', (req, res) => {
  try {
    const limit = parseInt(req.query.limit || '50', 10);
    const notifications = getNotifications(limit);
    const unreadCount = getUnreadNotificationCount();

    return res.json({
      success: true,
      unreadCount,
      count: notifications.length,
      notifications
    });
  } catch (err) {
    console.error('[API] Error fetching notifications:', err);
    return res.status(500).json({ success: false, error: 'Failed to fetch notifications.' });
  }
});

/**
 * PATCH /api/notifications/mark-read
 * Mark all notifications as read
 */
router.patch('/mark-read', (req, res) => {
  try {
    markAllNotificationsRead();
    return res.json({ success: true, message: 'All notifications marked as read.', unreadCount: 0 });
  } catch (err) {
    return res.status(500).json({ success: false, error: 'Failed to mark notifications read.' });
  }
});

/**
 * GET /api/notifications/system-status
 * Check configuration health for WhatsApp Business Cloud API & Email SMTP
 */
router.get('/system-status', (req, res) => {
  const whatsappConfigured = Boolean(process.env.WHATSAPP_PHONE_NUMBER_ID && process.env.WHATSAPP_ACCESS_TOKEN);
  const emailConfigured = Boolean(process.env.SMTP_USER && process.env.SMTP_PASS);

  return res.json({
    success: true,
    whatsapp: {
      targetNumber: process.env.PHOTOGRAPHER_WHATSAPP || '8421091095',
      configured: whatsappConfigured,
      phoneNumberIdSet: Boolean(process.env.WHATSAPP_PHONE_NUMBER_ID),
      tokenSet: Boolean(process.env.WHATSAPP_ACCESS_TOKEN),
      provider: 'Meta WhatsApp Business Cloud API (v19.0)'
    },
    email: {
      targetEmail: process.env.NOTIFICATION_EMAIL || 'gokuldeokar617@gmail.com',
      configured: emailConfigured,
      smtpHost: process.env.SMTP_HOST || 'smtp.gmail.com',
      smtpUserSet: Boolean(process.env.SMTP_USER),
      smtpPassSet: Boolean(process.env.SMTP_PASS),
      provider: 'Nodemailer Secure SMTP'
    }
  });
});

export default router;
