import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider } from './context/AuthContext';
import About from './pages/About';
import AITherapy from './pages/AITherapy';
import BlogDetail from './pages/BlogDetail';
import Blogs from './pages/Blogs';
import ChatTherapy from './pages/ChatTherapy';
import Dashboard from './pages/Dashboard';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Onboarding from './pages/Onboarding';
import Products from './pages/Products';
import SignUp from './pages/SignUp';
import StressAssessment from './pages/StressAssessment';
import Support from './pages/Support';
import TherapySelection from './pages/TherapySelection';
import TherapySession from './pages/TherapySession';
import VoiceTherapy from './components/VoiceTherapy';

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/stress-assessment" element={<StressAssessment />} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/therapy" element={<ProtectedRoute><TherapySelection /></ProtectedRoute>} />
          <Route path="/therapy/:sessionId" element={<ProtectedRoute><TherapySession /></ProtectedRoute>} />
          {/* AI Therapy routes to NEW voice therapy from audio-orb */}
          <Route path="/ai-therapy" element={<ProtectedRoute><AITherapy /></ProtectedRoute>} />
          {/* Voice Therapy - NEW audio-orb implementation */}
          <Route path="/voice-therapy" element={<VoiceTherapy />} />
          {/* Chat Therapy - OLD text-based therapy */}
          <Route path="/chat-therapy" element={<ProtectedRoute><ChatTherapy /></ProtectedRoute>} />
          <Route path="/products" element={<Products />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/blogs/:id" element={<BlogDetail />} />
          <Route path="/about" element={<About />} />
          <Route path="/support" element={<Support />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;
