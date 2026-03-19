// frontend/src/App.js
import React, { useState, createContext, useContext } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Chatbot from "./components/Chatbot";
import Dashboard from "./components/Dashboard";
import WeatherReports from "./components/WeatherReports";
import DiseaseDetection from "./components/DiseaseDetection";
import GovernmentSchemes from "./components/GovernmentSchemes";
import OfflineSuggestions from "./components/OfflineSuggestions";
import MarketPrices from "./components/MarketPrices";
import FertilizationRecommendation from "./components/FertilizationRecommendation";
import "./App.css";

// Create Language Context
export const LanguageContext = createContext();

function App() {
  const [language, setLanguage] = useState('en'); // 'en' for English, 'kn' for Kannada

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'kn' : 'en');
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage }}>
      <Router>
        <div className="app">
          <Sidebar />
          <div className="main-content">
            <Routes>
              <Route path="/" element={<Chatbot />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/weather" element={<WeatherReports />} />
              <Route path="/disease-detection" element={<DiseaseDetection />} />
              <Route path="/fertilization" element={<FertilizationRecommendation />} />
              <Route path="/market" element={<MarketPrices />} />
              <Route path="/schemes" element={<GovernmentSchemes />} />
              <Route path="/suggestions" element={<OfflineSuggestions />} />
            </Routes>
          </div>
        </div>
      </Router>
    </LanguageContext.Provider>
  );
}

export default App;