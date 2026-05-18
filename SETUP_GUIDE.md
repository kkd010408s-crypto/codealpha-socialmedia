# Complete Setup Guide - Social Media MERN App

This guide will walk you through setting up the complete project from scratch.

## Prerequisites

Before starting, make sure you have:
- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **MongoDB Atlas Account** (free) - [Sign up here](https://www.mongodb.com/cloud/atlas)
- **Code Editor** (VS Code recommended) - [Download here](https://code.visualstudio.com/)

## Step 1: MongoDB Atlas Setup

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) and create a free account
2. Click "Build a Database" and select the **FREE** tier
3. Choose a cloud provider and region (any will work)
4. Click "Create Cluster" (takes 3-5 minutes)
5. Create a database user:
   - Click "Database Access" in left sidebar
   - Click "Add New Database User"
   - Choose "Password" authentication
   - Enter username and password (save these!)
   - Set privileges to "Read and write to any database"
   - Click "Add User"
6. Whitelist your IP:
   - Click "Network Access" in left sidebar
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere" (for development)
   - Click "Confirm"
7. Get connection string:
   - Click "Database" in left sidebar
   - Click "Connect" on your cluster
   - Click "Connect your application"
   - Copy the connection string (looks like: `mongodb+srv://username:<password>@cluster...`)
   - Replace `<password>` with your actual password

## Step 2: Backend Setup

### 2.1 Install Backend Dependencies

Open terminal in the project root folder and run:

```bash
cd backend
npm install
```

This will install:
- express (web framework)
- mongoose (MongoDB connection)
- bcryptjs (password hashing)
- jsonwebtoken (authentication)
- dotenv (environment variables)
- cors (cross-origin requests)

### 2.2 Create Environment File

Create a file named `.env` in the `backend` folder with:

```
MONGODB_URI=your_mongodb_connection_string_here
JWT_SECRET=my_super_secret_jwt_key_12345
PORT=5000
```

**Important:** Replace `your_mongodb_connection_string_here` with your actual MongoDB connection string from Step 1.

Example:
```
MONGODB_URI=mongodb+srv://john:mypassword123@cluster0.abc123.mongodb.net/socialmedia?retryWrites=true&w=majority
JWT_SECRET=my_super_secret_jwt_key_12345
PORT=5000
```

### 2.3 Start Backend Server

```bash
npm start
```

You should see:
```
✅ Connected to MongoDB
🚀 Server is running on port 5000
```

**Keep this terminal running!**

## Step 3: Frontend Setup

### 3.1 Install Frontend Dependencies

Open a **NEW terminal** (keep backend running) and run:

```bash
cd frontend
npm install
```

This will install:
- react & react-dom (UI library)
- react-router-dom (navigation)
- axios (API calls)
- tailwindcss (styling)
- vite (build tool)

### 3.2 Start Frontend Server

```bash
npm run dev
```

You should see:
```
  VITE v4.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
```

## Step 4: Test the Application

1. Open your browser and go to: `http://localhost:5173`
2. You should see the Login page
3. Click "Register here" to create a new account
4. Fill in the registration form:
   - Name: John Doe
   - Email: john@example.com
   - Password: password123
   - Confirm Password: password123
5. Click "Register"
6. You should be redirected to the Home page

## Step 5: Using the Application

### Create Your First Post
1. Click "Create Post" in the navbar
2. Write something like: "Hello! This is my first post 🎉"
3. (Optional) Add an image URL like: `https://picsum.photos/600/400`
4. Click "Post"
5. You'll be redirected to Home feed with your post

### Interact with Posts
- Click the heart icon to like/unlike posts
- Click "Comments" to view/add comments
- Type a comment and click "Post"

### View Profile
- Click "Profile" in navbar
- See your profile info and all your posts

### Create More Users (Testing)
1. Click "Logout"
2. Register another user (use different email)
3. Create posts from this user
4. Now you'll see posts from multiple users in the feed!

## Common Issues & Solutions

### Issue: Backend won't start
**Error:** `MongooseServerSelectionError`
- **Solution:** Check your MongoDB connection string in `.env`
- Make sure you replaced `<password>` with actual password
- Ensure IP is whitelisted in MongoDB Atlas

### Issue: Frontend can't connect to backend
**Error:** `Network Error` or `ERR_CONNECTION_REFUSED`
- **Solution:** Make sure backend is running on port 5000
- Check if `http://localhost:5000/api` is accessible

### Issue: CORS errors in browser console
- **Solution:** Backend already has CORS enabled, but make sure backend is running

### Issue: "User already exists" error
- **Solution:** Use a different email address or login with existing credentials

### Issue: Port 5000 already in use
- **Solution:** Change PORT in backend `.env` to 5001
- Also update frontend `src/utils/api.js` line 5 to: `const API_URL = 'http://localhost:5001/api';`

## Project Structure Overview

```
social-media-app/
├── backend/
│   ├── controllers/        # Business logic
│   │   ├── authController.js
│   │   ├── postController.js
│   │   └── userController.js
│   ├── middleware/         # Auth middleware
│   │   └── auth.js
│   ├── models/            # Database schemas
│   │   ├── User.js
│   │   └── Post.js
│   ├── routes/            # API routes
│   │   ├── authRoutes.js
│   │   ├── postRoutes.js
│   │   └── userRoutes.js
│   ├── .env               # Environment variables
│   ├── server.js          # Main server file
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/    # Reusable components
    │   │   ├── Navbar.jsx
    │   │   └── PostCard.jsx
    │   ├── pages/         # Page components
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   ├── Home.jsx
    │   │   ├── Profile.jsx
    │   │   └── CreatePost.jsx
    │   ├── utils/         # Helper functions
    │   │   ├── api.js
    │   │   └── auth.js
    │   ├── App.jsx        # Main app component
    │   ├── main.jsx       # Entry point
    │   └── index.css      # Global styles
    ├── index.html
    └── package.json
```

## API Endpoints Reference

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Posts
- `GET /api/posts` - Get all posts
- `POST /api/posts` - Create new post
- `PUT /api/posts/:id/like` - Like/unlike post
- `POST /api/posts/:id/comments` - Add comment

### Users
- `GET /api/users/:id` - Get user profile

## Testing with Sample Data

You can test with these sample image URLs:
- `https://picsum.photos/600/400`
- `https://picsum.photos/800/600`
- `https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0`

## Next Steps (Optional Enhancements)

Once you're comfortable with the basic app, you can add:
1. Edit/Delete posts
2. Follow/Unfollow users
3. User profile editing
4. Image upload (using Cloudinary)
5. Real-time notifications
6. Search functionality
7. Dark mode

## Tips for Internship Presentation

1. **Demo Flow:**
   - Show registration/login
   - Create a post with image
   - Like and comment on posts
   - View profile page
   - Explain the tech stack

2. **Talking Points:**
   - "Built with MERN stack (MongoDB, Express, React, Node.js)"
   - "Implemented JWT authentication for security"
   - "Used Tailwind CSS for responsive design"
   - "RESTful API architecture"
   - "Password hashing with bcrypt"

3. **Code Highlights:**
   - Show the clean folder structure
   - Explain middleware for protected routes
   - Demonstrate API calls with Axios
   - Show responsive design on mobile

## Need Help?

If you encounter any issues:
1. Check the console for error messages
2. Verify all dependencies are installed
3. Ensure MongoDB connection is working
4. Make sure both servers are running
5. Check that ports 5000 and 5173 are not in use

---

**Congratulations!** You now have a fully functional social media application built with the MERN stack. This project demonstrates your understanding of full-stack development and is perfect for an internship portfolio.

Good luck with your internship! 🚀
