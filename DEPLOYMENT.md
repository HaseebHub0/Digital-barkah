# Deployment Guide

This guide will help you deploy Digital Barkah to production:
- **Backend**: Render (Node.js/Express)
- **Frontend**: Vercel (React)

## Prerequisites

1. GitHub account
2. Render account (https://render.com)
3. Vercel account (https://vercel.com)
4. MongoDB Atlas account (https://www.mongodb.com/cloud/atlas)
5. Cloudinary account (https://cloudinary.com)

---

## Step 1: Prepare Your Repository

1. Push your code to GitHub:
```bash
git add .
git commit -m "Prepare for deployment"
git push origin main
```

---

## Step 2: Deploy Backend on Render

### 2.1 Create a New Web Service

1. Go to [Render Dashboard](https://dashboard.render.com)
2. Click **"New +"** → **"Web Service"**
3. Connect your GitHub repository
4. Select your repository

### 2.2 Configure the Service

**Basic Settings:**
- **Name**: `digital-barkah-backend` (or your preferred name)
- **Environment**: `Node`
- **Region**: Choose closest to your users
- **Branch**: `main` (or your main branch)
- **Root Directory**: `server`
- **Build Command**: `npm install`
- **Start Command**: `npm start`

**Environment Variables:**
Add these in the Render dashboard:

```
PORT=5000
NODE_ENV=production
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_super_secret_jwt_key_minimum_32_characters
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
CLIENT_URL=https://your-vercel-app.vercel.app
```

**Important Notes:**
- Replace `your_mongodb_atlas_connection_string` with your actual MongoDB Atlas connection string
- Generate a strong JWT_SECRET (minimum 32 characters)
- Get Cloudinary credentials from your Cloudinary dashboard
- Update CLIENT_URL after deploying frontend

### 2.3 Deploy

1. Click **"Create Web Service"**
2. Wait for deployment to complete
3. Copy your backend URL (e.g., `https://digital-barkah-backend.onrender.com`)

### 2.4 Update Environment Variables

After getting your backend URL, update the `CLIENT_URL` in Render dashboard with your Vercel frontend URL (you'll get this in Step 3).

---

## Step 3: Deploy Frontend on Vercel

### 3.1 Import Project

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click **"Add New..."** → **"Project"**
3. Import your GitHub repository
4. Select your repository

### 3.2 Configure Project

**Framework Preset:** `Create React App`

**Root Directory:** `client`

**Build Settings:**
- **Build Command**: `npm run build`
- **Output Directory**: `build`
- **Install Command**: `npm install`

**Environment Variables:**
Add these in Vercel dashboard:

```
REACT_APP_API_URL=https://your-render-backend.onrender.com/api
REACT_APP_SOCKET_URL=https://your-render-backend.onrender.com
```

**Important:**
- Replace `your-render-backend.onrender.com` with your actual Render backend URL from Step 2

### 3.3 Deploy

1. Click **"Deploy"**
2. Wait for deployment to complete
3. Copy your frontend URL (e.g., `https://digital-barkah.vercel.app`)

### 3.4 Update Backend CORS

1. Go back to Render dashboard
2. Update the `CLIENT_URL` environment variable with your Vercel URL
3. Render will automatically redeploy

---

## Step 4: Configure MongoDB Atlas

### 4.1 Network Access

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Navigate to **Network Access**
3. Click **"Add IP Address"**
4. Click **"Allow Access from Anywhere"** (or add Render's IP ranges)
5. Click **"Confirm"**

### 4.2 Database User

1. Navigate to **Database Access**
2. Create a database user (if not already created)
3. Save the username and password

### 4.3 Connection String

1. Go to **Clusters** → Click **"Connect"**
2. Select **"Connect your application"**
3. Copy the connection string
4. Replace `<password>` with your database user password
5. Update `MONGODB_URI` in Render with this connection string

---

## Step 5: Configure Cloudinary

1. Go to [Cloudinary Dashboard](https://cloudinary.com/console)
2. Copy your:
   - Cloud Name
   - API Key
   - API Secret
3. Add these to Render environment variables:
   - `CLOUDINARY_CLOUD_NAME`
   - `CLOUDINARY_API_KEY`
   - `CLOUDINARY_API_SECRET`

---

## Step 6: Test Your Deployment

### 6.1 Test Backend

Visit: `https://your-backend.onrender.com/api/test`

You should see:
```json
{
  "success": true,
  "message": "🌙 Digital Barkah API is running!",
  "database": "Connected"
}
```

### 6.2 Test Frontend

1. Visit your Vercel URL
2. Try to register/login
3. Test creating posts
4. Check if Socket.IO connections work

---

## Step 7: Custom Domain (Optional)

### Vercel Custom Domain

1. Go to your project in Vercel
2. Navigate to **Settings** → **Domains**
3. Add your custom domain
4. Follow DNS configuration instructions

### Render Custom Domain

1. Go to your service in Render
2. Navigate to **Settings** → **Custom Domain**
3. Add your custom domain
4. Update DNS records as instructed

---

## Troubleshooting

### Backend Issues

**Problem**: Backend not starting
- Check Render logs
- Verify all environment variables are set
- Ensure MongoDB connection string is correct

**Problem**: CORS errors
- Verify `CLIENT_URL` matches your Vercel URL exactly
- Check that CORS is configured correctly in `server.js`

**Problem**: Socket.IO not working
- Verify `CLIENT_URL` includes protocol (https://)
- Check Socket.IO CORS configuration

### Frontend Issues

**Problem**: API calls failing
- Verify `REACT_APP_API_URL` is correct
- Check browser console for errors
- Ensure backend is running and accessible

**Problem**: Build fails
- Check Vercel build logs
- Ensure all dependencies are in `package.json`
- Verify Node.js version compatibility

### Database Issues

**Problem**: MongoDB connection fails
- Verify network access allows Render IPs
- Check connection string format
- Ensure database user has correct permissions

---

## Environment Variables Summary

### Backend (Render)
```
PORT=5000
NODE_ENV=production
MONGODB_URI=mongodb+srv://...
JWT_SECRET=your_secret_key
CLOUDINARY_CLOUD_NAME=...
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...
CLIENT_URL=https://your-vercel-app.vercel.app
```

### Frontend (Vercel)
```
REACT_APP_API_URL=https://your-backend.onrender.com/api
REACT_APP_SOCKET_URL=https://your-backend.onrender.com
```

---

## Post-Deployment Checklist

- [ ] Backend deployed and accessible
- [ ] Frontend deployed and accessible
- [ ] MongoDB Atlas network access configured
- [ ] All environment variables set correctly
- [ ] CORS configured properly
- [ ] Socket.IO connections working
- [ ] User registration/login working
- [ ] File uploads (Cloudinary) working
- [ ] All API endpoints responding
- [ ] Custom domains configured (if applicable)

---

## Support

If you encounter issues:
1. Check Render logs: Dashboard → Your Service → Logs
2. Check Vercel logs: Dashboard → Your Project → Deployments → View Function Logs
3. Check browser console for frontend errors
4. Verify all environment variables are set correctly

---

## Notes

- Render free tier may spin down after inactivity (takes ~30 seconds to wake up)
- Vercel has excellent free tier with automatic deployments
- Consider upgrading to paid tiers for production use
- Always use HTTPS in production
- Keep your JWT_SECRET secure and never commit it to Git

