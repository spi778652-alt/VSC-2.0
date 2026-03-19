// frontend/src/components/FertilizationRecommendation.js
import React, { useState, useContext } from 'react';
import { LanguageContext } from '../App';
import './FertilizationRecommendation.css';

const FertilizationRecommendation = () => {
  const [cropType, setCropType] = useState('');
  const [soilType, setSoilType] = useState('');
  const [season, setSeason] = useState('');
  const [recommendations, setRecommendations] = useState(null);
  const { language } = useContext(LanguageContext);

  const crops = language === 'en' 
    ? ['Rice', 'Wheat', 'Maize', 'Cotton', 'Sugarcane', 'Vegetables', 'Pulses']
    : ['ಬತ್ತ', 'ಗೋಧಿ', 'ಮೆಕ್ಕೆ ಜೋಳ', 'ಹತ್ತಿ', 'ಕಬ್ಬು', 'ತರಕಾರಿಗಳು', 'ಕಾಳುಗಳು'];

  const soilTypes = language === 'en'
    ? ['Sandy', 'Clay', 'Loamy', 'Black Soil', 'Red Soil']
    : ['ಮರಳು', 'ಜೇಡಿ', 'ಅಷ್ಟಿ', 'ಕಪ್ಪು ಮಣ್ಣು', 'ಕೆಂಪು ಮಣ್ಣು'];

  const seasons = language === 'en'
    ? ['Kharif', 'Rabi', 'Summer', 'Whole Year']
    : ['ಖರಿಫ್', 'ರಬಿ', 'ಬೇಸಿಗೆ', 'ಸಂಪೂರ್ಣ ವರ್ಷ'];

  const getRecommendations = () => {
    // Mock recommendations based on inputs
    const mockRecommendations = {
      nitrogen: '120 kg/ha',
      phosphorus: '60 kg/ha',
      potassium: '40 kg/ha',
      organic: '10 tons/ha',
      timing: language === 'en' ? 'Apply before sowing and during growth stages' : 'ಬಿತ್ತನೆ ಮೊದಲು ಮತ್ತು ಬೆಳವಣಿಗೆ ಹಂತಗಳಲ್ಲಿ ಅನ್ವಯಿಸಿ',
      method: language === 'en' ? 'Broadcast and mix with soil' : 'ಪ್ರಸಾರ ಮಾಡಿ ಮತ್ತು ಮಣ್ಣಿನೊಂದಿಗೆ ಮಿಶ್ರಣ ಮಾಡಿ'
    };
    setRecommendations(mockRecommendations);
  };

  return (
    <div className="fertilization-container">
      <div className="fertilization-header">
        <div className="header-icon">🌱</div>
        <div className="header-content">
          <h1>{language === 'en' ? 'Fertilization Recommendation' : 'ಎರಚಳಿ ಶಿಫಾರಸು'}</h1>
          <p>{language === 'en' 
            ? 'Get personalized fertilizer recommendations based on your crop and soil' 
            : 'ನಿಮ್ಮ ಬೆಳೆ ಮತ್ತು ಮಣ್ಣಿನ ಆಧಾರದ ಮೇಲೆ ವೈಯಕ್ತಿಕಗೊಳಿಸಿದ ಎರಚಳಿ ಶಿಫಾರಸುಗಳನ್ನು ಪಡೆಯಿರಿ'}</p>
        </div>
      </div>

      <div className="fertilization-content">
        <div className="input-section card">
          <h3>{language === 'en' ? 'Enter Farm Details' : 'ಕೃಷಿ ಭೂಮಿಯ ವಿವರಗಳನ್ನು ನಮೂದಿಸಿ'}</h3>
          
          <div className="input-group">
            <label>{language === 'en' ? 'Crop Type' : 'ಬೆಳೆ ಪ್ರಕಾರ'}</label>
            <select value={cropType} onChange={(e) => setCropType(e.target.value)}>
              <option value="">{language === 'en' ? 'Select Crop' : 'ಬೆಳೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ'}</option>
              {crops.map(crop => (
                <option key={crop} value={crop}>{crop}</option>
              ))}
            </select>
          </div>

          <div className="input-group">
            <label>{language === 'en' ? 'Soil Type' : 'ಮಣ್ಣಿನ ಪ್ರಕಾರ'}</label>
            <select value={soilType} onChange={(e) => setSoilType(e.target.value)}>
              <option value="">{language === 'en' ? 'Select Soil Type' : 'ಮಣ್ಣಿನ ಪ್ರಕಾರವನ್ನು ಆಯ್ಕೆಮಾಡಿ'}</option>
              {soilTypes.map(soil => (
                <option key={soil} value={soil}>{soil}</option>
              ))}
            </select>
          </div>

          <div className="input-group">
            <label>{language === 'en' ? 'Season' : 'ಋತು'}</label>
            <select value={season} onChange={(e) => setSeason(e.target.value)}>
              <option value="">{language === 'en' ? 'Select Season' : 'ಋತುವನ್ನು ಆಯ್ಕೆಮಾಡಿ'}</option>
              {seasons.map(season => (
                <option key={season} value={season}>{season}</option>
              ))}
            </select>
          </div>

          <button 
            onClick={getRecommendations}
            disabled={!cropType || !soilType || !season}
            className="btn-primary get-recommendations-btn"
          >
            {language === 'en' ? 'Get Recommendations' : 'ಶಿಫಾರಸುಗಳನ್ನು ಪಡೆಯಿರಿ'}
          </button>
        </div>

        {recommendations && (
          <div className="results-section card">
            <h3>{language === 'en' ? 'Fertilizer Recommendations' : 'ಎರಚಳಿ ಶಿಫಾರಸುಗಳು'}</h3>
            
            <div className="recommendations-grid">
              <div className="recommendation-card">
                <div className="nutrient-icon">🌿</div>
                <div className="nutrient-info">
                  <span className="nutrient-name">{language === 'en' ? 'Nitrogen (N)' : 'ನೈಟ್ರೋಜನ್ (ಎನ್)'}</span>
                  <span className="nutrient-amount">{recommendations.nitrogen}</span>
                </div>
              </div>

              <div className="recommendation-card">
                <div className="nutrient-icon">🟤</div>
                <div className="nutrient-info">
                  <span className="nutrient-name">{language === 'en' ? 'Phosphorus (P)' : 'ಫಾಸ್ಫರಸ್ (ಪಿ)'}</span>
                  <span className="nutrient-amount">{recommendations.phosphorus}</span>
                </div>
              </div>

              <div className="recommendation-card">
                <div className="nutrient-icon">🟡</div>
                <div className="nutrient-info">
                  <span className="nutrient-name">{language === 'en' ? 'Potassium (K)' : 'ಪೊಟ್ಯಾಸಿಯಮ್ (ಕೆ)'}</span>
                  <span className="nutrient-amount">{recommendations.potassium}</span>
                </div>
              </div>

              <div className="recommendation-card">
                <div className="nutrient-icon">🌱</div>
                <div className="nutrient-info">
                  <span className="nutrient-name">{language === 'en' ? 'Organic Manure' : 'ಸಾವಯವ ಗೊಬ್ಬರ'}</span>
                  <span className="nutrient-amount">{recommendations.organic}</span>
                </div>
              </div>
            </div>

            <div className="additional-info">
              <div className="info-item">
                <strong>{language === 'en' ? 'Application Timing:' : 'ಅನ್ವಯದ ಸಮಯ:'}</strong>
                <span>{recommendations.timing}</span>
              </div>
              <div className="info-item">
                <strong>{language === 'en' ? 'Application Method:' : 'ಅನ್ವಯದ ವಿಧಾನ:'}</strong>
                <span>{recommendations.method}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FertilizationRecommendation;