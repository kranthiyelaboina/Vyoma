import React, { useState, useEffect, useRef } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import GridBackground from '../components/GridBackground';
import { GoogleGenerativeAI } from '@google/generative-ai';

const AITherapy = () => {
  const [mode, setMode] = useState('voice'); 
  const [isFlipping, setIsFlipping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [conversation, setConversation] = useState([
    { role: 'ai', text: 'Hello! I\'m Vyoma, your AI therapy companion. I\'m here to listen and support you. How are you feeling today?' }
  ]);
  const [backendStatus, setBackendStatus] = useState('checking');
  const [isInitialGreetingSpoken, setIsInitialGreetingSpoken] = useState(false);
  
  const recognitionRef = useRef(null);
  const messagesEndRef = useRef(null);
  const audioRef = useRef(null);
  const isSpeakingRef = useRef(false);

  const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000';

  // Check backend health on mount
  useEffect(() => {
    checkBackendHealth();
    
    // Load voices for Web Speech API
    if ('speechSynthesis' in window) {
      const loadVoices = () => {
        window.speechSynthesis.getVoices();
      };
      loadVoices();
      if (speechSynthesis.onvoiceschanged !== undefined) {
        speechSynthesis.onvoiceschanged = loadVoices;
      }
    }
  }, []);

  // Handle initial greeting with user interaction
  useEffect(() => {
    const handleFirstInteraction = () => {
      if (!isInitialGreetingSpoken && mode === 'voice' && backendStatus === 'connected') {
        setTimeout(() => {
          speakText(conversation[0].text);
          setIsInitialGreetingSpoken(true);
        }, 500);
        document.removeEventListener('click', handleFirstInteraction);
      }
    };
    
    if (backendStatus === 'connected') {
      document.addEventListener('click', handleFirstInteraction);
    }
    
    return () => document.removeEventListener('click', handleFirstInteraction);
  }, [backendStatus, isInitialGreetingSpoken, mode]);

  const checkBackendHealth = async () => {
    try {
      console.log(`Checking TTS backend: ${BACKEND_URL}/api/tts/health`);
      const response = await fetch(`${BACKEND_URL}/api/tts/health`);
      
      if (response.ok) {
        const data = await response.json();
        setBackendStatus('connected');
        console.log('✅ TTS Backend connected:', data);
      } else {
        console.warn('❌ Backend error response');
        setBackendStatus('error');
      }
    } catch (error) {
      console.warn('⚠️ TTS Backend offline, using Web Speech API fallback');
      console.error('Connection error:', error);
      setBackendStatus('offline');
    }
  };

  // Speech Recognition Setup
  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      recognition.onresult = (event) => {
        const current = event.resultIndex;
        const transcript = event.results[current][0].transcript;
        setTranscript(transcript);

        if (event.results[current].isFinal) {
          handleUserMessage(transcript);
          setTranscript('');
        }
      };

      recognition.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
      };

      recognition.onend = () => {
        if (isListening) {
          try {
            recognition.start();
          } catch (e) {
            console.log('Recognition restart failed');
          }
        }
      };

      recognitionRef.current = recognition;
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      stopSpeaking();
    };
  }, [isListening]);

  // Auto-scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [conversation]);

  // ===== TEXT-TO-SPEECH FUNCTIONS =====

  // Web Speech API Fallback (improved for less robotic sound)
  const speakWithWebAPI = (text) => {
    return new Promise((resolve, reject) => {
      if (!('speechSynthesis' in window)) {
        reject(new Error('Speech Synthesis not supported'));
        return;
      }

      window.speechSynthesis.cancel();
      
      setTimeout(() => {
        const utterance = new SpeechSynthesisUtterance(text);
        
        // Optimized settings for natural-sounding speech
        utterance.rate = 0.92; // Slightly slower for natural pace
        utterance.pitch = 1.0; // Natural pitch
        utterance.volume = 1.0;
        utterance.lang = 'en-US';
        
        // Select best available voice
        const voices = window.speechSynthesis.getVoices();
        const preferredVoiceNames = [
          'Google US English',
          'Microsoft Zira',
          'Samantha',
          'Karen',
          'Moira'
        ];
        
        let selectedVoice = null;
        for (const voiceName of preferredVoiceNames) {
          selectedVoice = voices.find(voice => 
            voice.name.includes(voiceName) && voice.lang.startsWith('en')
          );
          if (selectedVoice) break;
        }
        
        if (!selectedVoice) {
          selectedVoice = voices.find(voice => 
            voice.lang.startsWith('en') && voice.name.includes('Female')
          );
        }
        
        if (selectedVoice) {
          utterance.voice = selectedVoice;
          console.log('Using voice:', selectedVoice.name);
        }

        utterance.onstart = () => {
          setIsSpeaking(true);
          isSpeakingRef.current = true;
        };
        
        utterance.onend = () => {
          setIsSpeaking(false);
          isSpeakingRef.current = false;
          resolve();
        };
        
        utterance.onerror = (e) => {
          console.error('Speech error:', e);
          setIsSpeaking(false);
          isSpeakingRef.current = false;
          if (e.error === 'interrupted' || e.error === 'canceled') {
            resolve();
          } else {
            reject(e);
          }
        };

        window.speechSynthesis.speak(utterance);
      }, 100);
    });
  };

  // Google Cloud TTS (High Quality, Natural Voice)
  const speakWithGoogleTTS = async (text) => {
    try {
      setIsSpeaking(true);
      isSpeakingRef.current = true;
      
      console.log(`🎙️  Calling TTS API for: "${text.substring(0, 50)}..."`);
      
      const response = await fetch(`${BACKEND_URL}/api/tts/synthesize`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          text,
          voiceConfig: {
            languageCode: 'en-US',
            voiceName: 'en-US-Neural2-F', // Most natural female voice
            gender: 'FEMALE',
            pitch: 0, // Natural pitch
            speakingRate: 0.92, // Slightly slower for warmth and clarity
            volumeGainDb: 0
          }
        })
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`TTS API error: ${response.status} - ${errorText}`);
      }

      const audioBlob = await response.blob();
      console.log(`✅ Received audio: ${audioBlob.size} bytes`);
      
      const audioUrl = URL.createObjectURL(audioBlob);
      const audio = new Audio(audioUrl);
      audioRef.current = audio;
      
      // Higher quality audio settings
      audio.preservesPitch = true;
      audio.mozPreservesPitch = true;
      audio.webkitPreservesPitch = true;
      
      audio.onended = () => {
        setIsSpeaking(false);
        isSpeakingRef.current = false;
        URL.revokeObjectURL(audioUrl);
        console.log('✅ Audio playback completed');
      };
      
      audio.onerror = (e) => {
        setIsSpeaking(false);
        isSpeakingRef.current = false;
        console.error('❌ Audio playback error:', e);
      };
      
      await audio.play();
      console.log('▶️  Audio playback started');
      
    } catch (error) {
      console.error('❌ Google TTS error:', error);
      setIsSpeaking(false);
      isSpeakingRef.current = false;
      
      // Fallback to Web Speech API
      console.log('⚠️  Falling back to Web Speech API');
      setBackendStatus('offline');
      await speakWithWebAPI(text);
    }
  };

  // Main TTS function
  const speakText = async (text) => {
    if (!text || mode !== 'voice') return;
    
    if (isSpeakingRef.current) {
      console.log('Already speaking, skipping...');
      return;
    }
    
    try {
      if (backendStatus === 'connected') {
        await speakWithGoogleTTS(text);
      } else {
        await speakWithWebAPI(text);
      }
    } catch (error) {
      console.error('TTS error:', error);
      setIsSpeaking(false);
      isSpeakingRef.current = false;
    }
  };

  const stopSpeaking = () => {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setIsSpeaking(false);
    isSpeakingRef.current = false;
  };

  const handleModeSwitch = () => {
    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
    }
    stopSpeaking();
    setIsFlipping(true);
    setTimeout(() => {
      setMode(mode === 'voice' ? 'chat' : 'voice');
      setIsFlipping(false);
    }, 300);
  };

  const toggleListening = () => {
    if (!recognitionRef.current) {
      alert('Speech recognition not supported. Please use Chrome or Edge.');
      return;
    }

    if (!isListening) {
      stopSpeaking();
    }

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      try {
        recognitionRef.current.start();
        setIsListening(true);
      } catch (error) {
        console.error('Error starting recognition:', error);
      }
    }
  };

  const handleUserMessage = async (message) => {
    if (!message.trim()) return;
    
    stopSpeaking();
    
    const newConversation = [...conversation, { role: 'user', text: message }];
    setConversation(newConversation);

    try {
      const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);
      const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash-exp" });

      const systemInstruction = `You are Vyoma, an empathetic AI therapist who speaks warmly and supportively like a caring friend. Always be sympathetic, offer comfort, and help users feel heard and understood. Never use special formatting, markdown, asterisks, or special characters. Reply in plain conversational text only. Keep responses under 100 words and focus on being supportive, validating emotions, and offering gentle guidance.`;
      
      const conversationHistory = newConversation
        .slice(-6)
        .map(msg => `${msg.role === 'user' ? 'User' : 'Vyoma'}: ${msg.text}`)
        .join('\n');
      
      const prompt = `${systemInstruction}\n\nConversation:\n${conversationHistory}\n\nVyoma (respond warmly and supportively):`;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      let rawText = response.text();

      const sanitize = (s) => {
        if (!s) return '';
        let out = s.replace(/[\*`_~>#\[\]]+/g, '');
        out = out.replace(/\s+/g, ' ').trim();
        const words = out.split(' ');
        if (words.length > 100) {
          out = words.slice(0, 100).join(' ') + '...';
        }
        return out;
      };

      const aiResponse = sanitize(rawText) || "I'm here for you. Please tell me more about what you're feeling.";
      setConversation(prev => [...prev, { role: 'ai', text: aiResponse }]);

      if (mode === 'voice') {
        setTimeout(() => {
          speakText(aiResponse);
        }, 500);
      }
    } catch (err) {
      console.error('Error calling Gemini:', err);
      const fallback = "I'm having a little trouble right now, but I'm here for you. Tell me more about what's going on.";
      setConversation(prev => [...prev, { role: 'ai', text: fallback }]);
      
      if (mode === 'voice') {
        setTimeout(() => speakText(fallback), 500);
      }
    }
  };

  const handleTextSubmit = (e) => {
    e.preventDefault();
    if (transcript.trim()) {
      handleUserMessage(transcript);
      setTranscript('');
    }
  };

  return (
    <GridBackground className="min-h-screen">
      <Navbar transparent={true} />

      <div className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              <span className="gradient-text">AI Therapy</span> Companion
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-8">
              Experience compassionate AI therapy through voice or text. I'm here to listen, understand, and support you.
            </p>

            {/* Backend Status */}
            <div className="mb-4 flex justify-center items-center space-x-2">
              <div className={`w-3 h-3 rounded-full ${
                backendStatus === 'connected' ? 'bg-green-500 animate-pulse' :
                backendStatus === 'offline' ? 'bg-yellow-500' :
                backendStatus === 'error' ? 'bg-red-500' : 'bg-gray-500'
              }`} />
              <span className="text-sm text-gray-400">
                {backendStatus === 'connected' ? '🎙️ Premium Voice Active (Google Neural2)' :
                 backendStatus === 'offline' ? '🔊 Using Browser Voice' :
                 backendStatus === 'error' ? '⚠️ Voice Error' : 'Checking Voice...'}
              </span>
              {backendStatus !== 'connected' && backendStatus !== 'checking' && (
                <button
                  onClick={checkBackendHealth}
                  className="ml-2 text-xs text-vyoma-green hover:underline"
                >
                  Retry
                </button>
              )}
            </div>

            {/* Mode Toggle */}
            <div className="inline-flex items-center glass rounded-full p-2">
              <button
                onClick={handleModeSwitch}
                disabled={isFlipping}
                className={`px-8 py-3 rounded-full font-semibold transition-all duration-300 ${
                  mode === 'voice'
                    ? 'bg-gradient-to-r from-vyoma-purple to-vyoma-pink text-white'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <span className="flex items-center space-x-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                  </svg>
                  <span>Voice Therapy</span>
                </span>
              </button>
              <button
                onClick={handleModeSwitch}
                disabled={isFlipping}
                className={`px-8 py-3 rounded-full font-semibold transition-all duration-300 ${
                  mode === 'chat'
                    ? 'bg-gradient-to-r from-vyoma-green to-vyoma-blue text-black'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <span className="flex items-center space-x-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                  <span>Chat Therapy</span>
                </span>
              </button>
            </div>
          </div>

          {/* Therapy Interface */}
          <div className="max-w-5xl mx-auto">
            <div
              className={`relative transition-all duration-700 ${
                isFlipping ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
              }`}
            >
              {mode === 'voice' && (
                <div className="glass rounded-3xl p-12 backdrop-blur-2xl border border-white/10 shadow-2xl">
                  <div className="relative h-96 flex items-center justify-center mb-8">
                    {/* Animated circles */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      {[...Array(5)].map((_, i) => (
                        <div
                          key={i}
                          className={`absolute rounded-full border-2 transition-all duration-1000 ${
                            isListening
                              ? 'border-vyoma-green animate-ping'
                              : isSpeaking
                              ? 'border-vyoma-blue animate-pulse'
                              : 'border-vyoma-purple/30'
                          }`}
                          style={{
                            width: `${120 + i * 60}px`,
                            height: `${120 + i * 60}px`,
                            animationDelay: `${i * 0.2}s`,
                            opacity: (isListening || isSpeaking) ? 0.3 - i * 0.05 : 0.2
                          }}
                        />
                      ))}
                    </div>

                    {/* Microphone button */}
                    <button
                      onClick={toggleListening}
                      disabled={isSpeaking}
                      className={`relative z-10 w-32 h-32 rounded-full flex items-center justify-center transition-all duration-300 ${
                        isListening ? 'scale-110' : 'hover:scale-105'
                      } ${isSpeaking ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                      {isListening && (
                        <>
                          <div className="absolute inset-0 rounded-full bg-vyoma-green/30 animate-ping" />
                          <div className="absolute inset-0 rounded-full bg-vyoma-green/20 animate-pulse" />
                        </>
                      )}
                      
                      {isSpeaking && (
                        <div className="absolute inset-0 rounded-full bg-vyoma-blue/30 animate-pulse" />
                      )}
                      
                      <div className={`relative w-full h-full rounded-full flex items-center justify-center transition-all duration-300 ${
                        isListening
                          ? 'bg-vyoma-green shadow-xl shadow-vyoma-green/50'
                          : isSpeaking
                          ? 'bg-vyoma-blue shadow-xl shadow-vyoma-blue/50'
                          : 'glass shadow-xl hover:bg-white/10'
                      }`}>
                        {isListening ? (
                          <div className="flex flex-col items-center justify-center">
                            <div className="flex items-end space-x-1 mb-1">
                              {[...Array(4)].map((_, i) => (
                                <div
                                  key={i}
                                  className="w-1 bg-black rounded-full animate-wave"
                                  style={{
                                    height: `${16 + (i % 2) * 8}px`,
                                    animationDelay: `${i * 0.15}s`
                                  }}
                                />
                              ))}
                            </div>
                            <span className="text-black text-xs font-semibold mt-1">Listening</span>
                          </div>
                        ) : isSpeaking ? (
                          <div className="flex flex-col items-center justify-center">
                            <div className="flex items-end space-x-1 mb-1">
                              {[...Array(4)].map((_, i) => (
                                <div
                                  key={i}
                                  className="w-1 bg-black rounded-full animate-wave"
                                  style={{
                                    height: `${12 + (i % 2) * 6}px`,
                                    animationDelay: `${i * 0.1}s`
                                  }}
                                />
                              ))}
                            </div>
                            <span className="text-black text-xs font-semibold mt-1">Speaking</span>
                          </div>
                        ) : (
                          <svg className="w-14 h-14 text-white" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                          </svg>
                        )}
                      </div>
                    </button>
                  </div>

                  <div className="text-center space-y-4">
                    <div className={`text-2xl font-bold transition-colors duration-300 ${
                      isListening ? 'text-vyoma-green' : isSpeaking ? 'text-vyoma-blue' : 'text-white'
                    }`}>
                      {isListening ? '🎙️ Listening...' : isSpeaking ? '🔊 Vyoma is speaking...' : '👆 Tap to speak'}
                    </div>
                    
                    {transcript && (
                      <div className="glass rounded-2xl p-6 min-h-[80px]">
                        <p className="text-white text-lg">{transcript}</p>
                      </div>
                    )}

                    {!transcript && !isListening && !isSpeaking && (
                      <p className="text-gray-400 text-sm">
                        Press the microphone and start speaking. I'll listen carefully and respond with empathy.
                      </p>
                    )}
                  </div>

                  {conversation.length > 1 && (
                    <div className="mt-8 space-y-3 max-h-48 overflow-y-auto custom-scrollbar pr-2">
                      {conversation.slice(-4).map((msg, idx) => (
                        <div
                          key={idx}
                          className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                        >
                          <div
                            className={`max-w-[70%] px-4 py-2 rounded-2xl text-sm ${
                              msg.role === 'user'
                                ? 'bg-gradient-to-r from-vyoma-purple to-vyoma-pink text-white'
                                : 'glass text-gray-200'
                            }`}
                          >
                            {msg.text}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {mode === 'chat' && (
                <div className="glass rounded-3xl backdrop-blur-2xl border border-white/10 shadow-2xl overflow-hidden">
                  <div className="bg-gradient-to-r from-vyoma-green/20 to-vyoma-blue/20 border-b border-white/10 p-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-vyoma-green to-vyoma-blue flex items-center justify-center">
                        <svg className="w-8 h-8 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-white">Vyoma AI</h3>
                        <p className="text-sm text-vyoma-green flex items-center space-x-1">
                          <span className="w-2 h-2 bg-vyoma-green rounded-full animate-pulse" />
                          <span>Online & Ready to Help</span>
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="h-[500px] overflow-y-auto p-6 space-y-4 custom-scrollbar bg-black/20">
                    {conversation.map((message, idx) => (
                      <div
                        key={idx}
                        className={`flex items-start space-x-3 ${
                          message.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                        }`}
                      >
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                            message.role === 'user'
                              ? 'bg-gradient-to-br from-vyoma-purple to-vyoma-pink'
                              : 'bg-gradient-to-br from-vyoma-green to-vyoma-blue'
                          }`}
                        >
                          {message.role === 'user' ? (
                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                          ) : (
                            <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                            </svg>
                          )}
                        </div>

                        <div
                          className={`max-w-[70%] px-5 py-3 rounded-2xl shadow-lg ${
                            message.role === 'user'
                              ? 'bg-gradient-to-br from-vyoma-purple to-vyoma-pink text-white rounded-tr-none'
                              : 'glass text-white rounded-tl-none border border-white/10'
                          }`}
                        >
                          <p className="text-sm leading-relaxed">{message.text}</p>
                          <span className="text-xs opacity-60 mt-1 block">
                            {new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                      </div>
                    ))}
                    <div ref={messagesEndRef} />
                  </div>

                  <div className="border-t border-white/10 p-6 bg-black/30">
                    <form onSubmit={handleTextSubmit} className="flex items-center space-x-3">
                      <div className="flex-1 relative">
                        <input
                          type="text"
                          value={transcript}
                          onChange={(e) => setTranscript(e.target.value)}
                          placeholder="Type your message here..."
                          className="w-full px-6 py-4 bg-vyoma-gray/50 text-white rounded-full focus:outline-none focus:ring-2 focus:ring-vyoma-green border border-white/5 placeholder-gray-500"
                        />
                      </div>
                      <button
                        type="submit"
                        disabled={!transcript.trim()}
                        className="w-14 h-14 rounded-full bg-gradient-to-r from-vyoma-green to-vyoma-blue text-black flex items-center justify-center hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
                      >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                        </svg>
                      </button>
                    </form>
                    
                    <p className="text-xs text-gray-500 mt-3 text-center">
                      Press Enter to send • Your conversation is private and confidential
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-16 max-w-6xl mx-auto">
            <div className="glass p-6 rounded-2xl text-center hover:scale-105 transition-transform">
              <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-gradient-to-br from-vyoma-purple to-vyoma-pink flex items-center justify-center">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-white mb-2">100% Private</h3>
              <p className="text-sm text-gray-400">End-to-end encrypted conversations</p>
            </div>

            <div className="glass p-6 rounded-2xl text-center hover:scale-105 transition-transform">
              <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-gradient-to-br from-vyoma-green to-vyoma-blue flex items-center justify-center">
                <svg className="w-7 h-7 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-white mb-2">24/7 Available</h3>
              <p className="text-sm text-gray-400">Always here when you need support</p>
            </div>

            <div className="glass p-6 rounded-2xl text-center hover:scale-105 transition-transform">
              <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-gradient-to-br from-vyoma-pink to-vyoma-purple flex items-center justify-center">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Empathetic AI</h3>
              <p className="text-sm text-gray-400">Trained to understand and care</p>
            </div>

            <div className="glass p-6 rounded-2xl text-center hover:scale-105 transition-transform">
              <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-gradient-to-br from-vyoma-blue to-vyoma-green flex items-center justify-center">
                <svg className="w-7 h-7 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Voice & Text</h3>
              <p className="text-sm text-gray-400">Choose your preferred method</p>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="mt-16 glass p-8 rounded-2xl max-w-4xl mx-auto border border-white/10">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                <svg className="w-8 h-8 text-vyoma-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-2">Important Notice</h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  Vyoma AI is designed to provide emotional support and guidance, but it is not a substitute for professional mental health care. 
                  If you're experiencing a mental health crisis or emergency, please contact a licensed therapist or call your local emergency services immediately. 
                  Crisis resources: National Suicide Prevention Lifeline (988) • Crisis Text Line (text HOME to 741741)
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(191, 255, 0, 0.05);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(191, 255, 0, 0.3);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(191, 255, 0, 0.5);
        }

        @keyframes wave {
          0%, 100% {
            transform: scaleY(1);
          }
          50% {
            transform: scaleY(1.5);
          }
        }

        .animate-wave {
          animation: wave 0.6s ease-in-out infinite;
        }
      `}</style>
    </GridBackground>
  );
};

export default AITherapy;