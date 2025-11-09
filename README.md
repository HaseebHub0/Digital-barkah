# 🌙 Digital Barkah - Islamic Social Media App

A clean, respectful community where Muslims can share reminders, Quran verses, duas, Islamic content, and connect through goodness.

## 🚀 Phase 6 - Islamic Features Complete!

### Tech Stack
- **Frontend**: React + Tailwind CSS
- **Backend**: Node.js + Express
- **Database**: MongoDB Atlas
- **Authentication**: JWT
- **File Upload**: Cloudinary

## 📋 Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas account
- Cloudinary account (optional for Phase 1)

### Backend Setup

1. Navigate to the server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the `server` directory with the following variables:
```env
PORT=5000
NODE_ENV=development

# MongoDB Atlas Connection
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/digital-barkah?retryWrites=true&w=majority

# JWT Secret (generate a strong random string)
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production-min-32-chars

# JWT Expiration
JWT_EXPIRE=7d

# Cloudinary Configuration (optional for Phase 1)
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

# Frontend URL
CLIENT_URL=http://localhost:3000
```

4. Start the server:
```bash
npm run dev
```

The server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## 🧪 Testing the Setup

1. Start both the backend and frontend servers
2. Open `http://localhost:3000` in your browser
3. You should see the Digital Barkah homepage with a green checkmark indicating the API connection is successful

### Test API Endpoints

**Authentication:**
- `POST http://localhost:5000/api/auth/register` - Register new user
- `POST http://localhost:5000/api/auth/login` - Login user
- `POST http://localhost:5000/api/auth/logout` - Logout user
- `GET http://localhost:5000/api/auth/me` - Get current user (requires auth)

**Posts:**
- `POST http://localhost:5000/api/posts` - Create new post (requires auth, multipart/form-data)
- `GET http://localhost:5000/api/posts` - Get all posts (optional: ?category=Verse&page=1&limit=20)
- `GET http://localhost:5000/api/posts/:id` - Get single post
- `GET http://localhost:5000/api/posts/:id/updates` - Get real-time updates (likes, duas, comments)
- `PUT http://localhost:5000/api/posts/:id/like` - Like/unlike post (requires auth)
- `PUT http://localhost:5000/api/posts/:id/dua` - Send/remove "Dua for you" (requires auth)
- `POST http://localhost:5000/api/posts/:id/comment` - Add comment (requires auth, moderated)
- `DELETE http://localhost:5000/api/posts/:id` - Delete post (requires auth, owner only)

**Islamic Features:**
- `GET http://localhost:5000/api/islamic/prayer-times` - Get prayer times (requires auth, needs lat/long)
- `GET http://localhost:5000/api/islamic/daily-ayah` - Get daily Quranic verse
- `GET http://localhost:5000/api/islamic/daily-hadith` - Get daily Hadith
- `GET http://localhost:5000/api/islamic/qibla-direction` - Calculate Qibla direction (needs lat/long)
- `GET http://localhost:5000/api/islamic/ramadan-status` - Check Ramadan status

**Ramadan:**
- `GET http://localhost:5000/api/ramadan/challenges` - Get Ramadan challenges (requires auth)
- `GET http://localhost:5000/api/ramadan/daily-dua` - Get daily dua for Ramadan
- `POST http://localhost:5000/api/ramadan/challenge/complete` - Complete daily challenge (requires auth)

**Quiz:**
- `GET http://localhost:5000/api/quiz` - Get quiz questions (optional: ?category=Quran&difficulty=Easy)
- `POST http://localhost:5000/api/quiz` - Create quiz question (requires auth)
- `POST http://localhost:5000/api/quiz/:id/submit` - Submit quiz answer (requires auth)

## 📁 Project Structure

```
Digital-Barkah-Social-media/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # React components
│   │   │   └── ProtectedRoute.js
│   │   ├── context/       # React context
│   │   │   └── AuthContext.js
│   │   ├── pages/         # Page components
│   │   │   ├── Home.js
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   └── Dashboard.js
│   │   ├── services/      # API services
│   │   │   └── authService.js
│   │   ├── utils/         # Utilities
│   │   │   └── api.js
│   │   ├── App.js         # Main App component
│   │   ├── index.js       # Entry point
│   │   └── index.css      # Tailwind styles
│   ├── public/
│   └── package.json
│
└── server/                 # Express backend
    ├── config/
    │   ├── db.js          # MongoDB connection
    │   └── cloudinary.js  # Cloudinary config
    ├── middleware/
    │   ├── auth.js        # JWT authentication
    │   └── upload.js      # File upload handling
    ├── models/
    │   ├── User.js        # User model
    │   └── Post.js        # Post model
    ├── routes/
    │   ├── auth.js        # Authentication routes
    │   └── posts.js       # Post routes
    ├── utils/
    │   └── generateToken.js
    ├── server.js          # Main server file
    └── package.json
```

## ✅ Phase 1 Checklist

- [x] React + Tailwind CSS frontend configured
- [x] Node/Express backend structure ready
- [x] MongoDB Atlas connection configured
- [x] JWT authentication setup ready
- [x] Cloudinary integration configured
- [x] First API route created and tested

## ✅ Phase 2 Checklist - Authentication

