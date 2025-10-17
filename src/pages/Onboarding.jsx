import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import Card from '../components/Card';
import { useAuth } from '../context/AuthContext';

const Onboarding = () => {
  const navigate = useNavigate();
  const { user, loading } = useAuth();
  const [step, setStep] = useState(0); // Start with intro slides (0, 1), safety (2), then goals (3)
  const [isAnimating, setIsAnimating] = useState(true);
  const [selectedGoals, setSelectedGoals] = useState([]);
  const [acceptedGuidelines, setAcceptedGuidelines] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      navigate('/signup', { replace: true });
    }
  }, [loading, user, navigate]);

  // Trigger animation on step change
  useEffect(() => {
    console.log('🎯 Step changed to:', step);
    setIsAnimating(false);
    const timer = setTimeout(() => {
      setIsAnimating(true);
      console.log('✨ Animation triggered for step:', step);
    }, 50);
    return () => clearTimeout(timer);
  }, [step]);

  if (loading) {
    return (
      <div className="min-h-screen bg-vyoma-dark py-12 px-6 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-vyoma-green mb-4"></div>
          <p className="text-white text-lg">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const goals = [
    { 
      id: 'stress', 
      label: 'Reduce Stress', 
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      )
    },
    { 
      id: 'anxiety', 
      label: 'Manage Anxiety', 
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      )
    },
    { 
      id: 'sleep', 
      label: 'Better Sleep', 
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
        </svg>
      )
    },
    { 
      id: 'focus', 
      label: 'Improve Focus', 
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        </svg>
      )
    },
    { 
      id: 'mindfulness', 
      label: 'Practice Mindfulness', 
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      )
    },
    { 
      id: 'relaxation', 
      label: 'Deep Relaxation', 
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    }
  ];

  const completeOnboarding = () => {
    // Save goals to localStorage
    localStorage.setItem('vyoma_onboarding_goals', JSON.stringify(selectedGoals));
    // Navigate to stress assessment (first time users must complete this)
    navigate('/stress-assessment');
  };

  console.log('🔄 Rendering Onboarding - Step:', step, 'Loading:', loading, 'User:', !!user, 'IsAnimating:', isAnimating);

  return (
    <div className="min-h-screen bg-vyoma-dark py-12 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Progress Dots - Show for intro slides */}
        {step < 3 && (
          <div className="flex justify-center gap-2 mb-8">
            {[0, 1, 2, 3].map((dotStep) => (
              <div
                key={dotStep}
                className={`h-2 rounded-full transition-all ${
                  step === dotStep ? 'w-8 bg-vyoma-green' : 'w-2 bg-white/20'
                }`}
              />
            ))}
          </div>
        )}

        {/* Intro Slide 1: Welcome */}
        {step === 0 && (
          <div key="step-0" className={`flex flex-col items-center justify-center min-h-[70vh] transition-all duration-500 ${isAnimating ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <div className="text-center space-y-6 max-w-2xl">
              <div className="mb-8 flex justify-center">
                <svg className="w-24 h-24 text-vyoma-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h1 className="text-6xl font-bold text-white mb-4">
                Welcome to <span className="gradient-text">Vyoma</span>
              </h1>
              <p className="text-2xl text-gray-300 leading-relaxed">
                Your Personal VR Mental Wellness Platform
              </p>
              <p className="text-lg text-gray-400 leading-relaxed mt-6">
                Experience evidence-based therapy in immersive virtual reality environments designed by mental health professionals
              </p>
            </div>
            <div className="mt-12 flex gap-4">
              <Button onClick={() => setStep(1)} variant="primary" className="px-8 py-4 text-lg">
                Get Started
              </Button>
            </div>
          </div>
        )}

        {/* Intro Slide 2: How It Works */}
        {step === 1 && (
          <div key="step-1" className={`flex flex-col items-center justify-center min-h-[70vh] transition-all duration-500 ${isAnimating ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <div className="text-center space-y-8 max-w-3xl">
              <div className="mb-8 flex justify-center">
                <svg className="w-24 h-24 text-vyoma-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                </svg>
              </div>
              <h2 className="text-5xl font-bold text-white mb-6">
                How <span className="gradient-text">Vyoma</span> Works
              </h2>
              
              <div className="grid md:grid-cols-3 gap-6 mt-12">
                <Card className="p-6 glass">
                  <div className="flex justify-center mb-4 text-vyoma-green">
                    <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">1. Assessment</h3>
                  <p className="text-gray-400">
                    Complete a comprehensive stress assessment to establish your baseline
                  </p>
                </Card>
                
                <Card className="p-6 glass">
                  <div className="flex justify-center mb-4 text-vyoma-pink">
                    <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">2. Immersion</h3>
                  <p className="text-gray-400">
                    Enter personalized VR environments tailored to your therapeutic needs
                  </p>
                </Card>
                
                <Card className="p-6 glass">
                  <div className="flex justify-center mb-4 text-vyoma-blue">
                    <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">3. Progress</h3>
                  <p className="text-gray-400">
                    Track your mental wellness journey with detailed analytics
                  </p>
                </Card>
              </div>
            </div>
            
            <div className="mt-12 flex gap-4">
              <Button onClick={() => setStep(0)} variant="secondary" className="px-6 py-3">
                Back
              </Button>
              <Button onClick={() => setStep(2)} variant="primary" className="px-8 py-3 text-lg">
                Continue
              </Button>
            </div>
          </div>
        )}

        {/* Step 2: Safety Guidelines & Warnings */}
        {step === 2 && (
          <div key="step-2" className={`space-y-6 transition-all duration-500 ${isAnimating ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <div className="text-center mb-8">
              <div className="mb-6 flex justify-center">
                <div className="w-20 h-20 rounded-full bg-amber-500/20 flex items-center justify-center">
                  <svg className="w-12 h-12 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
              </div>
              <h1 className="text-4xl font-bold text-white mb-4">
                Safety & <span className="gradient-text">Usage Guidelines</span>
              </h1>
              <p className="text-lg text-gray-400 max-w-2xl mx-auto">
                Please review these important safety guidelines before using VR therapy
              </p>
            </div>

            <Card className="p-6 md:p-8 max-w-4xl mx-auto">
              <div className="space-y-6 max-h-[50vh] overflow-y-auto pr-2 custom-scrollbar">
                
                {/* Motion Sickness Warning */}
                <div className="bg-amber-500/10 border-2 border-amber-500/30 rounded-xl p-5">
                  <div className="flex items-start space-x-3">
                    <svg className="w-6 h-6 text-amber-500 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <div>
                      <h3 className="text-xl font-bold text-amber-500 mb-2">Motion Sickness & Discomfort</h3>
                      <p className="text-gray-300 text-sm leading-relaxed">
                        Some users may experience motion sickness, dizziness, nausea, or disorientation. If you feel uncomfortable, <strong>stop immediately</strong> and take a break. Start with shorter sessions (5-10 minutes) and gradually increase duration as you adapt.
                      </p>
                    </div>
                  </div>
                </div>

                {/* General Safety Guidelines */}
                <div>
                  <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                    <svg className="w-6 h-6 text-vyoma-green mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                    General Safety Guidelines
                  </h3>
                  <ul className="space-y-3 text-gray-300">
                    <li className="flex items-start space-x-3">
                      <svg className="w-5 h-5 text-vyoma-green flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span><strong>Clear Space:</strong> Ensure you have a safe, obstacle-free area before starting VR sessions</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <svg className="w-5 h-5 text-vyoma-green flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span><strong>Seated Experience:</strong> We recommend sitting or staying stationary during therapy sessions</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <svg className="w-5 h-5 text-vyoma-green flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span><strong>Take Breaks:</strong> Rest for 10-15 minutes after every 30 minutes of VR use</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <svg className="w-5 h-5 text-vyoma-green flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span><strong>Stop if Uncomfortable:</strong> Discontinue use if you experience eye strain, headaches, or fatigue</span>
                    </li>
                  </ul>
                </div>

                {/* For Adults */}
                <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-5">
                  <h3 className="text-lg font-bold text-blue-400 mb-3 flex items-center">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    For Adults
                  </h3>
                  <ul className="space-y-2 text-gray-300 text-sm">
                    <li className="flex items-start space-x-2">
                      <span className="text-blue-400">•</span>
                      <span>Consult a doctor before use if you have heart conditions, seizures, or severe anxiety disorders</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="text-blue-400">•</span>
                      <span>Do not use VR while under the influence of alcohol or drugs</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="text-blue-400">•</span>
                      <span>Pregnant women should consult healthcare providers before VR use</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="text-blue-400">•</span>
                      <span>This is a complementary tool, not a replacement for professional mental health care</span>
                    </li>
                  </ul>
                </div>

                {/* For Children */}
                <div className="bg-purple-500/10 border border-purple-500/30 rounded-xl p-5">
                  <h3 className="text-lg font-bold text-purple-400 mb-3 flex items-center">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    For Children & Adolescents (Ages 13+)
                  </h3>
                  <ul className="space-y-2 text-gray-300 text-sm">
                    <li className="flex items-start space-x-2">
                      <span className="text-purple-400">•</span>
                      <span><strong>Parental supervision required</strong> for users under 18 years old</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="text-purple-400">•</span>
                      <span>Limit sessions to 15-20 minutes with frequent breaks</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="text-purple-400">•</span>
                      <span>Monitor for any signs of discomfort or unusual behavior after use</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="text-purple-400">•</span>
                      <span>Not recommended for children under 13 due to ongoing vision development</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="text-purple-400">•</span>
                      <span>Professional guidance recommended for therapeutic use with minors</span>
                    </li>
                  </ul>
                </div>

                {/* Emergency Notice */}
                <div className="bg-red-500/10 border-2 border-red-500/30 rounded-xl p-5">
                  <div className="flex items-start space-x-3">
                    <svg className="w-6 h-6 text-red-500 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <div>
                      <h3 className="text-lg font-bold text-red-500 mb-2">Emergency Support</h3>
                      <p className="text-gray-300 text-sm leading-relaxed">
                        If you're experiencing a mental health crisis, <strong>please seek immediate help</strong>. Contact emergency services (911) or the National Suicide Prevention Lifeline at <strong>988</strong>. Vyoma is a wellness tool and not for crisis intervention.
                      </p>
                    </div>
                  </div>
                </div>

              </div>

              {/* Acceptance Checkbox */}
              <div className="mt-6 pt-6 border-t border-white/10">
                <label className="flex items-start space-x-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={acceptedGuidelines}
                    onChange={(e) => setAcceptedGuidelines(e.target.checked)}
                    className="mt-1 w-5 h-5 rounded border-2 border-vyoma-green/50 bg-transparent checked:bg-vyoma-green checked:border-vyoma-green focus:ring-2 focus:ring-vyoma-green/50 cursor-pointer"
                  />
                  <span className="text-gray-300 text-sm group-hover:text-white transition-colors">
                    I have read and understood the safety guidelines and usage recommendations. I acknowledge that VR therapy is a complementary wellness tool and not a substitute for professional medical advice or emergency services.
                  </span>
                </label>
              </div>
            </Card>

            <div className="flex justify-between max-w-4xl mx-auto">
              <Button onClick={() => setStep(1)} variant="secondary" className="px-6 py-3">
                Back
              </Button>
              <Button 
                onClick={() => setStep(3)} 
                variant="primary"
                disabled={!acceptedGuidelines}
                className="px-8 py-3"
              >
                I Understand - Continue
              </Button>
            </div>
          </div>
        )}

        {/* Step 3: Goals Selection */}
        {step === 3 && (
          <div key="step-3" className={`space-y-8 transition-all duration-500 ${isAnimating ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <div className="text-center mb-12">
              <h1 className="text-5xl font-bold text-white mb-4">
                Set Your <span className="gradient-text">Wellness Goals</span>
              </h1>
              <p className="text-xl text-gray-400">
                Select the goals you'd like to focus on
              </p>
            </div>

            <Card className="p-8">
              <h2 className="text-2xl font-bold text-white mb-4">What are your wellness goals?</h2>
              <p className="text-gray-400 mb-8">Select all that apply</p>
              
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {goals.map((goal) => (
                  <button
                    key={goal.id}
                    onClick={() => setSelectedGoals(prev =>
                      prev.includes(goal.id)
                        ? prev.filter(g => g !== goal.id)
                        : [...prev, goal.id]
                    )}
                    className={`p-6 rounded-2xl border-2 transition-all ${
                      selectedGoals.includes(goal.id)
                        ? 'border-vyoma-green bg-vyoma-green/20'
                        : 'border-white/20 glass hover:border-white/40'
                    }`}
                  >
                    <div className="flex justify-center mb-3 text-vyoma-green">
                      {goal.icon}
                    </div>
                    <div className="text-white font-semibold">{goal.label}</div>
                  </button>
                ))}
              </div>
            </Card>

            <div className="flex justify-between">
              <Button onClick={() => setStep(2)} variant="secondary">
                Back
              </Button>
              <Button 
                onClick={completeOnboarding} 
                variant="primary"
                disabled={selectedGoals.length === 0}
              >
                Continue to Assessment
              </Button>
            </div>
          </div>
        )}
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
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
      `}</style>
    </div>
  );
};

export default Onboarding;
