// Import React hooks and utilities
import { Link, useNavigate } from 'react-router-dom';
import { logout, getUserData } from '../utils/auth';

function Navbar() {
  const navigate = useNavigate();
  const user = getUserData();

  // Handle logout
  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo/Brand */}
          <Link to="/" className="text-2xl font-bold text-blue-600">
            SocialApp
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center space-x-6">
            <Link 
              to="/" 
              className="text-gray-700 hover:text-blue-600 transition"
            >
              Home
            </Link>
            <Link 
              to="/create-post" 
              className="text-gray-700 hover:text-blue-600 transition"
            >
              Create Post
            </Link>
            <Link 
              to={`/profile/${user?.id}`} 
              className="text-gray-700 hover:text-blue-600 transition"
            >
              Profile
            </Link>
            <button
              onClick={handleLogout}
              className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
