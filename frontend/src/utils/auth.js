// Helper functions for authentication

// Save user data and token to localStorage
export const saveUserData = (token, user) => {
  localStorage.setItem('token', token);
  localStorage.setItem('user', JSON.stringify(user));
};

// Get user data from localStorage
export const getUserData = () => {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
};

// Get token from localStorage
export const getToken = () => {
  return localStorage.getItem('token');
};

// Check if user is logged in
export const isAuthenticated = () => {
  return !!getToken();
};

// Logout user (clear localStorage)
export const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
};
