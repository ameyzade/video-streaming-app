import React, { useState } from 'react';
import axios from 'axios';
import '../styles/Upload.css';

function Upload() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !description || !file) {
      setMessage('❌ Please fill all fields and select a video');
      return;
    }

    const formData = new FormData();
    formData.append('title', title);
    formData.append('description', description);
    formData.append('video', file);

    setUploading(true);
    setMessage('');

    try {
      const response = await axios.post('/api/videos/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      setMessage('✅ Video uploaded successfully!');
      setTitle('');
      setDescription('');
      setFile(null);

      setTimeout(() => {
        window.location.href = '/';
      }, 2000);
    } catch (error) {
      setMessage('❌ Error uploading video: ' + error.message);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="container upload-container">
      <h2>📤 Upload Video</h2>
      
      <form onSubmit={handleSubmit} className="upload-form">
        <div className="form-group">
          <label>Video Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter video title"
            required
          />
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Enter video description"
            rows="4"
            required
          />
        </div>

        <div className="form-group">
          <label>Select Video</label>
          <input
            type="file"
            accept="video/*"
            onChange={(e) => setFile(e.target.files[0])}
            required
          />
          {file && <p>✅ Selected: {file.name}</p>}
        </div>

        <button type="submit" disabled={uploading}>
          {uploading ? '⏳ Uploading...' : '📤 Upload Video'}
        </button>
      </form>

      {message && <p className="message">{message}</p>}
    </div>
  );
}

export default Upload;
