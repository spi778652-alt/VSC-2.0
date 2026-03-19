// frontend/src/components/WeatherReports.js
import React, { useState, useEffect, useContext } from 'react';
import { LanguageContext } from '../App';
import './WeatherReports.css';

const WeatherReports = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [suggestions, setSuggestions] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [city, setCity] = useState('');
  const [userLocation, setUserLocation] = useState(null);
  const [locationLoading, setLocationLoading] = useState(true);
  const { language } = useContext(LanguageContext);

  const WEATHER_API_KEY = '5359268d6ebd4009be2172149253110';

  const popularCities = [
    { name: 'Bangalore', country: 'IN', state: 'Karnataka' },
    { name: 'Mysore', country: 'IN', state: 'Karnataka' },
    { name: 'Hubli', country: 'IN', state: 'Karnataka' },
    { name: 'Belgaum', country: 'IN', state: 'Karnataka' },
    { name: 'Mumbai', country: 'IN', state: 'Maharashtra' },
    { name: 'Delhi', country: 'IN', state: 'Delhi' },
    { name: 'Chennai', country: 'IN', state: 'Tamil Nadu' },
    { name: 'Hyderabad', country: 'IN', state: 'Telangana' }
  ];

  // Get user's current location
  const getUserLocation = () => {
    setLocationLoading(true);
    
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          setUserLocation({ latitude, longitude });
          
          try {
            // Reverse geocoding to get city name from coordinates
            const response = await fetch(
              `https://api.weatherapi.com/v1/search.json?key=${WEATHER_API_KEY}&q=${latitude},${longitude}`
            );
            
            if (response.ok) {
              const locationData = await response.json();
              if (locationData && locationData.length > 0) {
                setCity(locationData[0].name);
                fetchWeatherData(locationData[0].name);
              } else {
                setCity('Bangalore');
                fetchWeatherData('Bangalore');
              }
            }
          } catch (error) {
            console.error('Location detection failed:', error);
            setCity('Bangalore');
            fetchWeatherData('Bangalore');
          }
          
          setLocationLoading(false);
        },
        (error) => {
          console.error('Geolocation error:', error);
          setCity('Bangalore');
          fetchWeatherData('Bangalore');
          setLocationLoading(false);
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 60000
        }
      );
    } else {
      setCity('Bangalore');
      fetchWeatherData('Bangalore');
      setLocationLoading(false);
    }
  };

  // AI-powered agricultural suggestion engine
  const generateAISuggestions = (weatherData, location) => {
    const current = weatherData.current;
    const forecast = weatherData.forecast;
    
    const temp = current.temp_c;
    const humidity = current.humidity;
    const weatherCondition = current.condition.text.toLowerCase();
    const windSpeed = current.wind_kph;
    const precip = current.precip_mm;
    const uvIndex = current.uv;
    
    const tomorrow = forecast.forecastday[1]?.day;
    const dayAfter = forecast.forecastday[2]?.day;
    
    const suggestions = [];
    const warnings = [];
    const immediateActions = [];
    const cropRecommendations = [];
    const soilManagement = [];

    // AI Decision Matrix based on multiple factors
    const conditions = {
      isHot: temp > 32,
      isCold: temp < 18,
      isVeryHot: temp > 38,
      isVeryCold: temp < 10,
      isHumid: humidity > 75,
      isDry: humidity < 40,
      isWindy: windSpeed > 15,
      isRainy: weatherCondition.includes('rain'),
      isHeavyRain: precip > 20,
      isSunny: weatherCondition.includes('sunny') || weatherCondition.includes('clear'),
      highUV: uvIndex > 8
    };

    // Temperature-based AI decisions
    if (conditions.isVeryHot) {
      immediateActions.push(language === 'en' 
        ? "🚨 CRITICAL: Implement emergency cooling measures - use shade nets and increase irrigation frequency to 2-3 times daily"
        : "🚨 ಕ್ರಿಟಿಕಲ್: ತುರ್ತು ತಂಪಾಗಿಸುವ ಕ್ರಮಗಳನ್ನು ಜಾರಿಗೊಳಿಸಿ - ನೆರಳು ಜಾಲರಗಳನ್ನು ಬಳಸಿ ಮತ್ತು ನೀರಾವರಿ ಆವರ್ತನವನ್ನು ದಿನಕ್ಕೆ 2-3 ಬಾರಿ ಹೆಚ್ಚಿಸಿ"
      );
      cropRecommendations.push(language === 'en' 
        ? "Switch to heat-tolerant varieties: Pearl millet, Sorghum, Cluster beans"
        : "ಉಷ್ಣತೆ-ಸಹಿಷ್ಣು ಜಾತಿಗಳಿಗೆ ಬದಲಾಯಿಸಿ: ಸಜ್ಜೆ, ಜೋಳ, ಹುರಳಿ ಕಾಳು"
      );
    } else if (conditions.isHot) {
      suggestions.push(language === 'en' 
        ? "🌡️ Heat management: Water plants early morning (5-7 AM) to reduce evaporation loss"
        : "🌡️ ಉಷ್ಣ ನಿರ್ವಹಣೆ: ಬಾಷ್ಪೀಕರಣ ನಷ್ಟವನ್ನು ಕಡಿಮೆ ಮಾಡಲು ಬೆಳಗಿನ ಜಾವ (5-7 AM) ಸಸ್ಯಗಳಿಗೆ ನೀರುಣಿಸಿ"
      );
    }

    if (conditions.isVeryCold) {
      warnings.push(language === 'en' 
        ? "❄️ FROST ALERT: Cover crops with polythene sheets overnight. Delay sowing of warm-season crops"
        : "❄️ ಹಿಮಸಾರಿ ಎಚ್ಚರಿಕೆ: ರಾತ್ರಿಯುದ್ದಕ್ಕೂ ಬೆಳೆಗಳನ್ನು ಪಾಲಿಥೀನ್ ಹಾಳೆಗಳಿಂದ ಮುಚ್ಚಿ. ಬೆಚ್ಚಗಿನ ಋತುವಿನ ಬೆಳೆಗಳ ಬಿತ್ತನೆಯನ್ನು ತಡಮಾಡಿ"
      );
    } else if (conditions.isCold) {
      suggestions.push(language === 'en' 
        ? "🧊 Cold protection: Use organic mulch to retain soil warmth. Ideal for Rabi crops"
        : "🧊 ಶೀತಲ ರಕ್ಷಣೆ: ಮಣ್ಣಿನ ಬೆಚ್ಚನೆಯನ್ನು ಉಳಿಸಿಕೊಳ್ಳಲು ಸಾವಯವ ಮಲ್ಚ್ ಬಳಸಿ. ರಬಿ ಬೆಳೆಗಳಿಗೆ ಆದರ್ಶ"
      );
    }

    // Humidity and disease prediction AI
    if (conditions.isHumid) {
      const diseaseRisk = conditions.isRainy ? 'HIGH' : 'MODERATE';
      warnings.push(language === 'en' 
        ? `🦠 ${diseaseRisk} DISEASE RISK: High humidity favors fungal diseases. Apply preventive Copper Oxychloride spray`
        : `🦠 ${diseaseRisk} ರೋಗದ ಅಪಾಯ: ಅಧಿಕ ಆರ್ದ್ರತೆಯು ಫಂಗಲ್ ರೋಗಗಳನ್ನು ಪ್ರೋತ್ಸಾಹಿಸುತ್ತದೆ. ನಿವಾರಕ ತಾಮ್ರ ಆಕ್ಸಿಕ್ಲೋರೈಡ್ ಸಿಂಪಡಣೆ ಅನ್ವಯಿಸಿ`
      );
    }

    if (conditions.isDry && conditions.isWindy) {
      soilManagement.push(language === 'en' 
        ? "💨 Wind erosion risk: Implement windbreaks with fast-growing trees. Use straw mulch to retain moisture"
        : "💨 ಗಾಳಿ ಅಪರದನ ಅಪಾಯ: ವೇಗವಾಗಿ ಬೆಳೆಯುವ ಮರಗಳೊಂದಿಗೆ ಗಾಳಿ ತಡೆಗಳನ್ನು ಜಾರಿಗೊಳಿಸಿ. ಈರ್ಷೆಯನ್ನು ಉಳಿಸಿಕೊಳ್ಳಲು ಒಣಹುಲ್ಲು ಮಲ್ಚ್ ಬಳಸಿ"
      );
    }

    // Rainfall AI decisions
    if (conditions.isHeavyRain) {
      immediateActions.push(language === 'en' 
        ? "🌧️ HEAVY RAIN PROTOCOL: Clear drainage channels. Harvest mature crops to prevent damage. Postpone fertilizer application"
        : "🌧️ ಭಾರೀ ಮಳೆ ಪ್ರೋಟೋಕಾಲ್: ಜಲನಿಕಾಸ ಕಾಲುವೆಗಳನ್ನು ಸ್ಪಷ್ಟಪಡಿಸಿ. ಹಾನಿಯನ್ನು ತಡೆಯಲು ಪಕ್ವವಾದ ಬೆಳೆಗಳನ್ನು ಕೊಯ್ಲು ಮಾಡಿ. ಎರಚಳಿ ಅನ್ವಯವನ್ನು ಮುಂದೂಡಿ"
      );
    } else if (conditions.isRainy) {
      suggestions.push(language === 'en' 
        ? "🌦️ Optimal rain conditions: Perfect for sowing and transplanting. Apply basal dose of fertilizers"
        : "🌦️ ಅತ್ಯುತ್ತಮ ಮಳೆ ಪರಿಸ್ಥಿತಿಗಳು: ಬಿತ್ತನೆ ಮತ್ತು ಸ್ಥಳಾಂತರಕ್ಕೆ ಪರಿಪೂರ್ಣ. ಎರಚಳಿಗಳ ಮೂಲ ಡೋಸ್ ಅನ್ನು ಅನ್ವಯಿಸಿ"
      );
    }

    // UV and sunlight management
    if (conditions.highUV && conditions.isSunny) {
      suggestions.push(language === 'en' 
        ? "☀️ High UV protection: Use 30-50% shade nets for delicate vegetables. Good for drying grains"
        : "☀️ ಅಧಿಕ UV ರಕ್ಷಣೆ: ಸೂಕ್ಷ್ಮ ತರಕಾರಿಗಳಿಗೆ 30-50% ನೆರಳು ಜಾಲರಗಳನ್ನು ಬಳಸಿ. ಧಾನ್ಯಗಳನ್ನು ಒಣಗಿಸಲು ಒಳ್ಳೆಯದು"
      );
    }

    // Forecast-based AI predictions
    if (tomorrow) {
      const tomorrowTemp = tomorrow.maxtemp_c;
      const tomorrowRain = tomorrow.daily_chance_of_rain;
      
      if (tomorrowRain > 70) {
        immediateActions.push(language === 'en' 
          ?`📅 TOMORROW: High rain chance (${tomorrowRain}%) - Complete field preparations today. Ideal for rice transplanting`
          : `📅 ನಾಳೆ: ಅಧಿಕ ಮಳೆ ಅವಕಾಶ (${tomorrowRain}%) - ಇಂದೇ ಜಮೀನು ತಯಾರಿ ಪೂರ್ಣಗೊಳಿಸಿ. ಬತ್ತ ಸ್ಥಳಾಂತರಕ್ಕೆ ಆದರ್ಶ`
        );
      }
      
      if (Math.abs(tomorrowTemp - temp) > 5) {
        warnings.push(language === 'en' 
          ?`📊 Temperature swing: ${temp}°C → ${tomorrowTemp}°C tomorrow. Protect sensitive crops from stress`
          : `📊 ತಾಪಮಾನ ಏರಿಳಿತ: ಇಂದು ${temp}°C → ನಾಳೆ ${tomorrowTemp}°C. ಸೂಕ್ಷ್ಮ ಬೆಳೆಗಳನ್ನು ಒತ್ತಡದಿಂದ ರಕ್ಷಿಸಿ`
        );
      }
    }

    // Seasonal crop recommendations based on current conditions
    const currentMonth = new Date().getMonth() + 1;
    let seasonalCrops = [];
    
    if (currentMonth >= 6 && currentMonth <= 10) { // Kharif season
      seasonalCrops = language === 'en' 
        ? ["Rice", "Maize", "Cotton", "Soybean", "Groundnut"]
        : ["ಬತ್ತ", "ಮೆಕ್ಕೆ ಜೋಳ", "ಹತ್ತಿ", "ಸೋಯಾಬೀನ್", "ನೆಲಕಡಲೆ"];
    } else if (currentMonth >= 11 || currentMonth <= 3) { // Rabi season
      seasonalCrops = language === 'en' 
        ? ["Wheat", "Barley", "Mustard", "Chickpea", "Potato"]
        : ["ಗೋಧಿ", "ಬಾರ್ಲಿ", "ಸಾಸಿವೆ", "ಕಡಲೆ", "ಆಲೂಗಡ್ಡೆ"];
    } else { // Summer season
      seasonalCrops = language === 'en' 
        ? ["Vegetables", "Fruits", "Pulses", "Oilseeds"]
        : ["ತರಕಾರಿಗಳು", "ಹಣ್ಣುಗಳು", "ಕಾಳುಗಳು", "ಎಣ್ಣೆಬೀಜಗಳು"];
    }

    // Soil moisture management AI
    if (conditions.isDry && !conditions.isRainy) {
      soilManagement.push(language === 'en' 
        ?"💧 Soil moisture critical: Implement drip irrigation. Add organic compost to improve water retention"
        : "💧 ಮಣ್ಣಿನ ಈರ್ಷೆ ಕ್ರಿಟಿಕಲ್: ಟಿಪ್ಪಣಿ ನೀರಾವರಿಯನ್ನು ಜಾರಿಗೊಳಿಸಿ. ನೀರಿನ ಧಾರಣವನ್ನು ಸುಧಾರಿಸಲು ಸಾವಯವ ಕಂಪೋಸ್ಟ್ ಸೇರಿಸಿ"
      );
    }

    return {
      immediateActions: immediateActions.slice(0, 3),
      suggestions: suggestions.slice(0, 5),
      warnings: warnings.slice(0, 3),
      cropRecommendations: [...seasonalCrops, ...cropRecommendations].slice(0, 6),
      soilManagement: soilManagement.slice(0, 3),
      riskAssessment: assessRiskLevel(conditions),
      current_conditions: {
        temperature: temp,
        humidity: humidity,
        weather: current.condition.text,
        wind_speed: windSpeed,
        precipitation: precip,
        uv_index: uvIndex,
        location: location,
        feels_like: current.feelslike_c
      }
    };
  };

  const assessRiskLevel = (conditions) => {
    let riskScore = 0;
    if (conditions.isVeryHot) riskScore += 3;
    if (conditions.isVeryCold) riskScore += 3;
    if (conditions.isHeavyRain) riskScore += 3;
    if (conditions.isWindy && conditions.isDry) riskScore += 2;
    if (conditions.isHumid && conditions.isRainy) riskScore += 2;
    
    if (riskScore >= 6) return { level: 'HIGH', color: '#ef4444' };
    if (riskScore >= 3) return { level: 'MODERATE', color: '#f59e0b' };
    return { level: 'LOW', color: '#10b981' };
  };

  const fetchWeatherData = async (cityName = city) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(
        `https://api.weatherapi.com/v1/forecast.json?key=${WEATHER_API_KEY}&q=${cityName}&days=3&aqi=no&alerts=yes`
      );
      
      if (!response.ok) {
        throw new Error(`Weather API error: ${response.status}`);
      }
      
      const data = await response.json();
      
      const processedData = {
        current: data.current,
        forecast: data.forecast,
        location: data.location,
        alerts: data.alerts
      };
      
      setWeatherData(processedData);
      
      // Generate AI-powered agricultural suggestions
      const aiSuggestions = generateAISuggestions(processedData, cityName);
      setSuggestions(aiSuggestions);
      
    } catch (err) {
      console.error('Weather API Error:', err);
      setError(language === 'en' 
        ? `Failed to fetch weather data: ${err.message}` 
        : `ಹವಾಮಾನ ದತ್ತಾಂಶ ಪಡೆಯುವಲ್ಲಿ ವಿಫಲ: ${err.message}`
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCitySelect = (selectedCity) => {
    setCity(selectedCity);
    fetchWeatherData(selectedCity);
  };

  const getWeatherIcon = (condition) => {
    const conditionLower = condition.toLowerCase();
    if (conditionLower.includes('sunny') || conditionLower.includes('clear')) return '☀️';
    if (conditionLower.includes('cloud')) return '☁️';
    if (conditionLower.includes('rain')) return '🌧️';
    if (conditionLower.includes('storm')) return '⛈️';
    if (conditionLower.includes('snow')) return '❄️';
    if (conditionLower.includes('fog') || conditionLower.includes('mist')) return '🌫️';
    return '🌤️';
  };

  useEffect(() => {
    getUserLocation();
  }, []);

  const translations = {
    en: {
      title: "AI Weather Intelligence",
      subtitle: "Smart agricultural recommendations based on real-time weather analysis",
      currentWeather: "Current Weather",
      immediateActions: "Immediate Actions",
      farmingSuggestions: "AI Recommendations",
      warnings: "Risk Alerts",
      cropSuggestions: "Recommended Crops",
      soilManagement: "Soil Management",
      riskLevel: "Risk Level",
      temperature: "Temperature",
      feelsLike: "Feels Like",
      humidity: "Humidity",
      weather: "Weather",
      windSpeed: "Wind Speed",
      precipitation: "Precipitation",
      uvIndex: "UV Index",
      selectCity: "Select Location",
      loading: "Analyzing weather patterns...",
      detectingLocation: "Detecting your location...",
      error: "Error fetching weather data",
      refresh: "Refresh Analysis",
      noData: "No weather data available",
      location: "Location",
      yourLocation: "Your Location",
      forecast: "3-Day Forecast"
    },
    kn: {
      title: "AI ಹವಾಮಾನ ಬುದ್ಧಿವಂತಿಕೆ",
      subtitle: "ನೈಜ-ಸಮಯದ ಹವಾಮಾನ ವಿಶ್ಲೇಷಣೆಯ ಆಧಾರದ ಮೇಲೆ ಸ್ಮಾರ್ಟ್ ಕೃಷಿ ಶಿಫಾರಸುಗಳು",
      currentWeather: "ಪ್ರಸ್ತುತ ಹವಾಮಾನ",
      immediateActions: "ತತ್ಕ್ಷಣದ ಕ್ರಮಗಳು",
      farmingSuggestions: "AI ಶಿಫಾರಸುಗಳು",
      warnings: "ಅಪಾಯ ಎಚ್ಚರಿಕೆಗಳು",
      cropSuggestions: "ಶಿಫಾರಸು ಮಾಡಿದ ಬೆಳೆಗಳು",
      soilManagement: "ಮಣ್ಣು ನಿರ್ವಹಣೆ",
      riskLevel: "ಅಪಾಯ ಮಟ್ಟ",
      temperature: "ತಾಪಮಾನ",
      feelsLike: "ಅನುಭವ ತಾಪಮಾನ",
      humidity: "ಆರ್ದ್ರತೆ",
      weather: "ಹವಾಮಾನ",
      windSpeed: "ಗಾಳಿಯ ವೇಗ",
      precipitation: "ಮಳೆ",
      uvIndex: "UV ಸೂಚ್ಯಂಕ",
      selectCity: "ಸ್ಥಳವನ್ನು ಆಯ್ಕೆಮಾಡಿ",
      loading: "ಹವಾಮಾನ ಮಾದರಿಗಳನ್ನು ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ...",
      detectingLocation: "ನಿಮ್ಮ ಸ್ಥಳವನ್ನು ಪತ್ತೆ ಮಾಡಲಾಗುತ್ತಿದೆ...",
      error: "ಹವಾಮಾನ ದತ್ತಾಂಶ ಪಡೆಯುವಲ್ಲಿ ದೋಷ",
      refresh: "ವಿಶ್ಲೇಷಣೆಯನ್ನು ರೀಫ್ರೆಶ್ ಮಾಡಿ",
      noData: "ಹವಾಮಾನ ದತ್ತಾಂಶ ಲಭ್ಯವಿಲ್ಲ",
      location: "ಸ್ಥಳ",
      yourLocation: "ನಿಮ್ಮ ಸ್ಥಳ",
      forecast: "3-ದಿನದ ಪೂರ್ವಾನುಮಾನ"
    }
  };

  const t = translations[language];

  return (
    <div className="weather-container">
      <div className="weather-header">
        <div className="header-icon">🤖</div>
        <div className="header-content">
          <h1>{t.title}</h1>
          <p>{t.subtitle}</p>
        </div>
      </div>

      {/* Location Detection */}
      {locationLoading && (
        <div className="location-loading card">
          <div className="loading-spinner"></div>
          <p>{t.detectingLocation}</p>
        </div>
      )}

      {/* City Selection */}
      {!locationLoading && (
        <div className="city-selection card">
          <h3>{t.selectCity}</h3>
          <div className="current-location">
            <span className="location-badge">📍 {t.yourLocation}: {city}</span>
          </div>
          <div className="city-buttons">
            {popularCities.map((cityObj, index) => (
              <button
                key={index}
                className={`city-btn ${city === cityObj.name ? 'active' : ''}`}
                onClick={() => handleCitySelect(cityObj.name)}
                disabled={loading}
              >
                {cityObj.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {loading && (
        <div className="loading-section">
          <div className="loading-spinner"></div>
          <p>{t.loading}</p>
        </div>
      )}

      {error && (
        <div className="error-section">
          <div className="error-icon">⚠️</div>
          <p>{error}</p>
          <button onClick={() => fetchWeatherData()} className="btn-primary">
            {t.refresh}
          </button>
        </div>
      )}

      {weatherData && suggestions && (
        <div className="weather-content">
          {/* Risk Assessment */}
          <div className="risk-assessment card" style={{borderLeft: `4px solid ${suggestions.riskAssessment.color}`}}>
            <h3>{t.riskLevel}</h3>
            <div className="risk-level">
              <span className="risk-badge" style={{background: suggestions.riskAssessment.color}}>
                {suggestions.riskAssessment.level}
              </span>
              <span className="risk-description">
                {suggestions.riskAssessment.level === 'HIGH' 
                  ? (language === 'en' ? 'Take immediate protective measures' : 'ತತ್ಕ್ಷಣದ ರಕ್ಷಣಾತ್ಮಕ ಕ್ರಮಗಳನ್ನು ತೆಗೆದುಕೊಳ್ಳಿ')
                  : suggestions.riskAssessment.level === 'MODERATE'
                  ? (language === 'en' ? 'Monitor conditions closely' : 'ಪರಿಸ್ಥಿತಿಗಳನ್ನು ಹತ್ತಿರದಿಂದ ಗಮನಿಸಿ')
                  : (language === 'en' ? 'Favorable conditions for farming' : 'ಕೃಷಿಗೆ ಅನುಕೂಲಕರ ಪರಿಸ್ಥಿತಿಗಳು')
                }
              </span>
            </div>
          </div>

          {/* Current Weather */}
          <div className="current-weather card">
            <h3>{t.currentWeather}</h3>
            <div className="weather-grid">
              <div className="weather-item">
                <div className="weather-icon">
                  {getWeatherIcon(suggestions.current_conditions.weather)}
                </div>
                <div className="weather-info">
                  <span className="weather-label">{t.weather}</span>
                  <span className="weather-value">
                    {suggestions.current_conditions.weather}
                  </span>
                </div>
              </div>
              
              <div className="weather-item">
                <div className="weather-icon">🌡️</div>
                <div className="weather-info">
                  <span className="weather-label">{t.temperature}</span>
                  <span className="weather-value">
                    {suggestions.current_conditions.temperature}°C
                  </span>
                </div>
              </div>
              
              <div className="weather-item">
                <div className="weather-icon">💧</div>
                <div className="weather-info">
                  <span className="weather-label">{t.humidity}</span>
                  <span className="weather-value">
                    {suggestions.current_conditions.humidity}%
                  </span>
                </div>
              </div>
              
              <div className="weather-item">
                <div className="weather-icon">💨</div>
                <div className="weather-info">
                  <span className="weather-label">{t.windSpeed}</span>
                  <span className="weather-value">
                    {suggestions.current_conditions.wind_speed} km/h
                  </span>
                </div>
              </div>

              <div className="weather-item">
                <div className="weather-icon">🌧️</div>
                <div className="weather-info">
                  <span className="weather-label">{t.precipitation}</span>
                  <span className="weather-value">
                    {suggestions.current_conditions.precipitation} mm
                  </span>
                </div>
              </div>

              <div className="weather-item">
                <div className="weather-icon">☀️</div>
                <div className="weather-info">
                  <span className="weather-label">{t.uvIndex}</span>
                  <span className="weather-value">
                    {suggestions.current_conditions.uv_index}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Immediate Actions */}
          {suggestions.immediateActions.length > 0 && (
            <div className="immediate-actions card">
              <h3>🚨 {t.immediateActions}</h3>
              <div className="actions-list">
                {suggestions.immediateActions.map((action, index) => (
                  <div key={index} className="action-item urgent">
                    <div className="action-icon">⚡</div>
                    <span className="action-text">{action}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* AI Recommendations */}
          {suggestions.suggestions.length > 0 && (
            <div className="suggestions-section card">
              <h3>🤖 {t.farmingSuggestions}</h3>
              <div className="suggestions-list">
                {suggestions.suggestions.map((suggestion, index) => (
                  <div key={index} className="suggestion-item">
                    <div className="suggestion-icon">💡</div>
                    <span className="suggestion-text">{suggestion}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Warnings */}
          {suggestions.warnings.length > 0 && (
            <div className="warnings-section card">
              <h3>⚠️ {t.warnings}</h3>
              <div className="warnings-list">
                {suggestions.warnings.map((warning, index) => (
                  <div key={index} className="warning-item">
                    <div className="warning-icon">🚩</div>
                    <span className="warning-text">{warning}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Crop Recommendations */}
          {suggestions.cropRecommendations.length > 0 && (
            <div className="crops-section card">
              <h3>🌱 {t.cropSuggestions}</h3>
              <div className="crops-grid">
                {suggestions.cropRecommendations.map((crop, index) => (
                  <div key={index} className="crop-item">
                    <span className="crop-icon">🌾</span>
                    <span className="crop-name">{crop}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Soil Management */}
          {suggestions.soilManagement.length > 0 && (
            <div className="soil-section card">
              <h3>🌍 {t.soilManagement}</h3>
              <div className="soil-list">
                {suggestions.soilManagement.map((tip, index) => (
                  <div key={index} className="soil-item">
                    <div className="soil-icon">🪴</div>
                    <span className="soil-text">{tip}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Refresh Button */}
          <div className="refresh-section">
            <button onClick={() => fetchWeatherData()} className="btn-primary refresh-btn">
              🔄 {t.refresh}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default WeatherReports;