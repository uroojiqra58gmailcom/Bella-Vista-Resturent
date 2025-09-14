# 🚀 Deployment Guide for Bella Vista Restaurant

This guide will help you deploy your MERN stack application to Render.

## 📋 Prerequisites

1. **GitHub Repository**: Your code should be pushed to GitHub
2. **Render Account**: Sign up at [render.com](https://render.com)
3. **MongoDB Atlas**: Set up a free MongoDB Atlas database

## 🗄️ Database Setup (MongoDB Atlas)

1. Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a free account and cluster
3. Create a database user
4. Get your connection string
5. Whitelist all IP addresses (0.0.0.0/0) for Render

## 🔧 Render Deployment Steps

### Step 1: Deploy Backend Service

1. **Login to Render Dashboard**
2. **Click "New +" → "Web Service"**
3. **Connect your GitHub repository**
4. **Configure Backend Service:**
   - **Name**: `bella-vista-backend`
   - **Environment**: `Node`
   - **Build Command**: `cd backend && npm install`
   - **Start Command**: `cd backend && npm start`
   - **Plan**: Free

5. **Environment Variables:**
   ```
   NODE_ENV=production
   PORT=10000
   MONGODB_URI=your-mongodb-atlas-connection-string
   JWT_SECRET=your-super-secret-jwt-key
   FRONTEND_URL=https://your-frontend-url.onrender.com
   ```

### Step 2: Deploy Frontend Service

1. **Click "New +" → "Static Site"**
2. **Connect your GitHub repository**
3. **Configure Frontend Service:**
   - **Name**: `bella-vista-frontend`
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `build`
   - **Plan**: Free

4. **Environment Variables:**
   ```
   REACT_APP_API_URL=https://your-backend-url.onrender.com/api
   ```

### Step 3: Update Backend CORS

After deploying the frontend, update the backend's `FRONTEND_URL` environment variable with your actual frontend URL.

## 🔗 Service URLs

After deployment, you'll get URLs like:
- **Backend**: `https://bella-vista-backend.onrender.com`
- **Frontend**: `https://bella-vista-frontend.onrender.com`

## 🧪 Testing Deployment

1. **Backend Health Check**: Visit `https://your-backend-url.onrender.com/api/health`
2. **Frontend**: Visit your frontend URL
3. **Test API Connection**: Check if frontend can communicate with backend

## 🚨 Common Issues & Solutions

### Issue: Backend not starting
- **Solution**: Check build and start commands
- **Solution**: Verify environment variables

### Issue: CORS errors
- **Solution**: Update `FRONTEND_URL` in backend environment variables

### Issue: Database connection failed
- **Solution**: Check MongoDB Atlas connection string
- **Solution**: Verify IP whitelist includes Render IPs

### Issue: Frontend build failed
- **Solution**: Check Node.js version compatibility
- **Solution**: Verify all dependencies are in package.json

## 📊 Monitoring

- Use Render's built-in monitoring dashboard
- Check logs for any errors
- Monitor database connections

## 🔄 Auto-Deploy

Render automatically deploys when you push to your main branch. Make sure to:
1. Test locally before pushing
2. Update environment variables if needed
3. Monitor deployment logs

## 🆘 Support

If you encounter issues:
1. Check Render deployment logs
2. Verify environment variables
3. Test API endpoints individually
4. Check MongoDB Atlas connection

---

**Happy Deploying! 🎉**
