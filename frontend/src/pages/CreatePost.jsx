// Import React hooks and utilities
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createPost } from '../utils/api';

function CreatePost() {
  const navigate = useNavigate();
  
  // State for form inputs
  const [formData, setFormData] = useState({
    content: '',
    image: ''
  });
  
  // State for error and loading
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Validate content
    if (!formData.content.trim()) {
      setError('Post content cannot be empty');
      return;
    }

    setLoading(true);

    try {
      // Call create post API
      await createPost(formData);
      
      // Redirect to home page
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create post. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      {/* Page Header */}
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Create New Post</h1>

      <div className="bg-white rounded-lg shadow-md p-6">
        {/* Error Message */}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {/* Create Post Form */}
        <form onSubmit={handleSubmit}>
          {/* Content Textarea */}
          <div className="mb-4">
            <label className="block text-gray-700 font-semibold mb-2">
              What's on your mind?
            </label>
            <textarea
              name="content"
              value={formData.content}
              onChange={handleChange}
              required
              rows="6"
              className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              placeholder="Share your thoughts..."
            />
          </div>

          {/* Image URL Input (Optional) */}
          <div className="mb-6">
            <label className="block text-gray-700 font-semibold mb-2">
              Image URL (Optional)
            </label>
            <input
              type="url"
              name="image"
              value={formData.image}
              onChange={handleChange}
              className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="https://example.com/image.jpg"
            />
            <p className="text-sm text-gray-500 mt-1">
              Add an image URL to include a photo in your post
            </p>
          </div>

          {/* Image Preview */}
          {formData.image && (
            <div className="mb-6">
              <p className="text-gray-700 font-semibold mb-2">Image Preview:</p>
              <img
                src={formData.image}
                alt="Preview"
                className="w-full rounded-lg max-h-96 object-cover"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
            </div>
          )}

          {/* Buttons */}
          <div className="flex space-x-4">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-blue-500 text-white py-3 rounded-lg font-semibold hover:bg-blue-600 transition disabled:bg-gray-400"
            >
              {loading ? 'Posting...' : 'Post'}
            </button>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="flex-1 bg-gray-300 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-400 transition"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreatePost;
