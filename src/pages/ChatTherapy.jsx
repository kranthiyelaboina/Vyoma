import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { GoogleGenerativeAI } from '@google/generative-ai';

const ChatTherapy = () => {
  const navigate = useNavigate();
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: "Hello! I'm Vyoma, your AI therapy companion. I'm here to listen and support you. How are you feeling today?"
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const chatContainerRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    
    // Add user message
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      // Initialize Gemini AI with chat-specific API key
      const genAI = new GoogleGenerativeAI(import.meta.env.VITE_CHAT_API_KEY);
      const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

      // Create conversation history for context
      const conversationHistory = messages.map(msg => 
        `${msg.role === 'user' ? 'User' : 'Vyoma'}: ${msg.content}`
      ).join('\n');

      const prompt = `You are Vyoma, an empathetic and professional AI therapist specializing in anxiety and stress management. You provide compassionate, non-judgmental support and guidance.

Previous conversation:
${conversationHistory}

User: ${userMessage}

Vyoma: `;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();

      // Add AI response
      setMessages(prev => [...prev, { role: 'assistant', content: text }]);
    } catch (error) {
      console.error('Error sending message:', error);
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: "I apologize, but I'm having trouble connecting right now. Please try again in a moment." 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleSwitchToVoiceTherapy = () => {
    navigate('/voice-therapy');
  };

  const handleBackToDashboard = () => {
    navigate('/dashboard');
  };

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-vyoma-dark via-vyoma-purple/10 to-vyoma-dark">
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 z-50 glass border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={handleBackToDashboard}
              className="text-white hover:text-vyoma-green transition-colors flex items-center space-x-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              <span>Dashboard</span>
            </button>
          </div>

          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-vyoma-green rounded-full animate-pulse"></div>
              <span className="text-white font-semibold">Chat Therapy</span>
            </div>
          </div>

          <button
            onClick={handleSwitchToVoiceTherapy}
            className="btn-primary flex items-center space-x-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
            </svg>
            <span>Switch to Voice</span>
          </button>
        </div>
      </div>

      {/* Chat Container */}
      <div className="h-full pt-20 pb-24 flex items-center justify-center px-4">
        <div className="max-w-4xl w-full h-full flex flex-col">
          {/* Messages Area */}
          <div 
            ref={chatContainerRef}
            className="flex-1 overflow-y-auto space-y-4 mb-4 p-6 glass rounded-3xl"
            style={{ maxHeight: 'calc(100vh - 250px)' }}
          >
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-6 py-4 ${
                    message.role === 'user'
                      ? 'bg-gradient-to-r from-vyoma-purple to-vyoma-pink text-white'
                      : 'glass text-white border border-white/10'
                  }`}
                >
                  {message.role === 'assistant' && (
                    <div className="flex items-center space-x-2 mb-2">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-r from-vyoma-green to-vyoma-teal flex items-center justify-center">
                        <span className="text-sm font-bold">V</span>
                      </div>
                      <span className="text-sm font-semibold text-vyoma-green">Vyoma</span>
                    </div>
                  )}
                  <p className="whitespace-pre-wrap leading-relaxed">{message.content}</p>
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex justify-start">
                <div className="glass rounded-2xl px-6 py-4 border border-white/10">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-vyoma-green rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-vyoma-purple rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    <div className="w-2 h-2 bg-vyoma-pink rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                    <span className="text-gray-400 text-sm ml-2">Vyoma is thinking...</span>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="glass rounded-3xl p-4 border border-white/10">
            <div className="flex items-end space-x-4">
              <div className="flex-1">
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Share your thoughts... (Press Enter to send, Shift+Enter for new line)"
                  className="w-full bg-transparent text-white placeholder-gray-400 resize-none focus:outline-none"
                  rows="3"
                  disabled={isLoading}
                />
              </div>
              <button
                onClick={handleSendMessage}
                disabled={!input.trim() || isLoading}
                className={`btn-primary px-6 py-3 rounded-xl flex items-center space-x-2 ${
                  !input.trim() || isLoading ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
                <span>Send</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Helpful Tips */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-40">
        <div className="glass px-4 py-2 rounded-full text-sm text-gray-300 flex items-center space-x-2">
          <svg className="w-4 h-4 text-vyoma-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>Tip: Be open and honest - everything you share is confidential</span>
        </div>
      </div>
    </div>
  );
};

export default ChatTherapy;
