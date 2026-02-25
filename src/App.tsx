import React from 'react'
import './App.css'

function App() {
  return (
    <div className="app">
      <div className="container">
        <div className="content">
          <div className="glow-circle"></div>
          <h1 className="title">
            Hello <span className="gradient-text">World</span>
          </h1>
          <p className="subtitle">
            Welcome to your first React app built with Vite
          </p>
          <div className="features">
            <div className="feature-card">
              <div className="icon">⚡</div>
              <h3>Lightning Fast</h3>
              <p>Powered by Vite's instant HMR</p>
            </div>
            <div className="feature-card">
              <div className="icon">⚛️</div>
              <h3>React 18</h3>
              <p>Modern React with TypeScript</p>
            </div>
            <div className="feature-card">
              <div className="icon">🎨</div>
              <h3>Beautiful UI</h3>
              <p>Clean and responsive design</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
