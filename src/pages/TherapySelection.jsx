import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Card from '../components/Card';
import SpotlightCard from '../components/SpotlightCard';
import GridBackground from '../components/GridBackground';
import { useAuth } from '../context/AuthContext';

export const therapySessions = [ 
  {
    id: 'inside-your-body',
    title: 'What Happens Inside Your Body',
    description: 'A fun and educational VR journey exploring how the human body works — perfect for kids to learn about biology in an immersive and interactive way.',
    duration: '12 min',
    difficulty: 'Beginner',
    category: 'children',
    videoId: '-FyN5_-njAU',
    thumbnail: 'https://img.youtube.com/vi/-FyN5_-njAU/maxresdefault.jpg',
    rating: 4.9,
    sessions: 980
  },
  {
    id: 'summer-constellations',
    title: 'Summer Constellations Adventure',
    description: 'Join this interactive VR experience to explore the beautiful summer night sky and discover famous constellations — a relaxing and educational trip for kids.',
    duration: '13 min',
    difficulty: 'Beginner',
    category: 'children',
    videoId: 'uQ_jQjbor6A',
    thumbnail: 'https://img.youtube.com/vi/uQ_jQjbor6A/maxresdefault.jpg',
    rating: 4.9,
    sessions: 1010
  },
  {
    id: 'vr-zoo-for-kids',
    title: 'VR Zoo Adventure for Kids',
    description: 'A fun and safe virtual zoo tour! Meet amazing animals from around the world in this colorful and engaging VR experience designed just for children.',
    duration: '17 min',
    difficulty: 'Beginner',
    category: 'children',
    videoId: 'NCZfq5KRrkE',
    thumbnail: 'https://img.youtube.com/vi/NCZfq5KRrkE/maxresdefault.jpg',
    rating: 4.8,
    sessions: 950
  },
  {
    id: 'deep-breathing-for-kids',
    title: 'Mindful Breathing for Kids',
    description: 'Learn fun and easy breathing exercises with friendly characters. A great way for children to feel calm, focused, and happy.',
    duration: '10 min',
    difficulty: 'Beginner',
    category: 'children',
    videoId: 'hsFueS6PN3k',
    thumbnail: 'https://img.youtube.com/vi/hsFueS6PN3k/maxresdefault.jpg',
    rating: 4.7,
    sessions: 1200
  },
  {
    id: 'aurora-lights-for-kids',
    title: 'Magical Northern Lights for Kids',
    description: 'Watch the beautiful aurora dance across the night sky. A magical and calming VR experience to help children relax and dream.',
    duration: '15 min',
    difficulty: 'Beginner',
    category: 'children',
    videoId: 'GZMJlvMiASc',
    thumbnail: 'https://img.youtube.com/vi/GZMJlvMiASc/maxresdefault.jpg',
    rating: 4.9,
    sessions: 1300
  },
  {
    id: 'toy-story-vr-coaster',
    title: 'Toy Story VR Roller Coaster',
    description: 'Go on a fun VR roller coaster ride through the Toy Story world — playful, immersive, and kid-friendly.',
    duration: '5 min',
    difficulty: 'Beginner',
    category: 'children',
    videoId: 'tNHSKzyYQRg',
    thumbnail: 'https://img.youtube.com/vi/tNHSKzyYQRg/maxresdefault.jpg',
    rating: 4.7,
    sessions: 720
  },
  {
    id: 'vr-jurassic-ride',
    title: 'VR Jurassic Ride',
    description: 'Take a calm, family-friendly VR boat ride through a dinosaur park — adventurous but suitable for children.',
    duration: '8 min',
    difficulty: 'Beginner',
    category: 'children',
    videoId: 'QZBaSdKNbEw',
    thumbnail: 'https://img.youtube.com/vi/QZBaSdKNbEw/maxresdefault.jpg',
    rating: 4.8,
    sessions: 650
  },
  {
    id: 'pokemon-vr-pokedex',
    title: '360° Pokédex VR',
    description: 'Explore the Pokédex in VR — find Pokémon around you in a 360° environment. Great for playful exploration by kids.',
    duration: '6 min',
    difficulty: 'Beginner',
    category: 'children',
    videoId: 'z4NapXjhY64',
    thumbnail: 'https://img.youtube.com/vi/z4NapXjhY64/maxresdefault.jpg',
    rating: 4.9,
    sessions: 800
  },
  {
    id: 'learn-letter-i-vr',
    title: 'Learn the Letter I (360° VR)',
    description: 'A VR video that teaches the letter “I” with objects that start with I — interactive and fun for preschoolers.',
    duration: '4 min',
    difficulty: 'Beginner',
    category: 'children',
    videoId: 'cXsXk3YbkSI',
    thumbnail: 'https://img.youtube.com/vi/cXsXk3YbkSI/maxresdefault.jpg',
    rating: 4.8,
    sessions: 540
  },
  // New sessions for context, then existing ones, then solar system at the end
  // === Child-Friendly VR Therapy Sessions (Additional from query) ===
  {
    id: 'vr-jurassic-relaxation',
    title: 'VR Jurassic Relaxation Park',
    description: 'Experience a peaceful VR safari among gentle dinosaurs — designed to spark wonder and relaxation for children in a safe, calm setting.',
    duration: '8 min',
    difficulty: 'Beginner',
    category: 'children',
    videoId: 'QZBaSdKNbEw',
    thumbnail: 'https://img.youtube.com/vi/QZBaSdKNbEw/maxresdefault.jpg',
    rating: 4.8,
    sessions: 880
  },
  {
    id: 'toy-story-vr-journey',
    title: 'Toy Story Calm Adventure',
    description: 'Join familiar characters on a soft-paced VR journey through the Toy Story world — a cheerful, stress-free experience ideal for kids’ relaxation.',
    duration: '6 min',
    difficulty: 'Beginner',
    category: 'children',
    videoId: 'tNHSKzyYQRg',
    thumbnail: 'https://img.youtube.com/vi/tNHSKzyYQRg/maxresdefault.jpg',
    rating: 4.7,
    sessions: 770
  },
  {
    id: 'alphabet-vr-learning',
    title: 'Alphabet Learning in VR',
    description: 'Interactive VR session teaching children letters and sounds through playful visual experiences — combining learning with calm focus.',
    duration: '5 min',
    difficulty: 'Beginner',
    category: 'children',
    videoId: 'cXsXk3YbkSI',
    thumbnail: 'https://img.youtube.com/vi/cXsXk3YbkSI/maxresdefault.jpg',
    rating: 4.8,
    sessions: 690
  },
  {
    id: 'open-ocean-sunrise',
    title: 'Open Ocean Sunrise',
    description: 'Experience the serenity of sunrise over the open ocean',
    duration: '20 min',
    difficulty: 'Beginner',
    category: 'nature',
    videoId: 'TMZFkUyFU70',
    thumbnail: 'https://img.youtube.com/vi/TMZFkUyFU70/maxresdefault.jpg',
    rating: 4.9,
    sessions: 1850
  },
  {
    id: 'beach-gentle-waves',
    title: 'Beach with Gentle Waves',
    description: 'Relax on a peaceful beach with soothing wave sounds',
    duration: '18 min',
    difficulty: 'Beginner',
    category: 'nature',
    videoId: 'ip4lZ_v7fU0',
    thumbnail: 'https://img.youtube.com/vi/ip4lZ_v7fU0/maxresdefault.jpg',
    rating: 4.8,
    sessions: 1720
  },
  {
    id: 'grass-fields',
    title: 'Peaceful Grass Fields',
    description: 'Find tranquility in vast, serene grass fields',
    duration: '16 min',
    difficulty: 'Beginner',
    category: 'nature',
    videoId: 'm3woKDCPxYE',
    thumbnail: 'https://img.youtube.com/vi/m3woKDCPxYE/maxresdefault.jpg',
    rating: 4.7,
    sessions: 1540
  },
  {
    id: 'swallows-flying',
    title: 'Swallows Flying',
    description: 'Watch graceful swallows in flight for meditation',
    duration: '15 min',
    difficulty: 'Beginner',
    category: 'nature',
    videoId: '6KjtLUUlS44',
    thumbnail: 'https://img.youtube.com/vi/6KjtLUUlS44/maxresdefault.jpg',
    rating: 4.8,
    sessions: 1380
  },
  {
    id: 'vr-forest-walk',
    title: 'VR Forest Walk',
    description: 'Take a peaceful stroll through tranquil forest environments',
    duration: '18 min',
    difficulty: 'Beginner',
    category: 'nature',
    videoId: 'G_gmoSejUxU',
    thumbnail: 'https://img.youtube.com/vi/G_gmoSejUxU/maxresdefault.jpg',
    rating: 4.9,
    sessions: 1690
  },
  {
    id: 'animals-up-close',
    title: 'Animals Up Close Relaxation',
    description: 'Connect with nature through peaceful animal encounters',
    duration: '14 min',
    difficulty: 'Beginner',
    category: 'nature',
    videoId: 'rS3_-3XpDg4',
    thumbnail: 'https://img.youtube.com/vi/rS3_-3XpDg4/maxresdefault.jpg',
    rating: 4.7,
    sessions: 1120
  },
  {
    id: 'vr-zoo-stress-relief',
    title: 'VR Zoo Stress Relief',
    description: 'Visit exotic animals in immersive VR for stress reduction',
    duration: '17 min',
    difficulty: 'Beginner',
    category: 'nature',
    videoId: 'NCZfq5KRrkE',
    thumbnail: 'https://img.youtube.com/vi/NCZfq5KRrkE/maxresdefault.jpg',
    rating: 4.7,
    sessions: 890
  },
  {
    id: 'underwater-meditation',
    title: 'Underwater Meditation Experience',
    description: 'Dive deep into tranquility with immersive underwater environments',
    duration: '19 min',
    difficulty: 'Intermediate',
    category: 'nature',
    videoId: 'aePXpV8Z10Y',
    thumbnail: 'https://img.youtube.com/vi/aePXpV8Z10Y/maxresdefault.jpg',
    rating: 4.8,
    sessions: 1150
  },
  {
    id: 'mountain-sunrise',
    title: 'Mountain Sunrise Meditation',
    description: 'Witness breathtaking mountain sunrises for spiritual awakening',
    duration: '21 min',
    difficulty: 'Beginner',
    category: 'nature',
    videoId: 'Gly33EsAROY',
    thumbnail: 'https://img.youtube.com/vi/Gly33EsAROY/maxresdefault.jpg',
    rating: 4.9,
    sessions: 1320
  },
  {
    id: 'zen-garden',
    title: 'Zen Garden Mindfulness',
    description: 'Experience tranquility in traditional Japanese zen gardens',
    duration: '17 min',
    difficulty: 'Beginner',
    category: 'nature',
    videoId: 'UUqGeb5-PdM',
    thumbnail: 'https://img.youtube.com/vi/UUqGeb5-PdM/maxresdefault.jpg',
    rating: 4.7,
    sessions: 980
  },
  {
    id: 'tropical-rain',
    title: 'Tropical Rain Sounds',
    description: 'Let tropical rain sounds wash away your stress',
    duration: '26 min',
    difficulty: 'Beginner',
    category: 'nature',
    videoId: 'iPwlNh48eYk',
    thumbnail: 'https://img.youtube.com/vi/iPwlNh48eYk/maxresdefault.jpg',
    rating: 4.9,
    sessions: 1560
  },
  {
    id: 'desert-sunset',
    title: 'Desert Sunset Meditation',
    description: 'Find inner peace with stunning desert sunset views',
    duration: '18 min',
    difficulty: 'Beginner',
    category: 'nature',
    videoId: 'ELQh3z4KrXk',
    thumbnail: 'https://img.youtube.com/vi/ELQh3z4KrXk/maxresdefault.jpg',
    rating: 4.7,
    sessions: 890
  },
  {
    id: 'crystal-cave',
    title: 'Crystal Cave Meditation',
    description: 'Meditate in mystical crystal caverns for energy healing',
    duration: '20 min',
    difficulty: 'Advanced',
    category: 'nature',
    videoId: 'GrrJ349SGXY',
    thumbnail: 'https://img.youtube.com/vi/GrrJ349SGXY/maxresdefault.jpg',
    rating: 4.9,
    sessions: 1100
  },
  {
    id: 'immersive-guided-meditation',
    title: 'Immersive Guided Meditation',
    description: 'Deep meditation experience with professional voice guidance',
    duration: '22 min',
    difficulty: 'Intermediate',
    category: 'guided-meditation',
    videoId: 'xsTpur1pIuk',
    thumbnail: 'https://img.youtube.com/vi/xsTpur1pIuk/maxresdefault.jpg',
    rating: 4.8,
    sessions: 1340
  },
  {
    id: 'guided-meditation-lake',
    title: 'Guided Meditation Near Lake',
    description: 'Find peace beside serene lakeside environments',
    duration: '16 min',
    difficulty: 'Beginner',
    category: 'guided-meditation',
    videoId: '3G57zlHB8Zs',
    thumbnail: 'https://img.youtube.com/vi/3G57zlHB8Zs/maxresdefault.jpg',
    rating: 4.7,
    sessions: 1250
  },
  {
    id: 'meditation-ocean-view',
    title: 'Meditation Ocean View',
    description: 'Meditate with stunning ocean vistas and calming waves',
    duration: '18 min',
    difficulty: 'Intermediate',
    category: 'guided-meditation',
    videoId: 'QfvgLu7ZlXc',
    thumbnail: 'https://img.youtube.com/vi/QfvgLu7ZlXc/maxresdefault.jpg',
    rating: 4.8,
    sessions: 1470
  },
  {
    id: 'guided-meditation-sea',
    title: 'Guided Meditation By Sea',
    description: 'Seaside meditation for ultimate relaxation and peace',
    duration: '20 min',
    difficulty: 'Intermediate',
    category: 'guided-meditation',
    videoId: 'mC0W7P2STqg',
    thumbnail: 'https://img.youtube.com/vi/mC0W7P2STqg/maxresdefault.jpg',
    rating: 4.8,
    sessions: 1380
  },
  {
    id: 'vr-waterfall-relaxation',
    title: 'VR Waterfall Relaxation',
    description: 'Immerse yourself in peaceful waterfall scenery for deep relaxation',
    duration: '15 min',
    difficulty: 'Beginner',
    category: 'relaxation',
    videoId: '7AkbUfZjS5k',
    thumbnail: 'https://img.youtube.com/vi/7AkbUfZjS5k/maxresdefault.jpg',
    rating: 4.9,
    sessions: 1580
  },
  {
    id: 'calming-guided-relaxation',
    title: 'Calming Guided Relaxation',
    description: 'Gentle guidance to help you achieve complete mental calmness',
    duration: '20 min',
    difficulty: 'Beginner',
    category: 'relaxation',
    videoId: 'c5ktpqERTrQ',
    thumbnail: 'https://img.youtube.com/vi/c5ktpqERTrQ/maxresdefault.jpg',
    rating: 4.8,
    sessions: 1420
  },
  {
    id: 'chakra-healing',
    title: 'Chakra Healing Balance Cleanse',
    description: 'Align and balance your chakras for complete energy harmony',
    duration: '30 min',
    difficulty: 'Advanced',
    category: 'relaxation',
    videoId: 'TU2a3jIrOls',
    thumbnail: 'https://img.youtube.com/vi/TU2a3jIrOls/maxresdefault.jpg',
    rating: 4.9,
    sessions: 980
  },
  {
    id: 'deep-breathing',
    title: 'Deep Breathing Therapy',
    description: 'Master breathing techniques for anxiety relief',
    duration: '15 min',
    difficulty: 'Beginner',
    category: 'relaxation',
    videoId: 'hsFueS6PN3k',
    thumbnail: 'https://img.youtube.com/vi/hsFueS6PN3k/maxresdefault.jpg',
    rating: 4.8,
    sessions: 1420
  },
  {
    id: 'gentle-stream-sleep',
    title: 'Gentle Stream for Sleep',
    description: 'Drift off to peaceful sleep with flowing stream sounds',
    duration: '30 min',
    difficulty: 'Beginner',
    category: 'sleep',
    videoId: 'KwlFkPFa1RU',
    thumbnail: 'https://img.youtube.com/vi/KwlFkPFa1RU/maxresdefault.jpg',
    rating: 4.9,
    sessions: 2340
  },
  {
    id: 'vr-calming-sleep',
    title: 'VR Calming Sleep Relaxation',
    description: 'Drift into peaceful sleep with soothing VR environments',
    duration: '25 min',
    difficulty: 'Beginner',
    category: 'sleep',
    videoId: 'XucTpkjQQLc',
    thumbnail: 'https://img.youtube.com/vi/XucTpkjQQLc/maxresdefault.jpg',
    rating: 4.9,
    sessions: 2130
  },
  {
    id: 'aurora-lights',
    title: 'Aurora Lights Therapy',
    description: 'Heal your mind under the magical northern lights',
    duration: '23 min',
    difficulty: 'Intermediate',
    category: 'sleep',
    videoId: 'GZMJlvMiASc',
    thumbnail: 'https://img.youtube.com/vi/GZMJlvMiASc/maxresdefault.jpg',
    rating: 4.8,
    sessions: 1240
  },
  {
    id: 'peaceful-countryside',
    title: 'Peaceful Countryside Retreat',
    description: 'Escape to serene countryside landscapes for deep relaxation',
    duration: '22 min',
    difficulty: 'Beginner',
    category: 'sleep',
    videoId: 'kUNQlH8TyoY',
    thumbnail: 'https://img.youtube.com/vi/kUNQlH8TyoY/maxresdefault.jpg',
    rating: 4.8,
    sessions: 1380
  },
  {
    id: 'cosmic-journey',
    title: 'Cosmic Journey Relaxation',
    description: 'Explore the cosmos and find peace in the vastness of space',
    duration: '24 min',
    difficulty: 'Advanced',
    category: 'sleep',
    videoId: '3offgJ5kSM0',
    thumbnail: 'https://img.youtube.com/vi/3offgJ5kSM0/maxresdefault.jpg',
    rating: 4.9,
    sessions: 1050
  },
  // 'explore-solar-system' is moved to the end
  {
    id: 'explore-solar-system',
    title: 'Explore the Solar System',
    description: 'Take a child-friendly virtual tour through the solar system — learn about planets, stars, and space in a colorful and engaging way.',
    duration: '14 min',
    difficulty: 'Beginner',
    category: 'children',
    videoId: '0ytyMKa8aps',
    thumbnail: 'https://images.unsplash.com/photo-1614726365902-79a6d7a6e1d2?q=80&w=1920&auto=format&fit=crop',
    rating: 4.8,
    sessions: 1130
  },
];

