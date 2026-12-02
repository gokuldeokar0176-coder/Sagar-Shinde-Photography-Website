import dotenv from 'dotenv';
dotenv.config();

const TARGET_WHATSAPP = process.env.PHOTOGRAPHER_WHATSAPP || '8421091095';

// Format phone number to international WhatsApp format (e.g. 918421091095)
export function sanitizeWhatsAppNumber(number) {
  let cleaned = (number || '').replace(/\D/g, '');
  if (cleaned.length === 10) {
    cleaned = '91' + cleaned;
  }
  return cleaned;
}

// Generate the exact required WhatsApp notification message
export function buildBookingWhatsAppMessage(booking) {
  return `🔔 NEW PHOTOGRAPHY BOOKING!
Hello Sagar Shinde,
You have received a new booking!

Booking Details:
Booking ID: ${booking.id}
Customer Name: ${booking.fullName}
Mobile: ${booking.mobileNumber}
Event: ${booking.eventType}
Event Date: ${booking.eventDate || 'To be scheduled'}
Location: ${booking.location || 'Deshmane / Yeola / Maharashtra'}
Package: ${booking.packageTitle || 'Standard Photography Package'}
Price: ${booking.packagePrice || '₹25,000'}
Status: ${booking.status || 'PENDING'}

Please check your Admin Dashboard.`;
}

// Generate status update WhatsApp message
export function buildStatusWhatsAppMessage(booking, eventType) {
  const titles = {
    BOOKING_APPROVED: '✅ BOOKING APPROVED',
    BOOKING_REJECTED: '❌ BOOKING REJECTED',
    PAYMENT_RECEIVED: '💰 PAYMENT RECEIVED',
    BOOKING_CANCELLED: '⚠️ BOOKING CANCELLED'
  };

  const title = titles[eventType] || '📋 BOOKING UPDATE';

  return `${title}
Hello Sagar Shinde,
Status update for Booking ${booking.id}:

Customer: ${booking.fullName} (${booking.mobileNumber})
Event: ${booking.eventType} on ${booking.eventDate || 'N/A'}
Location: ${booking.location}
New Status: ${booking.status}
Package: ${booking.packageTitle} (${booking.packagePrice})

Admin Dashboard has been updated.`;
}

/**
 * Send WhatsApp Notification via Meta WhatsApp Business Cloud API
 */
export async function sendWhatsAppNotification(booking, eventType = 'NEW_BOOKING') {
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const accessToken = process.env.WHATSAPP_ACCESS_TOKEN;
  const recipient = sanitizeWhatsAppNumber(TARGET_WHATSAPP);

  const messageText = eventType === 'NEW_BOOKING' 
    ? buildBookingWhatsAppMessage(booking)
    : buildStatusWhatsAppMessage(booking, eventType);

  // Check if credentials exist
  if (!phoneNumberId || !accessToken) {
    const errorDetails = 'WhatsApp Business Cloud API credentials missing in .env (WHATSAPP_PHONE_NUMBER_ID or WHATSAPP_ACCESS_TOKEN)';
    console.warn(`[WhatsApp Service] ${errorDetails}. Notification logged as CONFIG_REQUIRED.`);
    return {
      status: 'CONFIG_REQUIRED',
      recipient,
      message: messageText,
      error: errorDetails,
      instructions: 'Please configure WHATSAPP_PHONE_NUMBER_ID and WHATSAPP_ACCESS_TOKEN in .env'
    };
  }

  try {
    const url = `https://graph.facebook.com/v19.0/${phoneNumberId}/messages`;
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        messaging_product: 'whatsapp',
        recipient_type: 'individual',
        to: recipient,
        type: 'text',
        text: {
          preview_url: false,
          body: messageText
        }
      })
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('[WhatsApp Service] Meta Cloud API Error:', data);
      return {
        status: 'FAILED',
        recipient,
        message: messageText,
        error: data.error?.message || 'Meta Cloud API rejected request',
        rawResponse: data
      };
    }

    console.log(`[WhatsApp Service] Successfully sent message to ${recipient}. Message ID:`, data.messages?.[0]?.id);
    return {
      status: 'SENT',
      recipient,
      message: messageText,
      messageId: data.messages?.[0]?.id,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    console.error('[WhatsApp Service] Network exception sending WhatsApp:', error);
    return {
      status: 'FAILED',
      recipient,
      message: messageText,
      error: error.message || 'Network error connecting to Meta WhatsApp Cloud API'
    };
  }
}
