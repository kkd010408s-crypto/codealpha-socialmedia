// Import Post and User models
const Post = require('../models/Post');
const User = require('../models/User');
const { postStorage, userStorage, populatePost } = require('../inMemoryStorage');

// Check if using MongoDB
const useMongoose = () => {
  return Post.db && Post.db.readyState === 1;
};

// Create a new post
exports.createPost = async (req, res) => {
  try {
    const { content, image } = req.body;
    const userId = req.userId; // From auth middleware

    if (useMongoose()) {
      // MongoDB version
      const post = new Post({
        userId,
        content,
        image: image || ''
      });
      await post.save();
      await post.populate('userId', 'name profilePic');

      res.status(201).json({
        message: 'Post created successfully',
        post
      });
    } else {
      // In-memory storage version
      const post = postStorage.create({
        userId,
        content,
        image: image || ''
      });
      const populatedPost = populatePost(post);

      res.status(201).json({
        message: 'Post created successfully',
        post: populatedPost
      });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get all posts (feed)
exports.getAllPosts = async (req, res) => {
  try {
    if (useMongoose()) {
      // MongoDB version
      const posts = await Post.find()
        .populate('userId', 'name profilePic')
        .populate('comments.userId', 'name profilePic')
        .sort({ createdAt: -1 });

      res.json(posts);
    } else {
      // In-memory storage version
      const posts = postStorage.getAll();
      const populatedPosts = posts.map(post => populatePost(post));

      res.json(populatedPosts);
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Like or unlike a post
exports.likePost = async (req, res) => {
  try {
    const postId = req.params.id;
    const userId = req.userId; // From auth middleware

    if (useMongoose()) {
      // MongoDB version
      const post = await Post.findById(postId);
      
      if (!post) {
        return res.status(404).json({ message: 'Post not found' });
      }

      const likeIndex = post.likes.indexOf(userId);

      if (likeIndex > -1) {
        post.likes.splice(likeIndex, 1);
      } else {
        post.likes.push(userId);
      }

      await post.save();

      res.json({
        message: likeIndex > -1 ? 'Post unliked' : 'Post liked',
        likes: post.likes.length
      });
    } else {
      // In-memory storage version
      const post = postStorage.findById(postId);
      
      if (!post) {
        return res.status(404).json({ message: 'Post not found' });
      }

      const likeIndex = post.likes.indexOf(userId);

      if (likeIndex > -1) {
        post.likes.splice(likeIndex, 1);
      } else {
        post.likes.push(userId);
      }

      postStorage.update(postId, { likes: post.likes });

      res.json({
        message: likeIndex > -1 ? 'Post unliked' : 'Post liked',
        likes: post.likes.length
      });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Add comment to a post
exports.addComment = async (req, res) => {
  try {
    const postId = req.params.id;
    const { text } = req.body;
    const userId = req.userId; // From auth middleware

    if (useMongoose()) {
      // MongoDB version
      const post = await Post.findById(postId);
      
      if (!post) {
        return res.status(404).json({ message: 'Post not found' });
      }

      post.comments.push({
        userId,
        text,
        createdAt: new Date()
      });

      await post.save();
      await post.populate('comments.userId', 'name profilePic');

      res.status(201).json({
        message: 'Comment added successfully',
        comment: post.comments[post.comments.length - 1]
      });
    } else {
      // In-memory storage version
      const post = postStorage.findById(postId);
      
      if (!post) {
        return res.status(404).json({ message: 'Post not found' });
      }

      const newComment = {
        userId,
        text,
        createdAt: new Date()
      };

      post.comments.push(newComment);
      postStorage.update(postId, { comments: post.comments });

      const user = userStorage.findById(userId);
      const populatedComment = {
        ...newComment,
        userId: {
          _id: user._id,
          name: user.name,
          profilePic: user.profilePic
        }
      };

      res.status(201).json({
        message: 'Comment added successfully',
        comment: populatedComment
      });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Delete a post
exports.deletePost = async (req, res) => {
  try {
    const postId = req.params.id;
    const userId = req.userId; // From auth middleware

    if (useMongoose()) {
      // MongoDB version
      const post = await Post.findById(postId);
      
      if (!post) {
        return res.status(404).json({ message: 'Post not found' });
      }

      // Check if user owns the post
      if (post.userId.toString() !== userId) {
        return res.status(403).json({ message: 'Not authorized to delete this post' });
      }

      await Post.findByIdAndDelete(postId);

      res.json({ message: 'Post deleted successfully' });
    } else {
      // In-memory storage version
      const post = postStorage.findById(postId);
      
      if (!post) {
        return res.status(404).json({ message: 'Post not found' });
      }

      // Check if user owns the post
      if (post.userId !== userId) {
        return res.status(403).json({ message: 'Not authorized to delete this post' });
      }

      postStorage.delete(postId);

      res.json({ message: 'Post deleted successfully' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Edit a post
exports.editPost = async (req, res) => {
  try {
    const postId = req.params.id;
    const { content, image } = req.body;
    const userId = req.userId; // From auth middleware

    if (useMongoose()) {
      // MongoDB version
      const post = await Post.findById(postId);
      
      if (!post) {
        return res.status(404).json({ message: 'Post not found' });
      }

      // Check if user owns the post
      if (post.userId.toString() !== userId) {
        return res.status(403).json({ message: 'Not authorized to edit this post' });
      }

      post.content = content;
      post.image = image || '';
      await post.save();
      await post.populate('userId', 'name profilePic');

      res.json({
        message: 'Post updated successfully',
        post
      });
    } else {
      // In-memory storage version
      const post = postStorage.findById(postId);
      
      if (!post) {
        return res.status(404).json({ message: 'Post not found' });
      }

      // Check if user owns the post
      if (post.userId !== userId) {
        return res.status(403).json({ message: 'Not authorized to edit this post' });
      }

      postStorage.update(postId, { content, image: image || '' });
      const updatedPost = postStorage.findById(postId);
      const populatedPost = populatePost(updatedPost);

      res.json({
        message: 'Post updated successfully',
        post: populatedPost
      });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
