import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import '../styles/Watch.css';

function Watch() {
  const { id } = useParams();
  const [video, setVideo] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchVideo();
  }, [id]);

  const fetchVideo = async () => {
    try {
      const response = await axios.get(`/api/videos/${id}`);
      setVideo(response.data);
    } catch (error) {
      console.error('Error fetching video:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLike = async () => {
    try {
      const response = await axios.put(`/api/videos/${id}/like`);
      setVideo(response.data);
    } catch (error) {
      console.error('Error liking video:', error);
    }
  };

  if (loading) {
    return <div className="container"><p>⏳ Loading video...</p></div>;
  }

  if (!video) {
    return <div className="container"><p>❌ Video not found</p></div>;
  }

  return (
    <div className="container watch-container">
      <div className="video-player">
        <video controls width="100%">
          <source src={video.videoUrl} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>

      <div className="video-details">
        <h2>{video.title}</h2>
        <p>{video.description}</p>
        
        <div className="video-meta">
          <span>👁️ {video.views} views</span>
          <span>📅 {new Date(video.createdAt).toLocaleDateString()}</span>
        </div>

        <button onClick={handleLike} className="btn-like">
          ❤️ {video.likes} Likes
        </button>

        <a href="/" className="btn-back">← Back to Home</a>
      </div>
    </div>
  );
}

export default Watch;
