# Environment Variables Setup

Copy this content to create your `.env` file in the `server` directory:

```
PORT=5000
NODE_ENV=development

# MongoDB Atlas Connection
# Replace with your actual MongoDB Atlas connection string
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/digital-barkah?retryWrites=true&w=majority

# JWT Secret
# Generate a strong random string (minimum 32 characters)
# You can use: node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production-min-32-chars

# JWT Expiration
JWT_EXPIRE=7d

# Cloudinary Configuration (Optional for Phase 1)
# Get these from https://cloudinary.com/console
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

# Frontend URL (for CORS)
CLIENT_URL=http://localhost:3000
```

## Quick Setup Steps:

1. **MongoDB Atlas Setup:**
   - Go to https://www.mongodb.com/cloud/atlas
   - Create a free cluster
   - Get your connection string
   - Replace `<password>` and `<dbname>` in the connection string

2. **JWT Secret Generation:**
   Run this command to generate a secure JWT secret:
   ```bash
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```

3. **Cloudinary Setup (Optional for now):**
   - Sign up at https://cloudinary.com
   - Get your credentials from the dashboard
   - Add them to `.env` when ready

