// Import mongoose for MongoDB
const mongoose = require('mongoose');

// Define User Schema
const userSchema = new mongoose.Schema({
  // User's full name
  name: {
    type: String,
    required: true,
    trim: true
  },
  // User's email (must be unique)
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  // User's password (will be hashed)
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  // User's bio/description (optional)
  bio: {
    type: String,
    default: 'Hey there! I am using Social Media App'
  },
  // Profile picture URL (optional)
  profilePic: {
    type: String,
    default: 'https://via.placeholder.com/150'
  }
}, {
  timestamps: true // Automatically add createdAt and updatedAt fields
});

// Create and export User model
module.exports = mongoose.model('User', userSchema);
