# 🎯 Video Streaming Platform - Setup Guide

## ✅ What Just Got Created

Your complete video streaming platform structure is ready! Here's what you have:

### Backend (Express + MongoDB + Cloudinary)
```
server/
├── models/Video.js          → MongoDB schema for videos
├── controllers/videoController.js → Upload, fetch, like logic
├── routes/videoRoutes.js    → API endpoints
├── server.js                 → Main server file
├── package.json              → Dependencies
└── .env.example              → Environment variables template
```

### Frontend (React + Vite)
```
client/
├── src/
│   ├── pages/
│   │   ├── Home.jsx         → List all videos
│   │   ├── Upload.jsx       → Upload video form
│   │   └── Watch.jsx        → Video player
│   ├── styles/               → CSS for each page
│   └── App.jsx              → Main app component
├── index.html                → HTML template
└── vite.config.js            → Vite configuration
```

---

## 🚀 NEXT STEPS (Do This Now)

### Step 1: Get Free API Keys
You need MongoDB and Cloudinary accounts (both free):

**MongoDB Atlas:**
1. Go to https://www.mongodb.com/cloud/atlas
2. Click "Try Free"
3. Create account with email
4. Create a cluster (choose free tier)
5. Click "Connect" → "Drivers" → Copy connection string
6. Replace `<username>` and `<password>` with your credentials

**Cloudinary:**
1. Go to https://cloudinary.com
2. Sign up (free account with 25GB bandwidth)
3. Go to Dashboard
4. Copy: Cloud Name, API Key, API Secret

### Step 2: Configure Backend

```bash
cd server
cp .env.example .env
```

Edit `.env` file with your credentials:
```
MONGODB_URI=mongodb+srv://your_username:your_password@cluster0.mongodb.net/video-streaming
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
PORT=5000
```

### Step 3: Install & Run Backend

```bash
cd server
npm install
npm start
```

You should see:
```
✅ MongoDB connected
🚀 Server running on port 5000
```

### Step 4: Install & Run Frontend

Open another terminal:
```bash
cd client
npm install
npm run dev
```

Open browser: `http://localhost:5173`

---

## 🧪 Test the App

1. **Upload a video:**
   - Click "Upload" button
   - Enter title and description
   - Select a video file (MP4, WebM, etc.)
   - Click Upload

2. **Watch a video:**
   - Go to Home
   - Click on any video card
   - Video plays with view counter
   - Click "Like" button

3. **View stats:**
   - Views increment on each watch
   - Likes increment when you click heart

---

## 📌 Important Notes

### No Authentication
This app has NO login because:
- Simpler to build and understand
- Can easily add later
- Interview-friendly (shows planning)

### File Upload Flow
1. User selects video on frontend
2. FormData sent to backend
3. Multer saves temporary file
4. Cloudinary uploads & optimizes
5. URL saved in MongoDB
6. Frontend redirected to home

### Cloudinary Benefits
✅ Handles streaming automatically
✅ Free 25GB bandwidth
✅ Auto-generates thumbnails
✅ Mobile-friendly video format
✅ No need for manual server streaming

---

## 🎯 Interview Talking Points

**Q: Why no authentication?**
A: "I focused on the core streaming functionality to ensure scalable video upload and playback. JWT authentication can be easily added by wrapping routes with middleware."

**Q: How does video streaming work?**
A: "Videos are stored on Cloudinary which handles adaptive streaming. The database only stores metadata and URLs."

**Q: How would you scale this?**
A: "Add caching with Redis, implement CDN for global delivery, add video encoding for multiple bitrates, implement message queues for background processing."

**Q: What about security?**
A: "Would add JWT auth, file validation, rate limiting, and CORS restrictions in production."

---

## 📈 Features You Have

✅ Upload videos (no auth required)
✅ List all videos
✅ Watch videos with view counter
✅ Like/unlike videos
✅ Auto-thumbnail generation
✅ Responsive UI
✅ Real-time view counter
✅ Clean, modern design

---

## 🎨 Enhance the Project (Optional)

### Add Search
```jsx
const [search, setSearch] = useState('');
const filtered = videos.filter(v => 
  v.title.toLowerCase().includes(search.toLowerCase())
);
```

### Add Sorting
```jsx
<select onChange={(e) => handleSort(e.target.value)}>
  <option value="newest">Newest First</option>
  <option value="oldest">Oldest First</option>
  <option value="popular">Most Popular</option>
</select>
```

### Add Pagination
```jsx
const itemsPerPage = 12;
const currentPage = 1;
const startIndex = (currentPage - 1) * itemsPerPage;
const displayedVideos = videos.slice(startIndex, startIndex + itemsPerPage);
```

---

## 🧧 Common Issues & Fixes

**MongoDB connection error:**
- Check your connection string in .env
- Make sure MongoDB cluster is running
- IP address whitelisted on MongoDB Atlas

**Cloudinary upload fails:**
- Verify API credentials in .env
- Check file size limits
- Ensure account has spend credits

**CORS error:**
- Make sure backend is running on :5000
- Check vite.config.js proxy settings
- Verify CORS middleware in server.js

**Videos not showing:**
- Open browser DevTools (F12)
- Check Console for errors
- Verify MongoDB has data: `db.videos.find()`

---

## 🚀 Deploy to Production

### Deploy Backend (Render)
1. Push code to GitHub
2. Go to https://render.com
3. Connect GitHub repo
4. Select `server` folder
5. Add environment variables
6. Deploy

### Deploy Frontend (Vercel)
1. Push code to GitHub
2. Go to https://vercel.com
3. Import your repo
4. Update API URL to your Render backend
5. Deploy

---

## 📚 Resume Line

> Developed a full-stack video streaming platform using MERN stack (MongoDB, Express, React, Node.js). Integrated Cloudinary for scalable video storage and streaming. Implemented real-time view counters and like functionality. Deployed frontend on Vercel and backend on Render.

---

## Need Help?

1. Check logs in browser console (F12)
2. Check terminal output for backend errors
3. Visit MongoDB/Cloudinary dashboards to verify data
4. Test API with Postman: `GET http://localhost:5000/api/videos`

---

Happy Streaming! 🎉
