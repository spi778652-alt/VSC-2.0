// frontend/src/components/DiseaseDetection.js
import React, { useState } from "react";
import "./DiseaseDetection.css";

const DiseaseDetection = () => {
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [preds, setPreds] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleFile = (e) => {
    const f = e.target.files[0];
    setFile(f);
    setPreds(null);
    setError(null);
    if (f) {
      setPreviewUrl(URL.createObjectURL(f));
    } else {
      setPreviewUrl(null);
    }
  };

  const handlePredict = async () => {
    if (!file) {
      setError("Please upload an image first");
      return;
    }
    
    setLoading(true);
    setError(null);
    const fd = new FormData();
    fd.append("file", file);

    try {
      const res = await fetch("http://127.0.0.1:8000/predict", {
        method: "POST",
        body: fd,
      });
      
      if (!res.ok) throw new Error(`Server returned ${res.status}`);
      
      const data = await res.json();
      setPreds(data.predictions || []);
      
    } catch (err) {
      setError("Prediction failed: " + err.message);
      console.error("Prediction error:", err);
    } finally {
      setLoading(false);
    }
  };

  // Format class names for better display
  const formatClassName = (className) => {
    return className
      .replace(/_/g, ' ')
      .replace(/\b\w/g, l => l.toUpperCase())
      .replace(/__/g, ' - ')
      .replace(/\bTomato\b|\bPotato\b|\bPepper\b/g, match => match + ':')
      .replace(/\bHealthy\b/g, 'Healthy');
  };

  const getStatusInfo = (className) => {
    if (className.includes('healthy')) {
      return { status: "Healthy", color: "#00c853", icon: "✅" };
    } else {
      return { status: "Disease Detected", color: "#ff6d00", icon: "⚠️" };
    }
  };

  return (
    <div className="disease-detection-container">
      <div className="disease-detection-header">
        <div className="header-icon">🔍</div>
        <div className="header-content">
          <h1>AI Plant Disease Detector</h1>
          <p>Upload plant leaf images to detect diseases using advanced AI</p>
        </div>
      </div>

      <div className="upload-section">
        <div className="upload-card">
          <div className="upload-area">
            <input 
              type="file" 
              accept="image/*" 
              onChange={handleFile} 
              id="file-input"
              className="file-input"
            />
            <label htmlFor="file-input" className="upload-label">
              <div className="upload-icon">📁</div>
              <div className="upload-text">
                {file ? (
                  <>
                    <div className="file-selected">✓ Image Selected</div>
                    <div className="file-name">{file.name}</div>
                  </>
                ) : (
                  <>
                    <div className="upload-title">Choose Plant Image</div>
                    <div className="upload-subtitle">Supports JPG, PNG, WEBP (Max 10MB)</div>
                  </>
                )}
              </div>
            </label>
          </div>

          {error && (
            <div className="error-message">
              <span className="error-icon">⚠️</span>
              {error}
            </div>
          )}

          <button 
            onClick={handlePredict} 
            disabled={!file || loading}
            className="predict-button"
          >
            {loading ? (
              <>
                <div className="loading-spinner"></div>
                Analyzing Image...
              </>
            ) : (
              <>
                <span>Detect Disease</span>
                <div className="predict-icon">🔍</div>
              </>
            )}
          </button>
        </div>

        {previewUrl && (
          <div className="preview-section">
            <h3>Image Preview</h3>
            <div className="image-preview">
              <img 
                src={previewUrl} 
                alt="preview" 
                className="preview-image"
              />
            </div>
          </div>
        )}

        {preds && preds.length > 0 && (
          <div className="results-section">
            <h3>Detection Results</h3>
            <div className="predictions-grid">
              {preds.map((p, i) => {
                const statusInfo = getStatusInfo(p.class);
                return (
                  <div 
                    key={i} 
                    className={`prediction-card ${i === 0 ? 'top-prediction' : ''}`}
                  >
                    <div className="prediction-rank">#{i + 1}</div>
                    <div className="prediction-content">
                      <div className="prediction-header">
                        <span className="status-indicator" style={{color: statusInfo.color}}>
                          {statusInfo.icon} {statusInfo.status}
                        </span>
                        <div className="confidence-badge">
                          {p.confidence}%
                        </div>
                      </div>
                      <div className="prediction-class">
                        {formatClassName(p.class)}
                      </div>
                      {i === 0 && (
                        <div className="prediction-actions">
                          <button className="action-button primary">
                            View Treatment
                          </button>
                          <button className="action-button secondary">
                            Learn More
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
            
            <div className="results-actions">
              <button 
                onClick={() => {
                  setFile(null);
                  setPreviewUrl(null);
                  setPreds(null);
                  setError(null);
                  document.querySelector('input[type="file"]').value = '';
                }}
                className="reset-button"
              >
                Analyze Another Image
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="info-section">
        <h3>How to get the best results:</h3>
        <div className="tips-grid">
          <div className="tip-card">
            <div className="tip-icon">📸</div>
            <h4>Clear Photos</h4>
            <p>Take photos in good lighting with clear focus on leaves</p>
          </div>
          <div className="tip-card">
            <div className="tip-icon">🍃</div>
            <h4>Leaf Focus</h4>
            <p>Focus on affected leaves showing symptoms clearly</p>
          </div>
          <div className="tip-card">
            <div className="tip-icon">🌞</div>
            <h4>Natural Light</h4>
            <p>Avoid shadows and use natural daylight for best results</p>
          </div>
          <div className="tip-card">
            <div className="tip-icon">🔍</div>
            <h4>Multiple Angles</h4>
            <p>Take photos from different angles for comprehensive analysis</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DiseaseDetection;