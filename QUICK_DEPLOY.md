# Quick Deployment Guide

## 🚀 Backend on Render

### Step 1: Create Render Account
1. Go to https://render.com
2. Sign up with GitHub

### Step 2: Create Web Service
1. Click **"New +"** → **"Web Service"**
2. Connect GitHub repo
3. Select repository

### Step 3: Configure
- **Name**: `digital-barkah-backend`
- **Root Directory**: `server`
- **Build Command**: `npm install`
- **Start Command**: `npm start`
- **Environment**: `Node`

### Step 4: Add Environment Variables
```
PORT=5000
NODE_ENV=production
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_32_character_secret_key
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
CLIENT_URL=https://your-vercel-app.vercel.app
```

**Note**: Update `CLIENT_URL` after deploying frontend!

### Step 5: Deploy
Click **"Create Web Service"** and wait for deployment.

**Your backend URL**: `https://digital-barkah-backend.onrender.com`

---

## 🎨 Frontend on Vercel

### Step 1: Create Vercel Account
1. Go to https://vercel.com
2. Sign up with GitHub

### Step 2: Import Project
1. Click **"Add New..."** → **"Project"**
2. Import GitHub repo

### Step 3: Configure
- **Framework Preset**: `Create React App`
- **Root Directory**: `client`
- **Build Command**: `npm run build`
- **Output Directory**: `build`

### Step 4: Add Environment Variables
```
REACT_APP_API_URL=https://your-backend.onrender.com/api
REACT_APP_SOCKET_URL=https://your-backend.onrender.com
```

**Replace** `your-backend.onrender.com` with your actual Render backend URL!

### Step 5: Deploy
Click **"Deploy"** and wait.

**Your frontend URL**: `https://your-app.vercel.app`

---

## ✅ Final Steps

1. **Update Backend CORS**:
   - Go to Render dashboard
   - Update `CLIENT_URL` with your Vercel URL
   - Service will auto-redeploy

2. **Test**:
   - Visit: `https://your-backend.onrender.com/api/test`
   - Should see: `{"success": true, "message": "🌙 Digital Barkah API is running!"}`
   - Visit your Vercel URL and test the app

---

## 📝 Important Notes

- **MongoDB Atlas**: Allow access from anywhere (0.0.0.0/0) in Network Access
- **Cloudinary**: Get credentials from https://cloudinary.com/console
- **JWT_SECRET**: Use a strong random string (minimum 32 characters)
- **Free Tier**: Render may spin down after inactivity (~30s wake time)

---

## 🔧 Troubleshooting

**Backend not starting?**
- Check Render logs
- Verify all env variables are set

**CORS errors?**
- Ensure `CLIENT_URL` matches Vercel URL exactly
- Check it includes `https://`

**API calls failing?**
- Verify `REACT_APP_API_URL` is correct
- Check browser console for errors

**Socket.IO not working?**
- Verify `REACT_APP_SOCKET_URL` is set (without `/api`)
- Check backend logs for connection errors

---

## 📚 Full Documentation

See `DEPLOYMENT.md` for detailed instructions.

