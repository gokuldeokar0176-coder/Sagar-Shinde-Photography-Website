import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
dotenv.config();

const TARGET_EMAIL = process.env.NOTIFICATION_EMAIL || 'gokuldeokar617@gmail.com';

// Generate luxury dark & gold HTML email template
export function buildBookingEmailHtml(booking, eventType = 'NEW_BOOKING') {
  const titles = {
    NEW_BOOKING: 'New Photography Booking Received!',
    BOOKING_APPROVED: 'Booking Approved',
    BOOKING_REJECTED: 'Booking Rejected',
    PAYMENT_RECEIVED: 'Payment Received',
    BOOKING_CANCELLED: 'Booking Cancelled'
  };

  const statusColors = {
    PENDING: '#EAB308',
    APPROVED: '#22C55E',
    REJECTED: '#EF4444',
    PAID: '#10B981',
    CANCELLED: '#6B7280'
  };

  const currentStatus = booking.status || 'PENDING';
  const statusColor = statusColors[currentStatus] || '#D4AF37';
  const heading = titles[eventType] || 'New Booking Enquiry';

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>${heading}</title>
  <style>
    body { margin: 0; padding: 0; background-color: #080808; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #F3F4F6; }
    .wrapper { max-width: 600px; margin: 30px auto; background-color: #111111; border: 1px solid rgba(212, 175, 55, 0.3); border-radius: 16px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.8); }
    .header { background: linear-gradient(135deg, #161616 0%, #0a0a0a 100%); padding: 30px; text-align: center; border-bottom: 1px solid rgba(212, 175, 55, 0.2); }
    .brand-title { font-family: 'Cinzel', Georgia, serif; font-size: 24px; font-weight: 800; letter-spacing: 2px; color: #FFFFFF; margin: 0; }
    .brand-sub { font-size: 11px; letter-spacing: 3px; color: #D4AF37; text-transform: uppercase; margin-top: 4px; }
    .banner { background: linear-gradient(90deg, rgba(212,175,55,0.15) 0%, rgba(212,175,55,0.05) 100%); padding: 18px 30px; border-bottom: 1px solid rgba(255,255,255,0.05); }
    .banner h2 { margin: 0; font-size: 18px; color: #F5ECD3; }
    .banner p { margin: 4px 0 0 0; font-size: 13px; color: #9CA3AF; }
    .content { padding: 30px; }
    .details-table { width: 100%; border-collapse: collapse; margin-top: 10px; }
    .details-table td { padding: 12px 14px; border-bottom: 1px solid rgba(255,255,255,0.05); font-size: 14px; }
    .details-table td.label { color: #9CA3AF; width: 35%; font-weight: 500; }
    .details-table td.value { color: #FFFFFF; font-weight: 600; }
    .badge { display: inline-block; padding: 4px 10px; border-radius: 9999px; font-size: 11px; font-weight: 700; letter-spacing: 1px; text-transform: uppercase; color: #000; background-color: ${statusColor}; }
    .message-box { margin-top: 20px; background: rgba(0,0,0,0.4); border-left: 3px solid #D4AF37; padding: 15px; border-radius: 4px; font-size: 13px; color: #D1D5DB; line-height: 1.5; }
    .btn-container { text-align: center; margin: 30px 0 10px 0; }
    .btn-gold { display: inline-block; background: linear-gradient(135deg, #D4AF37 0%, #AA771C 100%); color: #000000 !important; font-weight: 700; font-size: 13px; letter-spacing: 1px; text-transform: uppercase; text-decoration: none; padding: 14px 28px; border-radius: 9999px; }
    .footer { background-color: #0a0a0a; padding: 20px; text-align: center; border-top: 1px solid rgba(255,255,255,0.05); font-size: 11px; color: #6B7280; }
  </style>
</head>
<body>
  <div class="wrapper">
    <div class="header">
      <h1 class="brand-title">SAGAR SHINDE PHOTOGRAPHY</h1>
      <div class="brand-sub">Deshmane, Yeola, Maharashtra</div>
    </div>
    <div class="banner">
      <h2>🔔 ${heading}</h2>
      <p>Booking ID: <strong style="color: #D4AF37;">${booking.id}</strong></p>
    </div>
    <div class="content">
      <table class="details-table">
        <tr>
          <td class="label">Customer Name</td>
          <td class="value">${booking.fullName}</td>
        </tr>
        <tr>
          <td class="label">Mobile Number</td>
          <td class="value"><a href="tel:${booking.mobileNumber}" style="color: #D4AF37; text-decoration: none;">${booking.mobileNumber}</a></td>
        </tr>
        <tr>
          <td class="label">Email Address</td>
          <td class="value"><a href="mailto:${booking.email}" style="color: #9CA3AF; text-decoration: none;">${booking.email || 'Not provided'}</a></td>
        </tr>
        <tr>
          <td class="label">Event Type</td>
          <td class="value" style="color: #F3E5AB;">${booking.eventType}</td>
        </tr>
        <tr>
          <td class="label">Event Date</td>
          <td class="value">${booking.eventDate || 'To be scheduled'}</td>
        </tr>
        <tr>
          <td class="label">Shoot Location</td>
          <td class="value">${booking.location || 'Deshmane / Yeola / Maharashtra'}</td>
        </tr>
        <tr>
          <td class="label">Package Chosen</td>
          <td class="value">${booking.packageTitle || 'Custom Shoot'}</td>
        </tr>
        <tr>
          <td class="label">Package Price</td>
          <td class="value" style="color: #D4AF37; font-size: 16px;">${booking.packagePrice || '₹25,000'}</td>
        </tr>
        <tr>
          <td class="label">Booking Status</td>
          <td class="value"><span class="badge">${currentStatus}</span></td>
        </tr>
      </table>

      ${booking.message ? `
      <div class="message-box">
        <strong style="color: #D4AF37;">Customer Note:</strong><br />
        ${booking.message.replace(/\n/g, '<br />')}
      </div>
      ` : ''}

      <div class="btn-container">
        <a href="http://localhost:3000/#admin" class="btn-gold">Open Admin Dashboard</a>
      </div>
    </div>
    <div class="footer">
      Sagar Shinde Photography • Automatic Booking System<br />
      Target Notification Email: ${TARGET_EMAIL}
    </div>
  </div>
</body>
</html>
  `;
}

/**
 * Send email notification using Nodemailer SMTP
 */
export async function sendEmailNotification(booking, eventType = 'NEW_BOOKING') {
  const host = process.env.SMTP_HOST || 'smtp.gmail.com';
  const port = parseInt(process.env.SMTP_PORT || '465', 10);
  const secure = process.env.SMTP_SECURE === 'true' || port === 465;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  const subject = eventType === 'NEW_BOOKING'
    ? `New Photography Booking Received! - ${booking.id} (${booking.fullName})`
    : `Booking Update [${booking.status}] - ${booking.id} (${booking.fullName})`;

  const htmlContent = buildBookingEmailHtml(booking, eventType);

  // Check if SMTP credentials exist
  if (!user || !pass) {
    const errorDetails = 'Email SMTP credentials missing in .env (SMTP_USER or SMTP_PASS)';
    console.warn(`[Email Service] ${errorDetails}. Notification logged as CONFIG_REQUIRED.`);
    return {
      status: 'CONFIG_REQUIRED',
      recipient: TARGET_EMAIL,
      subject,
      error: errorDetails,
      instructions: 'Please configure SMTP_USER and SMTP_PASS (e.g., Gmail App Password) in .env'
    };
  }

  try {
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure,
      auth: {
        user,
        pass
      }
    });

    const info = await transporter.sendMail({
      from: `"Sagar Shinde Photography" <${user}>`,
      to: TARGET_EMAIL,
      subject,
      html: htmlContent
    });

    console.log(`[Email Service] Successfully delivered email to ${TARGET_EMAIL}. Message ID:`, info.messageId);
    return {
      status: 'SENT',
      recipient: TARGET_EMAIL,
      subject,
      messageId: info.messageId,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    console.error('[Email Service] Error sending email via SMTP:', error);
    return {
      status: 'FAILED',
      recipient: TARGET_EMAIL,
      subject,
      error: error.message || 'SMTP delivery failure'
    };
  }
}
