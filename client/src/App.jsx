import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Upload from './pages/Upload';
import Watch from './pages/Watch';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app">
        <header className="navbar">
          <h1>🎬 Video Streaming</h1>
          <nav>
            <a href="/">Home</a>
            <a href="/upload">Upload</a>
          </nav>
        </header>
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/upload" element={<Upload />} />
          <Route path="/watch/:id" element={<Watch />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
