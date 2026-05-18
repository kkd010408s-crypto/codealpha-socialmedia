// Import required packages
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

// Load environment variables from .env file
dotenv.config();

// Import routes
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const postRoutes = require('./routes/postRoutes');

// Initialize Express app
const app = express();

// Middleware
app.use(cors()); // Enable CORS for frontend communication
app.use(express.json()); // Parse JSON request bodies

// Check if MongoDB should be used
const USE_MONGODB = process.env.MONGODB_URI && 
                    !process.env.MONGODB_URI.includes('username:password') &&
                    !process.env.MONGODB_URI.includes('<db_password>');

// Connect to MongoDB (optional)
if (USE_MONGODB) {
  mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('✅ Connected to MongoDB'))
    .catch((err) => {
      console.error('❌ MongoDB connection error:', err);
      console.log('⚠️  Falling back to in-memory storage');
    });
} else {
  console.log('📝 Running in IN-MEMORY mode (no database)');
  console.log('⚠️  Data will be lost when server restarts');
  console.log('✅ Perfect for testing and development!');
}

// Basic route for testing
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to Social Media API' });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/posts', postRoutes);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});
