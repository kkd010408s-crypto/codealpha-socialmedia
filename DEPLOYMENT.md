# Deployment Guide

This guide covers deploying your social media app to production.

## Option 1: Deploy Backend to Render (Free)

### Step 1: Prepare Backend for Deployment

1. Make sure your `backend/package.json` has a start script:
```json
"scripts": {
  "start": "node server.js"
}
```

2. Create a `.gitignore` file in backend (if not exists):
```
node_modules/
.env
```

### Step 2: Deploy to Render

1. Go to [Render.com](https://render.com) and sign up
2. Click "New +" → "Web Service"
3. Connect your GitHub repository
4. Configure:
   - **Name:** social-media-backend
   - **Environment:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Instance Type:** Free

5. Add Environment Variables:
   - Click "Advanced"
   - Add:
     - `MONGODB_URI` = your MongoDB connection string
     - `JWT_SECRET` = your secret key
     - `PORT` = 5000

6. Click "Create Web Service"
7. Wait for deployment (5-10 minutes)
8. Copy your backend URL (e.g., `https://social-media-backend.onrender.com`)

## Option 2: Deploy Frontend to Vercel (Free)

### Step 1: Update API URL

1. In `frontend/src/utils/api.js`, change:
```javascript
const API_URL = 'https://your-backend-url.onrender.com/api';
```

### Step 2: Deploy to Vercel

1. Go to [Vercel.com](https://vercel.com) and sign up
2. Click "Add New" → "Project"
3. Import your GitHub repository
4. Configure:
   - **Framework Preset:** Vite
   - **Root Directory:** frontend
   - **Build Command:** `npm run build`
   - **Output Directory:** dist

5. Click "Deploy"
6. Wait for deployment (2-3 minutes)
7. Your app is live!

## Option 3: Deploy Both to Railway (Free)

### Backend on Railway

1. Go to [Railway.app](https://railway.app)
2. Sign up with GitHub
3. Click "New Project" → "Deploy from GitHub repo"
4. Select your repository
5. Add environment variables:
   - `MONGODB_URI`
   - `JWT_SECRET`
   - `PORT`
6. Railway will auto-detect and deploy

### Frontend on Railway

1. Create another service in same project
2. Select your repository
3. Set root directory to `frontend`
4. Add build command: `npm run build`
5. Deploy

## Option 4: Deploy to Heroku (Paid)

### Backend

1. Install Heroku CLI
2. Login: `heroku login`
3. Create app: `heroku create social-media-backend`
4. Set environment variables:
```bash
heroku config:set MONGODB_URI=your_uri
heroku config:set JWT_SECRET=your_secret
```
5. Deploy:
```bash
git subtree push --prefix backend heroku main
```

### Frontend

1. Update API URL in `api.js`
2. Create new Heroku app for frontend
3. Add buildpack: `heroku buildpacks:set mars/create-react-app`
4. Deploy:
```bash
git subtree push --prefix frontend heroku main
```

## Environment Variables Summary

### Backend (.env)
```
MONGODB_URI=mongodb+srv://...
JWT_SECRET=your_secret_key
PORT=5000
```

### Frontend (update in code)
```javascript
// src/utils/api.js
const API_URL = 'https://your-backend-url.com/api';
```

## Post-Deployment Checklist

- [ ] Backend is accessible (test: `https://your-backend.com/`)
- [ ] MongoDB connection works
- [ ] Frontend can reach backend API
- [ ] CORS is properly configured
- [ ] Registration works
- [ ] Login works
- [ ] Posts can be created
- [ ] Likes work
- [ ] Comments work
- [ ] Profile page loads

## Common Deployment Issues

### Issue: CORS errors in production
**Solution:** Update backend `server.js`:
```javascript
app.use(cors({
  origin: 'https://your-frontend-url.com'
}));
```

### Issue: API calls fail
**Solution:** Check that API_URL in frontend matches backend URL

### Issue: MongoDB connection fails
**Solution:** 
- Whitelist all IPs (0.0.0.0/0) in MongoDB Atlas
- Check connection string is correct

### Issue: Environment variables not working
**Solution:** Make sure they're set in deployment platform, not just .env

## Free Tier Limitations

### Render
- Spins down after 15 minutes of inactivity
- First request after spin-down takes 30-60 seconds
- 750 hours/month free

### Vercel
- 100 GB bandwidth/month
- Unlimited deployments
- Serverless functions

### Railway
- $5 free credit/month
- Sleeps after inactivity

## Performance Tips

1. **Enable Compression:**
```javascript
const compression = require('compression');
app.use(compression());
```

2. **Add Caching Headers:**
```javascript
app.use(express.static('public', {
  maxAge: '1d'
}));
```

3. **Use Production Build:**
```bash
npm run build
```

## Monitoring

### Backend Health Check
Add to `server.js`:
```javascript
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date() });
});
```

### Frontend Error Tracking
Consider adding:
- Sentry for error tracking
- Google Analytics for usage
- LogRocket for session replay

## Custom Domain (Optional)

### Vercel
1. Go to Project Settings → Domains
2. Add your domain
3. Update DNS records as instructed

### Render
1. Go to Settings → Custom Domain
2. Add your domain
3. Update DNS records

## SSL/HTTPS

All mentioned platforms provide free SSL certificates automatically.

## Backup Strategy

1. **Database Backups:**
   - MongoDB Atlas has automatic backups
   - Export data regularly: `mongodump`

2. **Code Backups:**
   - Keep code in GitHub
   - Tag releases: `git tag v1.0.0`

## Scaling Considerations

When your app grows:
1. Upgrade to paid tiers
2. Add Redis for caching
3. Use CDN for images
4. Implement rate limiting
5. Add database indexing
6. Use load balancing

---

**Congratulations!** Your app is now live and accessible to anyone on the internet. Share the link in your resume and portfolio!
