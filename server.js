const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const mongoose = require('mongoose');
const connectDB = require('./config/database');
const errorHandler = require('./middleware/errorHandler');
const swaggerSetup = require('./swagger'); // Add Swagger setup

dotenv.config();

const app = express();

// Middleware
app.use(cors({ origin: process.env.FRONTEND_URL }));
app.use(express.json());

// Connect to MongoDB
connectDB();

// Setup Swagger
swaggerSetup(app);

// Health Check Endpoint
app.get('/api/health', async (req, res) => {
  const healthCheck = {
    uptime: process.uptime(),
    message: 'OK',
    timestamp: Date.now(),
    database: 'disconnected',
  };

  try {
    // Check MongoDB connection status
    if (mongoose.connection.readyState === 1) {
      healthCheck.database = 'connected';
    }
    res.status(200).json(healthCheck);
  } catch (error) {
    healthCheck.message = error.message;
    healthCheck.database = 'error';
    res.status(503).json(healthCheck);
  }
});

// Routes
app.use('/api/names', require('./routes/names'));
app.use('/api/categories', require('./routes/categories'));

// Error handling middleware
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));