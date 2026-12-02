import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import bookingsRoutes from './routes/bookingsRoutes.js';
import notificationsRoutes from './routes/notificationsRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS for frontend clients
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PATCH', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Body parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/bookings', bookingsRoutes);
app.use('/api/notifications', notificationsRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ONLINE',
    service: 'Sagar Shinde Photography Notification Server',
    photographerWhatsApp: process.env.PHOTOGRAPHER_WHATSAPP || '8421091095',
    notificationEmail: process.env.NOTIFICATION_EMAIL || 'gokuldeokar617@gmail.com',
    timestamp: new Date().toISOString()
  });
});

app.listen(PORT, () => {
  console.log(`====================================================`);
  console.log(`🚀 Sagar Shinde Photography Notification Server`);
  console.log(`📡 Running at http://localhost:${PORT}`);
  console.log(`🔔 WhatsApp Target: ${process.env.PHOTOGRAPHER_WHATSAPP || '8421091095'}`);
  console.log(`✉️ Email Target: ${process.env.NOTIFICATION_EMAIL || 'gokuldeokar617@gmail.com'}`);
  console.log(`====================================================`);
});
