// Import React hooks and components
import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getUserProfile } from '../utils/api';
import PostCard from '../components/PostCard';

function Profile() {
  const { userId } = useParams();
  
  // State for user and posts
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch user profile when component mounts
  useEffect(() => {
    fetchUserProfile();
  }, [userId]);

  // Function to fetch user profile
  const fetchUserProfile = async () => {
    try {
      setLoading(true);
      const response = await getUserProfile(userId);
      setUser(response.data.user);
      setPosts(response.data.posts);
    } catch (err) {
      setError('Failed to load profile. Please try again.');
      console.error('Error fetching profile:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Loading State */}
      {loading && (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
          <p className="text-gray-600 mt-4">Loading profile...</p>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      {/* Profile Content */}
      {!loading && !error && user && (
        <>
          {/* Profile Header */}
          <div className="bg-white rounded-lg shadow-md p-8 mb-8">
            <div className="flex items-center space-x-6">
              {/* Profile Picture */}
              <img
                src={user.profilePic}
                alt={user.name}
                className="w-32 h-32 rounded-full object-cover border-4 border-blue-500"
              />
              
              {/* User Info */}
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-gray-800 mb-2">
                  {user.name}
                </h1>
                <p className="text-gray-600 mb-4">{user.email}</p>
                <p className="text-gray-700">{user.bio}</p>
                
                {/* Stats */}
                <div className="flex space-x-6 mt-4">
                  <div>
                    <span className="font-bold text-xl text-blue-600">
                      {posts.length}
                    </span>
                    <span className="text-gray-600 ml-2">Posts</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* User Posts */}
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Posts</h2>
            
            {posts.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-lg shadow-md">
                <p className="text-gray-600 text-lg">No posts yet.</p>
              </div>
            ) : (
              <div>
                {posts.map((post) => (
                  <PostCard 
                    key={post._id} 
                    post={post} 
                    onUpdate={fetchUserProfile}
                  />
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default Profile;
