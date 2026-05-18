// Import Express Router
const express = require('express');
const router = express.Router();

// Import post controller and auth middleware
const postController = require('../controllers/postController');
const auth = require('../middleware/auth');

// POST /api/posts - Create new post (protected)
router.post('/', auth, postController.createPost);

// GET /api/posts - Get all posts (protected)
router.get('/', auth, postController.getAllPosts);

// PUT /api/posts/:id/like - Like/unlike post (protected)
router.put('/:id/like', auth, postController.likePost);

// POST /api/posts/:id/comments - Add comment (protected)
router.post('/:id/comments', auth, postController.addComment);

// DELETE /api/posts/:id - Delete post (protected)
router.delete('/:id', auth, postController.deletePost);

// PUT /api/posts/:id - Edit post (protected)
router.put('/:id', auth, postController.editPost);

module.exports = router;
