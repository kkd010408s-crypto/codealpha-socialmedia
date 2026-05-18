# 🚀 Social Media Web App - MERN Stack

> A complete, beginner-friendly full-stack social media application built with MERN stack - Perfect for internship projects!

[![Made with React](https://img.shields.io/badge/React-18.2-blue.svg)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-Express-green.svg)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-brightgreen.svg)](https://www.mongodb.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC.svg)](https://tailwindcss.com/)

---

## 📖 Quick Navigation

**🎯 First Time Here?** → Start with [START_HERE.md](START_HERE.md)

**⚡ Quick Setup?** → Follow [QUICK_START.md](QUICK_START.md)

**📚 Detailed Guide?** → Read [SETUP_GUIDE.md](SETUP_GUIDE.md)

**🚀 Ready to Deploy?** → Check [DEPLOYMENT.md](DEPLOYMENT.md)

---

## ✨ What You Get

A complete, beginner-friendly full-stack social media application built with MERN stack for internship project.

## Features

- User Registration & Login with JWT Authentication
- Create, View, Like Posts
- Comment on Posts
- User Profile Page
- Responsive Design with Tailwind CSS

## Tech Stack

**Frontend:**
- React + Vite
- Tailwind CSS
- Axios

**Backend:**
- Node.js
- Express.js
- MongoDB Atlas
- JWT Authentication
- bcryptjs

## Project Structure

```
social-media-app/
├── backend/
│   ├── models/
│   ├── routes/
│   ├── controllers/
│   ├── middleware/
│   ├── .env
│   └── server.js
└── frontend/
    ├── src/
    │   ├── components/
    │   ├── pages/
    │   ├── utils/
    │   └── App.jsx
    └── package.json
```

## Setup Instructions

### Prerequisites
- Node.js installed (v14 or higher)
- MongoDB Atlas account (free tier)

### Backend Setup

1. Navigate to backend folder:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file in backend folder with:
```
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key_here
PORT=5000
```

4. Start backend server:
```bash
npm start
```

Backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend folder:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

Frontend will run on `http://localhost:5173`

## MongoDB Atlas Setup

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a new cluster
4. Click "Connect" → "Connect your application"
5. Copy the connection string
6. Replace `<password>` with your database user password
7. Paste in `.env` file as `MONGODB_URI`

## API Endpoints

### Auth Routes
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### User Routes
- `GET /api/users/:id` - Get user profile

### Post Routes
- `POST /api/posts` - Create new post
- `GET /api/posts` - Get all posts
- `PUT /api/posts/:id/like` - Like/unlike post

### Comment Routes
- `POST /api/posts/:id/comments` - Add comment to post

## Default Test User

After running the app, you can register a new user or use test credentials if you seed the database.

## Features Walkthrough

1. **Register/Login**: Create account or login with existing credentials
2. **Home Feed**: View all posts from users
3. **Create Post**: Share your thoughts with text and optional image URL
4. **Like Posts**: Click heart icon to like/unlike posts
5. **Comment**: Add comments to any post
6. **Profile**: View user profile with their posts

## Notes for Beginners

- Code is well-commented for learning
- Simple architecture without complex patterns
- No TypeScript or Redux to keep it beginner-friendly
- Uses localStorage for JWT token storage
- Responsive design works on mobile and desktop

## Troubleshooting

**Backend won't start:**
- Check if MongoDB URI is correct in `.env`
- Ensure port 5000 is not in use

**Frontend won't connect:**
- Verify backend is running on port 5000
- Check browser console for errors

**CORS errors:**
- Backend has CORS enabled for `http://localhost:5173`

## Future Enhancements (Optional)

- Follow/Unfollow users
- Edit/Delete posts
- Image upload to cloud storage
- Real-time notifications
- Search functionality

## License

This is a learning project for internship purposes.

---

Built with ❤️ for learning MERN stack development
