// Import User and Post models
const User = require('../models/User');
const Post = require('../models/Post');
const { userStorage, postStorage, populatePost } = require('../inMemoryStorage');

// Check if using MongoDB
const useMongoose = () => {
  return User.db && User.db.readyState === 1;
};

// Get user profile by ID
exports.getUserProfile = async (req, res) => {
  try {
    const userId = req.params.id;

    if (useMongoose()) {
      // MongoDB version
      const user = await User.findById(userId).select('-password');
      
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }

      const posts = await Post.find({ userId })
        .populate('userId', 'name profilePic')
        .populate('comments.userId', 'name profilePic')
        .sort({ createdAt: -1 });

      res.json({
        user,
        posts
      });
    } else {
      // In-memory storage version
      const user = userStorage.findById(userId);
      
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }

      // Remove password from response
      const { password, ...userWithoutPassword } = user;

      const posts = postStorage.findByUserId(userId);
      const populatedPosts = posts.map(post => populatePost(post));

      res.json({
        user: userWithoutPassword,
        posts: populatedPosts
      });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
