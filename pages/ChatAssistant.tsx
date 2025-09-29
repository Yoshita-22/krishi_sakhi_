import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Translation, FarmerProfile, ChatMessage, Language, ActivityLog, Weather } from '../types';
import { getAIResponse, checkForActivityLog } from '../services/geminiService';
import { getWeatherByLocation } from '../services/weatherService';

// Speech Recognition setup
const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
const recognition = SpeechRecognition ? new SpeechRecognition() : null;
if (recognition) {
  recognition.continuous = false;
  recognition.interimResults = true;
  recognition.lang = 'en-US';
}

interface ChatAssistantProps {
  t: Translation;
  profile: FarmerProfile;
  onAddActivity: (activityData: Omit<ActivityLog, 'id'>) => void;
  language: Language;
}

const ChatAssistant: React.FC<ChatAssistantProps> = ({ t, profile, onAddActivity, language }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [weather, setWeather] = useState<Weather | null>(null);
  const [weatherError, setWeatherError] = useState<string | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [isSpeechEnabled, setIsSpeechEnabled] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const speakText = useCallback((text: string) => {
    if (!isSpeechEnabled || !window.speechSynthesis) return;
    window.speechSynthesis.cancel(); // Stop any previous speech
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    window.speechSynthesis.speak(utterance);
  }, [isSpeechEnabled]);

  const fetchWeather = useCallback(async () => {
    try {
        const weatherData = await getWeatherByLocation(profile.location);
        setWeather(weatherData);
        setWeatherError(null);
    } catch (error) {
        console.error("Failed to fetch weather:", error);
        setWeather(null);
        setWeatherError(t.weatherError);
    }
  }, [profile.location, t.weatherError]);

  useEffect(() => {
    fetchWeather();
    const welcomeText = `${t.welcome}, ${profile.name}! ${t.chatPlaceholder}`;
    const welcomeMessage: ChatMessage = { 
        role: 'model', 
        parts: [{ text: welcomeText }] 
    };
    setMessages([welcomeMessage]);
    speakText(welcomeText);
    // Cleanup speech synthesis on component unmount
    return () => {
        if(window.speechSynthesis) window.speechSynthesis.cancel();
    }
  }, [profile, t.welcome, t.chatPlaceholder, language, fetchWeather, speakText]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSend = useCallback(async () => {
    if (input.trim() === '' || isLoading) return;

    const userMessage: ChatMessage = { role: 'user', parts: [{ text: input }] };
    const newMessages = [...messages, userMessage];
    
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);

    await fetchWeather();
    
    const [aiResponseText, loggedActivity] = await Promise.all([
        getAIResponse(newMessages, profile, weather, language),
        checkForActivityLog(input)
    ]);

    if (loggedActivity) {
      onAddActivity({
        date: new Date().toISOString().split('T')[0],
        description: loggedActivity,
        type: 'AI Log'
      });
    }

    const aiMessage: ChatMessage = { role: 'model', parts: [{ text: aiResponseText }] };
    setMessages(prev => [...prev, aiMessage]);
    setIsLoading(false);
    speakText(aiResponseText);
  }, [input, isLoading, messages, profile, weather, language, onAddActivity, fetchWeather, speakText]);

  const handleListen = () => {
    if (!recognition) return;
    if (isListening) {
      recognition.stop();
      setIsListening(false);
    } else {
      recognition.start();
      setIsListening(true);
    }
  };

  useEffect(() => {
    if (!recognition) return;

    recognition.onresult = (event: any) => {
      let interimTranscript = '';
      let finalTranscript = '';
      for (let i = event.resultIndex; i < event.results.length; ++i) {
        if (event.results[i].isFinal) {
          finalTranscript += event.results[i][0].transcript;
        } else {
          interimTranscript += event.results[i][0].transcript;
        }
      }
      setInput(finalTranscript + interimTranscript);
    };
    
    recognition.onend = () => {
      setIsListening(false);
    };
    
    recognition.onerror = (event: any) => {
      console.error("Speech recognition error", event.error);
      setIsListening(false);
    };

    return () => {
      recognition.onresult = null;
      recognition.onend = null;
      recognition.onerror = null;
    }
  }, []);

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] bg-white rounded-xl shadow-lg">
      <div className="p-4 border-b flex justify-between items-center">
        <h2 className="text-xl font-bold text-green-800">{t.chatWithAssistant}</h2>
        <div className="flex items-center space-x-4">
          <button onClick={() => setIsSpeechEnabled(prev => !prev)} title={isSpeechEnabled ? t.muteAssistant : t.unmuteAssistant} className="text-gray-500 hover:text-green-600">
              <i className={`fa-solid ${isSpeechEnabled ? 'fa-volume-high' : 'fa-volume-xmark'} text-xl`}></i>
          </button>
          <div className="text-right text-xs text-gray-500">
              {weather ? (
                  <div className="flex items-center space-x-2">
                      <img src={`https://openweathermap.org/img/wn/${weather.icon}.png`} alt={weather.description} className="w-8 h-8"/>
                      <div>
                          <p className="font-semibold">{Math.round(weather.temp)}°C, {profile.location}</p>
                          <p className="capitalize">{weather.description}</p>
                      </div>
                  </div>
              ) : (
                  <p className="text-red-500">{weatherError || t.currentWeather + "..."}</p>
              )}
          </div>
        </div>
      </div>
      <div className="flex-grow p-4 overflow-y-auto bg-green-50/50 space-y-4">
        {messages.map((msg, index) => (
          <div key={index} className={`flex items-end gap-2 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            {msg.role === 'model' && <i className="fa-solid fa-robot text-2xl text-green-600 mb-2"></i>}
            <div className={`group relative max-w-xs md:max-w-md p-3 rounded-2xl ${msg.role === 'user' ? 'bg-green-600 text-white rounded-br-none' : 'bg-gray-200 text-gray-800 rounded-bl-none'}`}>
              <p className="text-sm whitespace-pre-wrap">{msg.parts[0].text}</p>
              {msg.role === 'model' && (
                <button onClick={() => speakText(msg.parts[0].text)} className="absolute -top-2 -right-2 bg-white rounded-full p-1 shadow opacity-0 group-hover:opacity-100 transition-opacity">
                  <i className="fa-solid fa-volume-high text-green-600 text-xs"></i>
                </button>
              )}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex items-end gap-2 justify-start">
             <i className="fa-solid fa-robot text-2xl text-green-600 mb-2"></i>
             <div className="bg-gray-200 text-gray-800 rounded-2xl p-3 rounded-bl-none">
                <div className="flex items-center space-x-1">
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse delay-75"></span>
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse delay-150"></span>
                </div>
             </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      <div className="p-4 border-t bg-white">
        <div className="flex items-center space-x-2">
          <input
            type="text"
            value={isListening ? t.listening : input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder={t.chatPlaceholder}
            className="flex-grow p-3 border rounded-full focus:outline-none focus:ring-2 focus:ring-green-500"
            disabled={isLoading || isListening}
          />
           {recognition && (
              <button
                onClick={handleListen}
                className={`text-white rounded-full w-12 h-12 flex items-center justify-center transition-colors ${isListening ? 'bg-red-500 animate-pulse' : 'bg-blue-500 hover:bg-blue-600'}`}
              >
                  <i className="fa-solid fa-microphone"></i>
              </button>
           )}
           <button 
                onClick={handleSend} 
                disabled={isLoading || !input.trim()}
                className="bg-green-600 text-white rounded-full w-12 h-12 flex items-center justify-center hover:bg-green-700 disabled:bg-gray-400 transition-colors">
               <i className="fa-solid fa-paper-plane"></i>
           </button>
        </div>
      </div>
    </div>
  );
};

export default ChatAssistant;