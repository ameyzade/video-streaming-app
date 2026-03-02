import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../styles/Home.css';

function Home() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchVideos();
  }, []);

  const fetchVideos = async () => {
    try {
      const response = await axios.get('/api/videos');
      setVideos(response.data);
    } catch (error) {
      console.error('Error fetching videos:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="container"><p>⏳ Loading videos...</p></div>;
  }

  return (
    <div className="container">
      <h2>📺 All Videos</h2>
      
      {videos.length === 0 ? (
        <p>No videos yet. <a href="/upload">Upload one!</a></p>
      ) : (
        <div className="video-grid">
          {videos.map((video) => (
            <div key={video._id} className="video-card">
              <img 
                src={video.thumbnail} 
                alt={video.title}
                className="thumbnail"
                onClick={() => window.location.href = `/watch/${video._id}`}
              />
              <div className="video-info">
                <h3>{video.title}</h3>
                <p>{video.description}</p>
                <div className="video-stats">
                  <span>👁️ {video.views} views</span>
                  <span>❤️ {video.likes} likes</span>
                </div>
                <a href={`/watch/${video._id}`} className="btn-watch">Watch</a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;