- [x] User model with all fields (name, email, password, profilePic, bio, location, favAyah, madhhab, interests)
- [x] User registration endpoint with validation
- [x] User login endpoint with JWT token generation
- [x] Logout functionality
- [x] Protected routes middleware
- [x] Frontend authentication context and state management
- [x] Sign Up page with form validation
- [x] Login page
- [x] Dashboard page (protected route)
- [x] User profile display

### User Model Fields

- **name** (required): User's full name
- **email** (required, unique): User's email address
- **password** (required, min 6 chars): Hashed password
- **profilePic** (optional): Profile picture URL
- **bio** (optional, max 500 chars): User biography
- **location** (optional): User location
- **favAyah** (optional): Favorite Quranic verse
- **madhhab** (optional): One of: Hanafi, Maliki, Shafi'i, Hanbali, Other
- **interests** (optional): Array of: Quran, Hadith, Motivation, Fiqh, History, Arabic

## ✅ Phase 3 Checklist - Post System

- [x] Post model with all fields (userId, caption, mediaUrl, category, likes[], comments[])
- [x] Create post endpoint with image upload to Cloudinary
- [x] Get all posts with category filtering and pagination
- [x] Like/unlike post functionality
- [x] Add comment to post
- [x] Delete post (owner only)
- [x] Feed page with category filtering
- [x] Add Post modal with image upload
- [x] Post card component with like and comment UI
- [x] Cloudinary integration for image storage

### Post Model Fields

- **userId** (required): Reference to User who created the post
- **caption** (required, max 1000 chars): Post content/text
- **mediaUrl** (optional): URL of uploaded image (stored in Cloudinary)
- **category** (required): One of: Verse, Dua, Reflection, Motivation
- **likes** (array): Array of user IDs who liked the post
- **duas** (array): Array of user IDs who sent "Dua for you"
- **comments** (array): Array of comment objects with userId, text, userName, timestamps
- **userName** (required): Cached user name for display
- **userProfilePic** (optional): Cached user profile picture URL

## ✅ Phase 4 Checklist - Comments & Likes

- [x] Text moderation filter for clean, respectful content
- [x] Moderation applied to post captions and comments
- [x] Real-time updates for likes, duas, and comments (polling)
- [x] "Dua for you" button (🌿) option to replace or complement Like button
- [x] Real-time polling every 5 seconds when comments are open
- [x] Error handling for moderation violations
- [x] Updated PostCard with Dua functionality
- [x] Enhanced comment display with timestamps

### Moderation Features

- Filters inappropriate words and phrases
- Checks for excessive capitalization (shouting)
- Validates against spam patterns
- Returns user-friendly error messages
- Applied to both post captions and comments

### Real-time Updates

- Automatic polling every 5 seconds when:
  - Comments section is open
  - User has liked a post
  - User has sent a Dua
- Updates likes count, duas count, and comments
- Maintains user interaction state

### Dua Feature

- "Dua for you" button (🌿) replaces traditional Like button
- Shows count of duas received
- Visual feedback when Dua is sent
- Islamic alternative to likes

## ✅ Phase 5 Checklist - Follow System

- [x] User model updated with followers and following arrays
- [x] Follow/unfollow user endpoint
- [x] User suggestions endpoint (Find Brothers/Sisters)
- [x] Feed filtering by followed users
- [x] FollowButton component
- [x] SuggestionsPanel component
- [x] Updated Feed page with "Following" filter
- [x] Follow button in PostCard component

### Follow System Features

- **Follow/Unfollow**: Users can follow and unfollow other users
- **Following Feed**: Filter feed to show only posts from followed users
- **Suggestions**: "Find Brothers/Sisters" panel suggests users to follow
- **Follow Status**: Real-time follow status checking
- **User Profiles**: View user profiles with follower/following counts

### User Model Updates

- **followers** (array): Array of user IDs following this user
- **following** (array): Array of user IDs this user follows

## ✅ Phase 6 Checklist - Islamic Features

- [x] Prayer Time API integration (Aladhan API)
- [x] Daily Ayah/Hadith section with API integration
- [x] Ramadan Mode with theme toggle
- [x] Daily Dua challenge system for Ramadan
- [x] Qibla Direction widget with compass
- [x] Islamic Quiz system with multiple categories
- [x] Islamic Features dashboard page
- [x] Location-based features (prayer times, Qibla)

### Islamic Features

- **Prayer Times**: Real-time prayer times based on user location using Aladhan API
- **Daily Ayah**: Daily Quranic verse with Arabic text and translation
- **Daily Hadith**: Daily Hadith with source and narrator
- **Ramadan Mode**: Special theme and daily dua challenges
- **Qibla Direction**: Compass widget showing direction to Kaaba
- **Islamic Quiz**: Interactive quiz system with multiple categories (Quran, Hadith, Fiqh, History)

### Ramadan Features

- **Ramadan Detection**: Automatically detects if it's Ramadan
- **Daily Dua Challenge**: 30-day dua challenge with progress tracking
- **Theme Toggle**: Special Ramadan theme (golden/yellow gradient)
- **Progress Tracking**: Visual progress bar for completed challenges

## 🔐 Security Notes

- Never commit your `.env` file to version control
- Use a strong, random JWT_SECRET in production
- Keep your MongoDB Atlas credentials secure
- Configure CORS properly for production

## 📝 Next Steps (Future Phases)

- User profile editing
- Content moderation and reporting
- Real-time notifications
- Search and discovery
- Following/followers system
- Direct messaging

---

**Barakallahu feekum** - May Allah bless you all! 🌙

