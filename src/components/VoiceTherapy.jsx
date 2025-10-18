import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';

// Import the Lit components
import './voice-therapy/LiveAudioComponent';
import './voice-therapy/visual-3d';

const VoiceTherapy = () => {
  const navigate = useNavigate();
  const containerRef = useRef(null);
  const audioComponentRef = useRef(null);
  const [showInstructions, setShowInstructions] = useState(true);

  useEffect(() => {
    // Show instructions popup on first load
    const hasSeenInstructions = sessionStorage.getItem('hasSeenVoiceTherapyInstructions');
    if (hasSeenInstructions) {
      setShowInstructions(false);
    }

    // Get reference to the audio component
    audioComponentRef.current = containerRef.current?.querySelector('gdm-live-audio');

    // Cleanup function - runs when component unmounts
    return () => {
      const audioComponent = audioComponentRef.current;
      if (audioComponent) {
        // Stop recording if active
        if (audioComponent.isRecording) {
          audioComponent.stopRecording?.();
        }
        
        // Stop all audio playback immediately
        if (audioComponent.sources) {
          for (const source of audioComponent.sources.values()) {
            try {
              source.stop(0);
            } catch (e) {
              // Source might already be stopped
            }
          }
          audioComponent.sources.clear();
        }

        // Close the session connection
        if (audioComponent.sessionPromise) {
          audioComponent.sessionPromise.then((session) => {
            session?.close();
          }).catch(() => {
            // Session might already be closed
          });
        }

        // Stop media stream tracks
        if (audioComponent.mediaStream) {
          audioComponent.mediaStream.getTracks().forEach((track) => track.stop());
        }
      }
    };
  }, []);

  const handleCloseInstructions = () => {
    setShowInstructions(false);
    sessionStorage.setItem('hasSeenVoiceTherapyInstructions', 'true');
  };

  const handleBackToDashboard = () => {
    // Stop audio before navigating
    const audioComponent = audioComponentRef.current;
    if (audioComponent) {
      // Force stop all audio
      if (audioComponent.sources) {
        for (const source of audioComponent.sources.values()) {
          try {
            source.stop(0);
          } catch (e) {}
        }
        audioComponent.sources.clear();
      }
    }
    navigate('/dashboard');
  };

  const handleSwitchToChatTherapy = () => {
    // Stop audio before navigating
    const audioComponent = audioComponentRef.current;
    if (audioComponent) {
      // Force stop all audio
      if (audioComponent.sources) {
        for (const source of audioComponent.sources.values()) {
          try {
            source.stop(0);
          } catch (e) {}
        }
        audioComponent.sources.clear();
      }
    }
    navigate('/chat-therapy');
  };

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-slate-950 via-purple-950/30 to-slate-950">
      {/* Sophisticated Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Radial Gradient Orbs */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '8s' }}></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '10s', animationDelay: '2s' }}></div>
        
        {/* Subtle Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: `
            linear-gradient(rgba(255, 255, 255, 0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.5) 1px, transparent 1px)
          `,
          backgroundSize: '100px 100px'
        }}></div>
      </div>

      {/* Professional Top Navigation Bar */}
      <div className="absolute top-0 left-0 right-0 z-50 animate-slideDown">
        <div className="backdrop-blur-xl bg-black/40 border-b border-white/10 shadow-2xl">
          <div className="max-w-7xl mx-auto px-8 py-5 flex items-center justify-between">
            {/* Left: Back Button */}
            <button
              onClick={handleBackToDashboard}
              className="group flex items-center space-x-3 px-4 py-2 rounded-lg hover:bg-white/10 transition-all duration-300"
            >
              <div className="w-8 h-8 flex items-center justify-center rounded-full bg-white/5 group-hover:bg-white/10 transition-all">
                <svg className="w-4 h-4 text-gray-300 group-hover:text-white group-hover:-translate-x-0.5 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </div>
              <span className="text-gray-300 group-hover:text-white font-medium transition-colors">Dashboard</span>
            </button>

            {/* Center: Session Status */}
            <div className="flex items-center space-x-4 px-6 py-2.5 bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-emerald-500/10 rounded-full border border-emerald-500/20">
              <div className="relative flex items-center justify-center">
                <div className="absolute w-8 h-8 bg-emerald-400 rounded-full animate-ping opacity-20"></div>
                <div className="relative w-2 h-2 bg-emerald-400 rounded-full shadow-lg shadow-emerald-400/50"></div>
              </div>
              <div>
                <p className="text-xs text-emerald-300/80 font-medium tracking-wider uppercase">Live Session</p>
                <p className="text-sm text-white font-semibold">Voice Therapy with Vyoma</p>
              </div>
            </div>

            {/* Right: Action Buttons */}
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setShowInstructions(true)}
                className="group p-2.5 rounded-lg hover:bg-white/10 transition-all duration-300"
                title="Help & Instructions"
              >
                <svg className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </button>
              <button
                onClick={handleSwitchToChatTherapy}
                className="group flex items-center space-x-2 px-4 py-2 rounded-lg bg-gradient-to-r from-purple-600/80 to-pink-600/80 hover:from-purple-600 hover:to-pink-600 transition-all duration-300 shadow-lg hover:shadow-purple-500/50"
              >
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                </svg>
                <span className="text-white font-medium text-sm">Text Chat</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Professional Instructions Modal */}
      {showInstructions && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 animate-fadeIn">
          {/* Premium Backdrop */}
          <div 
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
            onClick={handleCloseInstructions}
          ></div>
          
          {/* Modal Content */}
          <div className="relative max-w-3xl w-full bg-gradient-to-br from-slate-900 via-purple-900/30 to-slate-900 rounded-2xl shadow-2xl animate-scaleIn border border-white/10 overflow-hidden">
            {/* Accent Line */}
            <div className="h-1 w-full bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500"></div>
            
            {/* Close Button */}
            <button
              onClick={handleCloseInstructions}
              className="absolute top-6 right-6 p-2 rounded-lg hover:bg-white/10 transition-all duration-300 group z-10"
            >
              <svg className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="p-8">
              {/* Header */}
              <div className="mb-8">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                    </svg>
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold text-white mb-1">Voice Therapy Guide</h2>
                    <p className="text-gray-400">Your path to mental wellness starts here</p>
                  </div>
                </div>
              </div>

              {/* Instructions Grid */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                {[
                  { 
                    icon: (
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
                      </svg>
                    ),
                    title: 'Choose Language', 
                    desc: 'English, Hindi, or Telugu support',
                    gradient: 'from-blue-500/20 to-cyan-500/20',
                    borderColor: 'border-blue-500/30'
                  },
                  { 
                    icon: (
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                      </svg>
                    ),
                    title: 'Start Recording', 
                    desc: 'Click the microphone to begin',
                    gradient: 'from-purple-500/20 to-pink-500/20',
                    borderColor: 'border-purple-500/30'
                  },
                  { 
                    icon: (
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                      </svg>
                    ),
                    title: 'Express Yourself', 
                    desc: 'Share your thoughts openly',
                    gradient: 'from-emerald-500/20 to-teal-500/20',
                    borderColor: 'border-emerald-500/30'
                  },
                  { 
                    icon: (
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
                      </svg>
                    ),
                    title: 'Listen & Heal', 
                    desc: 'Receive personalized guidance',
                    gradient: 'from-orange-500/20 to-red-500/20',
                    borderColor: 'border-orange-500/30'
                  }
                ].map((item, idx) => (
                  <div 
                    key={idx} 
                    className={`p-5 rounded-xl bg-gradient-to-br ${item.gradient} border ${item.borderColor} backdrop-blur-sm hover:scale-105 transition-all duration-300 animate-slideRight`}
                    style={{ animationDelay: `${idx * 100}ms` }}
                  >
                    <div className="text-white mb-3">
                      {item.icon}
                    </div>
                    <h3 className="text-white font-semibold text-base mb-1">{item.title}</h3>
                    <p className="text-gray-400 text-sm">{item.desc}</p>
                  </div>
                ))}
              </div>

              {/* Privacy Notice */}
              <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4 mb-6">
                <div className="flex items-start space-x-3">
                  <svg className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                  <div>
                    <p className="text-sm text-blue-300 font-medium mb-1">Your Privacy Matters</p>
                    <p className="text-xs text-gray-400">All conversations are confidential and processed securely. We prioritize your mental wellness and data protection.</p>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={handleCloseInstructions}
                className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-semibold rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/50 active:scale-[0.98] flex items-center justify-center space-x-2"
              >
                <span>Begin Your Session</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Voice Therapy Component */}
      <div ref={containerRef} className="w-full h-full">
        <gdm-live-audio></gdm-live-audio>
      </div>

      {/* Professional CSS Styles */}
      <style>{`
        gdm-live-audio {
          width: 100%;
          height: 100%;
          display: block;
        }

        @keyframes slideDown {
          from { 
            transform: translateY(-100%); 
            opacity: 0; 
          }
          to { 
            transform: translateY(0); 
            opacity: 1; 
          }
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes scaleIn {
          from { 
            transform: scale(0.95); 
            opacity: 0; 
          }
          to { 
            transform: scale(1); 
            opacity: 1; 
          }
        }

        @keyframes slideRight {
          from { 
            transform: translateX(-30px); 
            opacity: 0; 
          }
          to { 
            transform: translateX(0); 
            opacity: 1; 
          }
        }

        .animate-slideDown { 
          animation: slideDown 0.6s cubic-bezier(0.16, 1, 0.3, 1); 
        }
        
        .animate-fadeIn { 
          animation: fadeIn 0.4s ease-out; 
        }
        
        .animate-scaleIn { 
          animation: scaleIn 0.5s cubic-bezier(0.16, 1, 0.3, 1); 
        }
        
        .animate-slideRight { 
          animation: slideRight 0.6s cubic-bezier(0.16, 1, 0.3, 1); 
        }

        /* Smooth scrollbar for modal */
        ::-webkit-scrollbar {
          width: 8px;
        }

        ::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 10px;
        }

        ::-webkit-scrollbar-thumb {
          background: rgba(124, 58, 237, 0.5);
          border-radius: 10px;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: rgba(124, 58, 237, 0.7);
        }
      `}</style>
    </div>
  );
};

export default VoiceTherapy;
