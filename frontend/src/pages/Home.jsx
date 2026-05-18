// Import React hooks and components
import { useState, useEffect } from 'react';
import { getAllPosts } from '../utils/api';
import PostCard from '../components/PostCard';

function Home() {
  // State for posts and loading
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch all posts when component mounts
  useEffect(() => {
    fetchPosts();
  }, []);

  // Function to fetch posts
  const fetchPosts = async () => {
    try {
      setLoading(true);
      const response = await getAllPosts();
      setPosts(response.data);
    } catch (err) {
      setError('Failed to load posts. Please try again.');
      console.error('Error fetching posts:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      {/* Page Header */}
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Home Feed</h1>

      {/* Loading State */}
      {loading && (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
          <p className="text-gray-600 mt-4">Loading posts...</p>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      {/* Posts List */}
      {!loading && !error && (
        <>
          {posts.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-lg shadow-md">
              <p className="text-gray-600 text-lg">No posts yet.</p>
              <p className="text-gray-500 mt-2">Be the first to create a post!</p>
            </div>
          ) : (
            <div>
              {posts.map((post) => (
                <PostCard 
                  key={post._id} 
                  post={post} 
                  onUpdate={fetchPosts}
                />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default Home;
