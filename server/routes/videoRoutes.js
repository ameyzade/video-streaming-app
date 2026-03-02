const express = require('express');
const multer = require('multer');
const {
  uploadVideo,
  getAllVideos,
  getVideoById,
  likeVideo,
} = require('../controllers/videoController');

const router = express.Router();

// Multer configuration - Use memory storage
const storage = multer.memoryStorage();

const upload = multer({ storage });

// Routes
router.post('/upload', upload.single('video'), uploadVideo);
router.get('/', getAllVideos);
router.get('/:id', getVideoById);
router.put('/:id/like', likeVideo);

module.exports = router;
