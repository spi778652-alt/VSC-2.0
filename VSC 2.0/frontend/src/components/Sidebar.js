// frontend/src/components/Sidebar.js
import React, { useState, useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LanguageContext } from '../App';
import './Sidebar.css';

const Sidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const location = useLocation();
  const { language, toggleLanguage } = useContext(LanguageContext);

  const menuItems = [
    { path: '/', icon: '🤖', label: language === 'en' ? 'Agri Assistant' : 'ಕೃಷಿ ಸಹಾಯಕ', description: language === 'en' ? 'AI Chatbot' : 'AI ಚಾಟ್‌ಬೋಟ್' },
    { path: '/dashboard', icon: '📊', label: language === 'en' ? 'Dashboard' : 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್', description: language === 'en' ? 'Farm Overview' : 'ಕೃಷಿ ಒಳನೋಟ' },
    { path: '/weather', icon: '🌤️', label: language === 'en' ? 'Weather' : 'ಹವಾಮಾನ', description: language === 'en' ? 'Forecast & Alerts' : 'ಪೂರ್ವಾನುಮಾನ & ಎಚ್ಚರಿಕೆಗಳು' },
    { path: '/disease-detection', icon: '🔍', label: language === 'en' ? 'Disease Detection' : 'ರೋಗ ಪತ್ತೆ', description: language === 'en' ? 'Plant Health' : 'ಸಸ್ಯ ಆರೋಗ್ಯ' },
    { path: '/fertilization', icon: '🌱', label: language === 'en' ? 'Fertilization' : 'ಎರಚಳಿ', description: language === 'en' ? 'Soil & Crop Advice' : 'ಮಣ್ಣು & ಬೆಳೆ ಸಲಹೆ' },
    { path: '/market', icon: '📈', label: language === 'en' ? 'Market Prices' : 'ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳು', description: language === 'en' ? 'Live Rates' : 'ನೇರ ದರಗಳು' },
    { path: '/schemes', icon: '🏛️', label: language === 'en' ? 'Govt Schemes' : 'ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು', description: language === 'en' ? 'Subsidies & Loans' : 'ಸಬ್ಸಿಡಿ & ಸಾಲಗಳು' },
    { path: '/suggestions', icon: '💡', label: language === 'en' ? 'Suggestions' : 'ಸಲಹೆಗಳು', description: language === 'en' ? 'Offline Advice' : 'ಆಫ್‌ಲೈನ್ ಸಲಹೆ' },
  ];

  return (
    <div className={`sidebar ${isCollapsed ? 'collapsed' : ''}`}>
      {/* Logo Section */}
      <div className="logo-section">
        <div className="logo" onClick={() => setIsCollapsed(!isCollapsed)}>
          <div className="logo-icon">🌾</div>
          {!isCollapsed && (
            <div className="logo-text">
              <h2>Onstopagri</h2>
              <p>{language === 'en' ? 'Smart Farming' : 'ಸ್ಮಾರ್ಟ್ ಕೃಷಿ'}</p>
            </div>
          )}
        </div>
      </div>

      {/* Language Switch */}
      {!isCollapsed && (
        <div className="language-switch-section">
          <button onClick={toggleLanguage} className="language-btn">
            <span className="language-icon">{language === 'en' ? '🇮🇳' : '🌐'}</span>
            <span>{language === 'en' ? 'ಕನ್ನಡ' : 'English'}</span>
          </button>
        </div>
      )}

      {/* Navigation Menu */}
      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
          >
            <div className="nav-icon">{item.icon}</div>
            {!isCollapsed && (
              <div className="nav-content">
                <span className="nav-label">{item.label}</span>
                <span className="nav-description">{item.description}</span>
              </div>
            )}
            {!isCollapsed && location.pathname === item.path && (
              <div className="active-indicator"></div>
            )}
          </Link>
        ))}
      </nav>

      {/* Footer Section */}
      {!isCollapsed && (
        <div className="sidebar-footer">
          <div className="user-profile">
            <div className="user-avatar">👨‍🌾</div>
            <div className="user-info">
              <span className="user-name">{language === 'en' ? 'Farmer User' : 'ರೈತ ಬಳಕೆದಾರ'}</span>
              <span className="user-status" style={{color: 'var(--success-color)'}}>
                {language === 'en' ? 'Online' : 'ಆನ್‌ಲೈನ್'}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Sidebar;