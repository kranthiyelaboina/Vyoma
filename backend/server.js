const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const assessmentRoutes = require('./routes/assessmentRoutes');
const ttsRoutes = require('./routes/ttsRoutes'); // ✅ Add TTS routes
const errorHandler = require('./middleware/errorHandler'); // ✅ Add error handler

dotenv.config();
connectDB();

const app = express();

// Middleware
app.use(express.json());
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));

// Global health check
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'Vyoma Backend Server is running',
    timestamp: new Date().toISOString(),
    services: {
      assessment: 'active',
      tts: 'active',
      database: 'connected'
    }
  });
});

// Routes
console.log('Loading routes...');
console.log('assessmentRoutes:', assessmentRoutes);

app.use('/api/assessment', assessmentRoutes);
app.use('/api/tts', ttsRoutes); // ✅ Add TTS routes

// Error handling middleware (must be last)
app.use(errorHandler);

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: 'Route not found',
    message: `Cannot ${req.method} ${req.path}`
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`\n${'='.repeat(50)}`);
  console.log(`🚀 Vyoma Backend Server Started`);
  console.log(`${'='.repeat(50)}`);
  console.log(`📍 Server URL: http://localhost:${PORT}`);
  console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`\n📊 Available Endpoints:`);
  console.log(`   GET  /health - Server health check`);
  console.log(`   POST /api/assessment/submit - Submit assessment`);
  console.log(`   GET  /api/assessment/dashboard - Get dashboard`);
  console.log(`   POST /api/assessment/activity - Log activity`);
  console.log(`   GET  /api/tts/health - TTS health check`);
  console.log(`   POST /api/tts/synthesize - Generate speech`);
  console.log(`   GET  /api/tts/voices - List voices`);
  console.log(`   GET  /api/tts/therapy-voices - Recommended voices`);
  console.log(`${'='.repeat(50)}\n`);
});

// Handle graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM signal received: closing HTTP server');
  server.close(() => {
    console.log('HTTP server closed');
  });
});