import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  return (
    <div className="home-container">
      <header className="home-header">
        <h1>🌿 Plant Health Assistant</h1>
        <p>Protect your plants with AI-powered disease detection</p>
      </header>

      <div className="features-section">
        <div className="feature-cards">
          <div className="feature-card">
            <div className="card-icon">🔍</div>
            <h3>Disease Detection</h3>
            <p>Upload plant images to identify diseases using advanced AI</p>
            <Link to="/detector" className="card-button">
              Detect Now
            </Link>
          </div>

          <div className="feature-card">
            <div className="card-icon">📚</div>
            <h3>Plant Library</h3>
            <p>Learn about common plant diseases and prevention methods</p>
            <button className="card-button" disabled>
              Coming Soon
            </button>
          </div>

          <div className="feature-card">
            <div className="card-icon">💡</div>
            <h3>Care Tips</h3>
            <p>Get personalized recommendations for plant care</p>
            <button className="card-button" disabled>
              Coming Soon
            </button>
          </div>
        </div>
      </div>

      <div className="how-it-works">
        <h2>How It Works</h2>
        <div className="steps">
          <div className="step">
            <span className="step-number">1</span>
            <p>Take a clear photo of your plant's leaves</p>
          </div>
          <div className="step">
            <span className="step-number">2</span>
            <p>Upload the image to our detector</p>
          </div>
          <div className="step">
            <span className="step-number">3</span>
            <p>Get instant AI-powered diagnosis</p>
          </div>
          <div className="step">
            <span className="step-number">4</span>
            <p>Receive treatment recommendations</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;