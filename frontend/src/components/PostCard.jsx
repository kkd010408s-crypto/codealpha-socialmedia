// Import React hooks
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { likePost, addComment, deletePost, editPost } from '../utils/api';
import { getUserData } from '../utils/auth';

function PostCard({ post, onUpdate }) {
  const currentUser = getUserData();
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [isLiked, setIsLiked] = useState(post.likes.includes(currentUser?.id));
  const [likesCount, setLikesCount] = useState(post.likes.length);
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState(post.content);
  const [editImage, setEditImage] = useState(post.image || '');

  // Check if current user owns the post
  const isOwner = currentUser?.id === post.userId?._id;

  // Handle like/unlike
  const handleLike = async () => {
    try {
      await likePost(post._id);
      setIsLiked(!isLiked);
      setLikesCount(isLiked ? likesCount - 1 : likesCount + 1);
    } catch (error) {
      console.error('Error liking post:', error);
    }
  };

  // Handle add comment
  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    try {
      await addComment(post._id, { text: commentText });
      setCommentText('');
      // Refresh posts to show new comment
      if (onUpdate) onUpdate();
    } catch (error) {
      console.error('Error adding comment:', error);
    }
  };

  // Handle delete post
  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      try {
        await deletePost(post._id);
        if (onUpdate) onUpdate();
      } catch (error) {
        console.error('Error deleting post:', error);
        alert('Failed to delete post');
      }
    }
  };

  // Handle edit post
  const handleEdit = async () => {
    if (!editContent.trim()) {
      alert('Post content cannot be empty');
      return;
    }

    try {
      await editPost(post._id, { content: editContent, image: editImage });
      setIsEditing(false);
      if (onUpdate) onUpdate();
    } catch (error) {
      console.error('Error editing post:', error);
      alert('Failed to edit post');
    }
  };

  // Cancel edit
  const cancelEdit = () => {
    setIsEditing(false);
    setEditContent(post.content);
    setEditImage(post.image || '');
  };

  // Format date
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-4">
      {/* Post Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center">
          <img
            src={post.userId?.profilePic}
            alt={post.userId?.name}
            className="w-12 h-12 rounded-full object-cover"
          />
          <div className="ml-3">
            <Link 
              to={`/profile/${post.userId?._id}`}
              className="font-semibold text-gray-800 hover:text-blue-600"
            >
              {post.userId?.name}
            </Link>
            <p className="text-sm text-gray-500">{formatDate(post.createdAt)}</p>
          </div>
        </div>

        {/* Edit/Delete buttons for post owner */}
        {isOwner && !isEditing && (
          <div className="flex space-x-2">
            <button
              onClick={() => setIsEditing(true)}
              className="text-blue-500 hover:text-blue-700 text-sm font-semibold"
            >
              ✏️ Edit
            </button>
            <button
              onClick={handleDelete}
              className="text-red-500 hover:text-red-700 text-sm font-semibold"
            >
              🗑️ Delete
            </button>
          </div>
        )}
      </div>

      {/* Edit Mode */}
      {isEditing ? (
        <div className="mb-4">
          <textarea
            value={editContent}
            onChange={(e) => setEditContent(e.target.value)}
            className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none mb-2"
            rows="4"
          />
          <input
            type="url"
            value={editImage}
            onChange={(e) => setEditImage(e.target.value)}
            placeholder="Image URL (optional)"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mb-2"
          />
          <div className="flex space-x-2">
            <button
              onClick={handleEdit}
              className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
            >
              Save
            </button>
            <button
              onClick={cancelEdit}
              className="bg-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-400"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <>
          {/* Post Content */}
          <p className="text-gray-800 mb-4">{post.content}</p>

          {/* Post Image (if exists) */}
          {post.image && (
            <img
              src={post.image}
              alt="Post"
              className="w-full rounded-lg mb-4 max-h-96 object-cover"
            />
          )}
        </>
      )}

      {/* Like and Comment Buttons */}
      <div className="flex items-center space-x-6 mb-4 pt-4 border-t">
        <button
          onClick={handleLike}
          className={`flex items-center space-x-2 ${
            isLiked ? 'text-red-500' : 'text-gray-600'
          } hover:text-red-500 transition`}
        >
          <span className="text-xl">{isLiked ? '❤️' : '🤍'}</span>
          <span>{likesCount} Likes</span>
        </button>
        <button
          onClick={() => setShowComments(!showComments)}
          className="flex items-center space-x-2 text-gray-600 hover:text-blue-500 transition"
        >
          <span className="text-xl">💬</span>
          <span>{post.comments.length} Comments</span>
        </button>
      </div>

      {/* Comments Section */}
      {showComments && (
        <div className="border-t pt-4">
          {/* Add Comment Form */}
          <form onSubmit={handleAddComment} className="mb-4">
            <div className="flex space-x-2">
              <input
                type="text"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Write a comment..."
                className="flex-1 border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="submit"
                className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition"
              >
                Post
              </button>
            </div>
          </form>

          {/* Display Comments */}
          <div className="space-y-3">
            {post.comments.map((comment, index) => (
              <div key={index} className="flex space-x-3">
                <img
                  src={comment.userId?.profilePic}
                  alt={comment.userId?.name}
                  className="w-8 h-8 rounded-full object-cover"
                />
                <div className="flex-1 bg-gray-100 rounded-lg px-4 py-2">
                  <Link 
                    to={`/profile/${comment.userId?._id}`}
                    className="font-semibold text-sm text-gray-800 hover:text-blue-600"
                  >
                    {comment.userId?.name}
                  </Link>
                  <p className="text-gray-700 text-sm">{comment.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default PostCard;
