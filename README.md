# 🎬 Video Streaming Platform

A simple, no-authentication video streaming platform built with MERN stack.

## 🚀 Project Structure

```
video-streaming-app/
├── server/
│   ├── models/
│   │   └── Video.js
│   ├── routes/
│   │   └── videoRoutes.js
│   ├── controllers/
│   │   └── videoController.js
│   ├── config/
│   ├── server.js
│   ├── package.json
│   └── .env.example
└── client/
    ├── src/
    │   ├── pages/
    │   │   ├── Home.jsx
    │   │   ├── Upload.jsx
    │   │   └── Watch.jsx
    │   ├── styles/
    │   │   ├── Home.css
    │   │   ├── Upload.css
    │   │   └── Watch.css
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── vite.config.js
    └── package.json
```

## 📋 Setup Instructions

### Backend Setup

1. Navigate to server directory:
```bash
cd server
```

2. Create `.env` file with your credentials:
```bash
cp .env.example .env
```

3. Add your MongoDB URI and Cloudinary credentials to `.env`:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/database
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

4. Start the server:
```bash
npm install
npm start
```

Server runs on `http://localhost:5000`

### Frontend Setup

1. Navigate to client directory:
```bash
cd client
```

2. Install dependencies and start:
```bash
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`

## 🔑 Getting Free Accounts

### MongoDB Atlas
- Go to [mongodb.com](https://www.mongodb.com)
- Create free account
- Create free cluster
- Get connection string

### Cloudinary
- Go to [cloudinary.com](https://cloudinary.com)
- Sign up free (includes 25GB bandwidth)
- Get API credentials from dashboard

## 📌 API Routes

| Method | Route | Description |
|--------|-------|-------------|
| POST | `/api/videos/upload` | Upload a video |
| GET | `/api/videos` | Get all videos |
| GET | `/api/videos/:id` | Get single video (increments views) |
| PUT | `/api/videos/:id/like` | Like a video |

## ✨ Features

✅ Upload videos (no authentication required)
✅ Watch videos with view counter
✅ Like videos
✅ Responsive design
✅ Auto-thumbnail generation from Cloudinary
✅ MongoDB persistence
✅ Simple, clean UI

## 🚀 Deployment

### Backend → Render
1. Push code to GitHub
2. Connect to Render
3. Add environment variables
4. Deploy

### Frontend → Vercel
1. Push code to GitHub
2. Import project on Vercel
3. Update API URL to backend
4. Deploy

## 💡 Interview Tips

When asked about authentication:
> "I focused on core streaming functionality first to ensure scalable video upload and playback. Authentication can be easily added later using JWT middleware."

## 📈 Future Enhancements

- Video search functionality
- Sorting (latest/oldest)
- Pagination
- User authentication (JWT)
- Comments section
- Playlist creation
- Advanced video analytics

## 🎯 Resume Line

Developed a public video streaming platform using MERN stack. Integrated Cloudinary for optimized video storage and MongoDB Atlas for scalable data management. Deployed using Vercel and Render.

---

Happy Streaming! 🎉
