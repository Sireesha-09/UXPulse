require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const connectDB = require('./config/db');

// Connect to Database
connectDB();

const app = express();

// Middlewares
app.use(cors({
  origin: 'http://localhost:3000', // Allow requests from our React Vite dev server
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve Uploaded Screenshots Statically
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Mount API Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/apps', require('./routes/appRoutes'));
app.use('/api/evaluations', require('./routes/evaluationRoutes'));
app.use('/api/admin', require('./routes/adminRoutes'));
app.use('/api/notifications', require('./routes/notificationRoutes'));
app.use('/api/ai', require('./routes/aiRoutes'));

// Root Endpoint for checking Server health
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: '🚀 UXPulse API Server is operational!',
    timestamp: new Date()
  });
});

// Custom Error Handling Middleware
app.use((err, req, res, next) => {
  console.error('Unhandled Server Error:', err);
  
  // Format Multer size/type exceptions gracefully
  if (err.code === 'LIMIT_FILE_SIZE') {
    return res.status(400).json({ success: false, message: 'File size limit exceeded! Screenshots must be under 5MB.' });
  }

  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'An unexpected internal server error occurred.'
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`============================================================`);
  console.log(`🚀 UXPULSE SERVER IS RUNNING ON PORT ${PORT}`);
  console.log(`ENVIRONMENT: development`);
  console.log(`URL:         http://localhost:${PORT}`);
  console.log(`============================================================`);
});
