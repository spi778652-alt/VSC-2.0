// frontend/src/components/Chatbot.js
import React, { useState, useRef, useEffect, useContext } from 'react';
import { LanguageContext } from '../App';
import './Chatbot.css';

const Chatbot = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm your Agri Assistant. I can help with crop advice, weather updates, disease detection, market prices, and government schemes. How can I assist you today?",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const { language } = useContext(LanguageContext);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const quickReplies = language === 'en' ? [
    "Crop suggestions for this season",
    "Current weather forecast",
    "How to detect plant diseases?",
    "Latest market prices",
    "Government schemes for farmers",
    "Pest control methods",
    "Fertilization advice"
  ] : [
    "ಈ ಋತುವಿಗೆ ಬೆಳೆ ಸಲಹೆಗಳು",
    "ಪ್ರಸ್ತುತ ಹವಾಮಾನ ಪೂರ್ವಾನುಮಾನ",
    "ಸಸ್ಯ ರೋಗಗಳನ್ನು ಹೇಗೆ ಪತ್ತೆ ಹಚ್ಚುವುದು?",
    "ಇತ್ತೀಚಿನ ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳು",
    "ರೈತರಿಗೆ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು",
    "ಕೀಟ ನಿಯಂತ್ರಣ ವಿಧಾನಗಳು",
    "ಎರಚಳಿ ಸಲಹೆ"
  ];

  const botResponses = {
    "crop suggestions": language === 'en' 
      ? "Based on your location and current season, I recommend: Rice, Maize, and Vegetables. Consider soil testing for precise recommendations."
      : "ನಿಮ್ಮ ಸ್ಥಳ ಮತ್ತು ಪ್ರಸ್ತುತ ಋತುವಿನ ಆಧಾರದ ಮೇಲೆ, ನಾನು ಶಿಫಾರಸು ಮಾಡುತ್ತೇನೆ: ಬತ್ತ, ಮೆಕ್ಕೆ ಜೋಳ ಮತ್ತು ತರಕಾರಿಗಳು. ನಿಖರವಾದ ಶಿಫಾರಸುಗಳಿಗೆ ಮಣ್ಣು ಪರೀಕ್ಷೆಯನ್ನು ಪರಿಗಣಿಸಿ.",
    "weather": language === 'en'
      ? "Today's weather: Sunny, 28°C. Perfect for farming activities. No rain expected for next 3 days."
      : "ಇಂದಿನ ಹವಾಮಾನ: ಬಿಸಿಲು, 28°C. ಕೃಷಿ ಚಟುವಟಿಕೆಗಳಿಗೆ ಪರಿಪೂರ್ಣ. ಮುಂದಿನ 3 ದಿನಗಳಲ್ಲಿ ಮಳೆ预期 ಇಲ್ಲ.",
    "disease detection": language === 'en'
      ? "You can upload plant images in the Disease Detection section. Our AI will analyze and suggest treatments."
      : "ರೋಗ ಪತ್ತೆ ವಿಭಾಗದಲ್ಲಿ ನೀವು ಸಸ್ಯ ಚಿತ್ರಗಳನ್ನು ಅಪ್ಲೋಡ್ ಮಾಡಬಹುದು. ನಮ್ಮ AI ವಿಶ್ಲೇಷಿಸಿ ಚಿಕಿತ್ಸೆಗಳನ್ನು ಸೂಚಿಸುತ್ತದೆ.",
    "market prices": language === 'en'
      ? "Current rates: Wheat ₹2100/qtl, Rice ₹2800/qtl, Tomato ₹40/kg. Check Market section for detailed analysis."
      : "ಪ್ರಸ್ತುತ ದರಗಳು: ಗೋಧಿ ₹2100/ಕ್ವಿಂಟಲ್, ಬತ್ತ ₹2800/ಕ್ವಿಂಟಲ್, ಟೊಮ್ಯಾಟೊ ₹40/ಕೆಜಿ. ವಿವರವಾದ ವಿಶ್ಲೇಷಣೆಗೆ ಮಾರುಕಟ್ಟೆ ವಿಭಾಗವನ್ನು ಪರಿಶೀಲಿಸಿ.",
    "government schemes": language === 'en'
      ? "Available schemes: PM-KISAN, Soil Health Card, Crop Insurance. Visit Govt Schemes section for details."
      : "ಲಭ್ಯವಿರುವ ಯೋಜನೆಗಳು: ಪಿಎಂ-ಕಿಸಾನ್, ಮಣ್ಣು ಆರೋಗ್ಯ ಕಾರ್ಡ್, ಬೆಳೆ ವಿಮೆ. ವಿವರಗಳಿಗೆ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳ ವಿಭಾಗಕ್ಕೆ ಭೇಟಿ ನೀಡಿ.",
    "pest control": language === 'en'
      ? "For organic pest control: Use Neem oil spray, introduce beneficial insects, practice crop rotation."
      : "ಸಾವಯವ ಕೀಟ ನಿಯಂತ್ರಣಕ್ಕೆ: ನೀಮ್ ತೈಲ ಸಿಂಪಡಣೆ ಬಳಸಿ, ಪ್ರಯೋಜನಕಾರಿ ಕೀಟಗಳನ್ನು ಪರಿಚಯಿಸಿ, ಬೆಳೆ ತಿರುಗುವುದನ್ನು ಅಭ್ಯಾಸ ಮಾಡಿ.",
    "fertilization": language === 'en'
      ? "For fertilization advice, visit the Fertilization section. We provide soil-specific recommendations."
      : "ಎರಚಳಿ ಸಲಹೆಗಾಗಿ, ಎರಚಳಿ ವಿಭಾಗಕ್ಕೆ ಭೇಟಿ ನೀಡಿ. ನಾವು ಮಣ್ಣು-ನಿರ್ದಿಷ್ಟ ಶಿಫಾರಸುಗಳನ್ನು ಒದಗಿಸುತ್ತೇವೆ."
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage = {
      id: Date.now(),
      text: inputMessage,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate bot response
    setTimeout(() => {
      const userText = inputMessage.toLowerCase();
      let botResponse = language === 'en' 
        ? "I can help you with that! Please check the relevant section for detailed information."
        : "ನಾನು ನಿಮಗೆ ಅದರಲ್ಲಿ ಸಹಾಯ ಮಾಡಬಲ್ಲೆ! ವಿವರವಾದ ಮಾಹಿತಿಗಾಗಿ ಸಂಬಂಧಿತ ವಿಭಾಗವನ್ನು ಪರಿಶೀಲಿಸಿ.";

      for (const [key, response] of Object.entries(botResponses)) {
        if (userText.includes(key)) {
          botResponse = response;
          break;
        }
      }

      const botMessage = {
        id: Date.now() + 1,
        text: botResponse,
        sender: 'bot',
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const handleQuickReply = (reply) => {
    setInputMessage(reply);
  };

  return (
    <div className="chatbot-container">
      <div className="chatbot-header">
        <div className="header-content">
          <div className="header-icon">🌾</div>
          <div className="header-text">
            <h1>{language === 'en' ? 'Onstopagri Assistant' : 'ಆನ್‌ಸ್ಟಾಪ್‌ಏಗ್ರಿ ಸಹಾಯಕ'}</h1>
            <p>{language === 'en' ? 'Your AI-powered farming companion' : 'ನಿಮ್ಮ AI-ಶಕ್ತಿಯ ಕೃಷಿ ಸಂಗಾತಿ'}</p>
          </div>
        </div>
        <div className="header-stats">
          <div className="stat-item">
            <span className="stat-number">24/7</span>
            <span className="stat-label">{language === 'en' ? 'Support' : 'ಬೆಂಬಲ'}</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">AI</span>
            <span className="stat-label">{language === 'en' ? 'Powered' : 'ಶಕ್ತಿಯುತ'}</span>
          </div>
        </div>
      </div>

      <div className="chatbot-messages">
        {messages.map((message) => (
          <div key={message.id} className={`message ${message.sender}`}>
            <div className="message-content">
              <div className="message-text">{message.text}</div>
              <div className="message-time">
                {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          </div>
        ))}
        
        {isTyping && (
          <div className="message bot">
            <div className="message-content">
              <div className="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      <div className="quick-replies">
        {quickReplies.map((reply, index) => (
          <button
            key={index}
            className="quick-reply"
            onClick={() => handleQuickReply(reply)}
          >
            {reply}
          </button>
        ))}
      </div>

      <div className="chatbot-input">
        <input
          type="text"
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
          placeholder={language === 'en' 
            ? "Ask about crops, weather, diseases, market prices..." 
            : "ಬೆಳೆಗಳು, ಹವಾಮಾನ, ರೋಗಗಳು, ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳ ಬಗ್ಗೆ ಕೇಳಿ..."}
          className="message-input"
        />
        <button onClick={handleSendMessage} className="send-button">
          <span>{language === 'en' ? 'Send' : 'ಕಳುಹಿಸಿ'}</span>
          <div className="send-icon">➤</div>
        </button>
      </div>
    </div>
  );
};

export default Chatbot;