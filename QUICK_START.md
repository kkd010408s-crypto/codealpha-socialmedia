# Quick Start Guide

Get your social media app running in 5 minutes!

## Prerequisites Check

Before starting, verify you have:

```bash
# Check Node.js version (should be v14+)
node --version

# Check npm version
npm --version
```

If not installed, download from: https://nodejs.org/

## Quick Setup (5 Steps)

### Step 1: Install Backend Dependencies (2 min)

```bash
cd backend
npm install
```

### Step 2: Setup MongoDB & Environment (2 min)

1. Get MongoDB connection string from [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create `backend/.env` file:

```env
MONGODB_URI=your_mongodb_connection_string_here
JWT_SECRET=my_secret_key_12345
PORT=5000
```

### Step 3: Start Backend (30 sec)

```bash
# In backend folder
npm start
```

Keep this terminal running! ✅

### Step 4: Install Frontend Dependencies (2 min)

Open a NEW terminal:

```bash
cd frontend
npm install
```

### Step 5: Start Frontend (30 sec)

```bash
# In frontend folder
npm run dev
```

## Access Your App

Open browser: **http://localhost:5173**

## First Time Usage

1. Click "Register here"
2. Create account:
   - Name: Your Name
   - Email: your@email.com
   - Password: password123
3. Create your first post!

## Useful Commands

### Backend Commands

```bash
# Start server
npm start

# Start with auto-reload (if nodemon installed)
npm run dev

# Install new package
npm install package-name
```

### Frontend Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Common Terminal Commands

```bash
# Navigate to folder
cd folder-name

# Go back one folder
cd ..

# List files
dir          # Windows
ls           # Mac/Linux

# Clear terminal
cls          # Windows
clear        # Mac/Linux

# Stop server
Ctrl + C
```

## Project Structure (Simplified)

```
social-media-app/
│
├── backend/                 # Server-side code
│   ├── models/             # Database schemas
│   ├── routes/             # API endpoints
│   ├── controllers/        # Business logic
│   ├── middleware/         # Auth protection
│   ├── server.js           # Main server file
│   └── .env                # Secret keys (create this!)
│
└── frontend/               # Client-side code
    ├── src/
    │   ├── pages/         # Login, Home, Profile, etc.
    │   ├── components/    # Navbar, PostCard
    │   ├── utils/         # API calls, auth helpers
    │   └── App.jsx        # Main app component
    └── package.json
```

## Testing Checklist

After setup, test these features:

- [ ] Register new user
- [ ] Login with credentials
- [ ] Create a post
- [ ] Like a post
- [ ] Add a comment
- [ ] View profile
- [ ] Logout

## Sample Data for Testing

### Test Users
Create multiple users to test the social features:

**User 1:**
- Name: John Doe
- Email: john@test.com
- Password: password123

**User 2:**
- Name: Jane Smith
- Email: jane@test.com
- Password: password123

### Sample Post Content
```
"Hello everyone! This is my first post 🎉"
"Just learned React and loving it! 💻"
"Beautiful day today ☀️"
```

### Sample Image URLs
```
https://picsum.photos/600/400
https://picsum.photos/800/600
https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0
```

## Troubleshooting Quick Fixes

### Backend won't start?
```bash
# Check if .env file exists
# Check MongoDB connection string
# Try: npm install
```

### Frontend won't start?
```bash
# Try: npm install
# Check if port 5173 is free
# Clear cache: npm cache clean --force
```

### Can't login/register?
```bash
# Check backend is running (port 5000)
# Check browser console for errors (F12)
# Verify MongoDB connection
```

### CORS errors?
```bash
# Make sure backend is running
# Check backend/server.js has cors() enabled
```

## Development Tips

### 1. Keep Both Servers Running
- Backend: Terminal 1 (port 5000)
- Frontend: Terminal 2 (port 5173)

### 2. Check Console for Errors
- Browser Console: F12 → Console tab
- Backend Console: Check terminal running backend

### 3. Test API Endpoints
Use browser or Postman:
```
http://localhost:5000/
http://localhost:5000/api/posts
```

### 4. MongoDB Data Viewer
- Use MongoDB Compass (free GUI)
- Or MongoDB Atlas web interface

## Code Editing Tips

### VS Code Extensions (Recommended)
- ES7+ React/Redux/React-Native snippets
- Tailwind CSS IntelliSense
- ESLint
- Prettier

### Useful VS Code Shortcuts
- `Ctrl + P` - Quick file open
- `Ctrl + /` - Comment/uncomment
- `Alt + Up/Down` - Move line up/down
- `Ctrl + D` - Select next occurrence

## Git Commands (Optional)

```bash
# Initialize git
git init

# Add all files
git add .

# Commit changes
git commit -m "Initial commit"

# Create GitHub repo and push
git remote add origin your-repo-url
git push -u origin main
```

## Environment Variables Explained

### Backend .env
```env
# MongoDB connection string from Atlas
MONGODB_URI=mongodb+srv://...

# Secret key for JWT (any random string)
JWT_SECRET=any_random_string_here

# Port for backend server
PORT=5000
```

### Frontend API URL
Located in: `frontend/src/utils/api.js`
```javascript
const API_URL = 'http://localhost:5000/api';
```

## Port Numbers

- **5000** - Backend API server
- **5173** - Frontend development server
- **27017** - MongoDB (if running locally)

## File Extensions

- `.js` - JavaScript file
- `.jsx` - React component file
- `.json` - Configuration file
- `.env` - Environment variables
- `.md` - Markdown documentation

## Next Steps

1. ✅ Get the app running
2. ✅ Test all features
3. ✅ Understand the code structure
4. 📚 Read FEATURES.md for detailed features
5. 🚀 Read DEPLOYMENT.md to deploy online
6. 💡 Add your own features!

## Learning Resources

### React
- [React Official Docs](https://react.dev)
- [React Router](https://reactrouter.com)

### Node.js & Express
- [Express.js Guide](https://expressjs.com)
- [Node.js Docs](https://nodejs.org/docs)

### MongoDB
- [MongoDB University](https://university.mongodb.com) - Free courses
- [Mongoose Docs](https://mongoosejs.com)

### Tailwind CSS
- [Tailwind Docs](https://tailwindcss.com/docs)
- [Tailwind Components](https://tailwindui.com)

## Getting Help

If stuck:
1. Check error messages in console
2. Read error carefully
3. Google the error message
4. Check Stack Overflow
5. Review the code comments

## Success Indicators

You'll know it's working when:
- ✅ No errors in terminals
- ✅ Can register and login
- ✅ Can create and view posts
- ✅ Can like and comment
- ✅ Profile page loads

## Time Estimates

- **Setup:** 10-15 minutes
- **Understanding code:** 1-2 hours
- **Customization:** 2-4 hours
- **Deployment:** 30-60 minutes

---

## Ready to Start?

```bash
# Terminal 1
cd backend
npm install
# Create .env file
npm start

# Terminal 2
cd frontend
npm install
npm run dev

# Browser
# Open: http://localhost:5173
```

**Happy Coding! 🚀**
