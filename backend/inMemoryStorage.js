// In-memory storage for development without MongoDB
// Data will be lost when server restarts

// Storage objects
const storage = {
  users: [],
  posts: [],
  nextUserId: 1,
  nextPostId: 1
};

// Helper function to generate ID
const generateId = () => {
  return Date.now().toString() + Math.random().toString(36).substr(2, 9);
};

// User operations
const userStorage = {
  create: (userData) => {
    const user = {
      _id: generateId(),
      ...userData,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    storage.users.push(user);
    return user;
  },

  findByEmail: (email) => {
    return storage.users.find(u => u.email === email);
  },

  findById: (id) => {
    return storage.users.find(u => u._id === id);
  },

  getAll: () => {
    return storage.users;
  }
};

// Post operations
const postStorage = {
  create: (postData) => {
    const post = {
      _id: generateId(),
      ...postData,
      likes: postData.likes || [],
      comments: postData.comments || [],
      createdAt: new Date(),
      updatedAt: new Date()
    };
    storage.posts.push(post);
    return post;
  },

  findById: (id) => {
    return storage.posts.find(p => p._id === id);
  },

  getAll: () => {
    return storage.posts.sort((a, b) => b.createdAt - a.createdAt);
  },

  findByUserId: (userId) => {
    return storage.posts
      .filter(p => p.userId === userId)
      .sort((a, b) => b.createdAt - a.createdAt);
  },

  update: (id, updates) => {
    const index = storage.posts.findIndex(p => p._id === id);
    if (index !== -1) {
      storage.posts[index] = {
        ...storage.posts[index],
        ...updates,
        updatedAt: new Date()
      };
      return storage.posts[index];
    }
    return null;
  },

  delete: (id) => {
    const index = storage.posts.findIndex(p => p._id === id);
    if (index !== -1) {
      storage.posts.splice(index, 1);
      return true;
    }
    return false;
  }
};

// Populate user details in posts
const populatePost = (post) => {
  if (!post) return null;
  
  const user = userStorage.findById(post.userId);
  const populatedPost = {
    ...post,
    userId: user ? {
      _id: user._id,
      name: user.name,
      profilePic: user.profilePic
    } : null
  };

  // Populate comment users
  if (populatedPost.comments && populatedPost.comments.length > 0) {
    populatedPost.comments = populatedPost.comments.map(comment => {
      const commentUser = userStorage.findById(comment.userId);
      return {
        ...comment,
        userId: commentUser ? {
          _id: commentUser._id,
          name: commentUser.name,
          profilePic: commentUser.profilePic
        } : null
      };
    });
  }

  return populatedPost;
};

module.exports = {
  userStorage,
  postStorage,
  populatePost,
  storage
};