const TherapySelection = () => {
  const [filter, setFilter] = useState('all');
  const [isParentalMode, setIsParentalMode] = useState(false);
  const navigate = useNavigate();
  const { user } = useAuth(); // Access user from AuthContext

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const categories = [
    { id: 'all', label: 'All Sessions' },
    { id: 'voice-therapy', label: '🎙️ Voice Therapy' },
    { id: 'guided-meditation', label: 'Guided Meditation' },
    { id: 'relaxation', label: 'Relaxation' },
    { id: 'nature', label: 'Nature' },
    { id: 'sleep', label: 'Sleep' },
  ];  const filteredSessions = useMemo(() => {
    if (isParentalMode) {
      return therapySessions.filter(s => s.category === 'children');
    }
    const adultSessions = therapySessions.filter(s => s.category !== 'children');
    if (filter === 'all') {
      return adultSessions;
    }
    return adultSessions.filter(s => s.category === filter);
  }, [filter, isParentalMode]);

  const handleStartSession = async (session) => {
    // Check if it's voice therapy - redirect directly without login check
    if (session.isVoiceTherapy) {
      navigate('/voice-therapy');
      return;
    }

    if (!user || !user.displayName) {
      console.warn('User not logged in. Cannot log activity.');
      alert('Please log in to start a session and track your activity!');
      navigate('/login');
      return;
    }

    const activityData = {
      name: user.displayName,
      id: session.id,
      title: session.title,
      category: session.category,
      duration: session.duration,
      completedAt: new Date().toISOString()
    };

    try {
      const response = await fetch('http://localhost:5000/api/assessment/activity', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(activityData)
      });

      if (response.ok) {
        navigate(`/therapy/${session.id}`, { state: { session } });
      } else {
        console.error(`Failed to log activity. Server responded with: ${response.status}`);
        navigate(`/therapy/${session.id}`, { state: { session } });
      }
    } catch (error) {
      console.error('Error sending activity data:', error);
      navigate(`/therapy/${session.id}`, { state: { session } });
    }
  };  const handleToggleParentalMode = () => {
    setIsParentalMode(!isParentalMode);
    setFilter('all'); // Reset main filter when toggling
  };

  return (
    <GridBackground className="min-h-screen">
      <Navbar transparent={true} />

      <div className="pt-28 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-white mb-4">
              Choose Your <span className="gradient-text">Guided Therapy Session</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Immerse yourself in professionally crafted VR experiences designed to transform your mental wellness
            </p>
          </div>

          {/* Parental Controls Toggle */}
          <div className="flex justify-center mb-8">
            <div className="flex items-center space-x-3 glass px-4 py-2 rounded-full">
                <svg className="w-6 h-6 text-vyoma-green" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11c0 3.517-1.009 6.79-2.731 9.172M12 3v1m0 16v.01M4.879 4.879l1.414 1.414M17.707 17.707l1.414 1.414M3 12h1m16 0h1M4.879 19.121l1.414-1.414M17.707 6.293l1.414-1.414" /></svg>
                <span className="text-white font-semibold">Parental Controls</span>
                <button onClick={handleToggleParentalMode} className={`w-12 h-6 rounded-full p-1 transition-colors duration-300 ${isParentalMode ? 'bg-vyoma-green' : 'bg-gray-600'}`}>
                    <div className={`w-4 h-4 bg-white rounded-full shadow-md transform transition-transform duration-300 ${isParentalMode ? 'translate-x-6' : 'translate-x-0'}`} />
                </button>
            </div>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center items-center gap-4 mb-12">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setFilter(cat.id)}
                disabled={isParentalMode && cat.id !== 'all'} // Only 'all' is active in parental mode for non-children sessions
                className={`px-6 py-3 rounded-full font-semibold transition-all flex items-center space-x-2 ${
                  filter === cat.id && !isParentalMode // Check if filter is active AND not in parental mode
                    ? 'bg-vyoma-green text-black'
                    : 'glass text-white hover:bg-white/20'
                } ${isParentalMode && cat.id !== 'all' ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {/* Icon SVGs */}
                    {cat.id === 'all' && <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>}
                    {cat.id === 'guided-meditation' && <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>}
                    {cat.id === 'relaxation' && <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>}
                    {cat.id === 'nature' && <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
                    {cat.id === 'sleep' && <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>}
                <span>{cat.label}</span>
              </button>
            ))}
          </div>

          {/* Sessions Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredSessions.map((session) => (
              <SpotlightCard 
                key={session.id} 
                className="p-0 overflow-hidden cursor-pointer"
                spotlightColor="rgba(139, 92, 246, 0.3)"
              >
                <Card hover={true} className="p-0 overflow-hidden border-0 bg-transparent">
                  {/* Thumbnail Image */}
                  <div className="h-48 bg-vyoma-gray relative overflow-hidden">
                    <img 
                      src={session.thumbnail}
                      alt={session.title}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        // Fallback gradient if image fails
                        e.target.style.display = 'none';
                        e.target.parentElement.style.background = 'linear-gradient(135deg, #8B5CF6 0%, #EC4899 100%)';
                      }}
                    />
                    {session.category === 'children' && (
                        <div className="absolute top-4 left-4 bg-blue-500 text-white px-3 py-1 rounded-full font-bold text-xs"><b>For Kids</b></div>
                    )}
                    {/* Duration Badge */}
                    <div className="absolute top-4 right-4 bg-vyoma-green text-black px-3 py-1 rounded-full font-bold text-sm">
                      {session.duration}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-xl font-bold text-white">{session.title}</h3>
                      <div className="flex items-center space-x-1">
                        <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                        <span className="text-white font-semibold">{session.rating}</span>
                      </div>
                    </div>

                    <p className="text-gray-400 text-sm mb-4">{session.description}</p>

                    {/* Metadata */}
                    <div className="flex items-center justify-between text-sm mb-4">
                      <span className="text-gray-500 capitalize">{session.difficulty}</span>
                      <span className="text-xs text-gray-500">
                        {session.sessions.toLocaleString()} sessions
                      </span>
                    </div>

                    <button 
                      onClick={() => handleStartSession(session)} // Call handleStartSession
                      className="w-full btn-primary"
                    >
                      Start Session
                    </button>
                  </div>
                </Card>
              </SpotlightCard>
            ))}
          </div>

          {/* Empty State */}
          {filteredSessions.length === 0 && (
            <div className="text-center py-20">
              <p className="text-gray-400 text-xl">No sessions found for this category.</p>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </GridBackground>
  );
};

export default TherapySelection;

