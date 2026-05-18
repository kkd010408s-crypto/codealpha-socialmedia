// Import mongoose for MongoDB
const mongoose = require('mongoose');

// Define Post Schema
const postSchema = new mongoose.Schema({
  // Reference to the user who created the post
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', // Reference to User model
    required: true
  },
  // Post content/text
  content: {
    type: String,
    required: true,
    trim: true
  },
  // Optional image URL
  image: {
    type: String,
    default: ''
  },
  // Array of user IDs who liked the post
  likes: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  // Array of comments on the post
  comments: [{
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    text: {
      type: String,
      required: true
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  }]
}, {
  timestamps: true // Automatically add createdAt and updatedAt fields
});

// Create and export Post model
module.exports = mongoose.model('Post', postSchema);
