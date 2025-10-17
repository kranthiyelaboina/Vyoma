import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceArea } from 'recharts';

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Card from '../components/Card';
import GridBackground from '../components/GridBackground';
import { useAuth } from '../context/AuthContext';

// Assuming allTherapySessions is exported from another file to populate recommendations
import { therapySessions as allTherapySessions } from './TherapySelection'; 

// --- Icon Components (Memoized for performance) ---
const PlayIcon = React.memo(() => <svg className="w-5 h-5 text-black" fill="currentColor" viewBox="0 0 20 20"><path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" /></svg>);
const ChevronLeftIcon = React.memo(() => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>);
const ChevronRightIcon = React.memo(() => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>);
const BrainIcon = React.memo(() => <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.5c2.761 0 5 2.239 5 5s-2.239 5-5 5-5-2.239-5-5 2.239-5 5-5zM3.5 14.5c0-2.761 2.239-5 5-5h.5m8.5 0h.5c2.761 0 5 2.239 5 5s-2.239 5-5 5h-1.5m-6 0H8.5c-2.761 0-5-2.239-5-5zM12 14.5v-5" /></svg>);
const CalendarIcon = React.memo(() => <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>);
const RightArrowIcon = React.memo(() => <svg className="w-5 h-5 text-gray-500 hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>);
const CheckCircleIcon = React.memo(() => <svg className="w-5 h-5 text-lime-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>);
const LoadingSpinner = () => <div className="flex justify-center items-center h-screen bg-vyoma-dark"><div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-vyoma-purple"></div></div>;


// --- Static Data for fallback/default view ---
const defaultRecommendations = allTherapySessions.filter(s => ['vr-waterfall-relaxation', 'gentle-stream-sleep', 'open-ocean-sunrise', 'vr-forest-walk'].includes(s.id));

const thingsToDoData = [
    { time: 'Morning', title: 'Mindful Breathing', description: 'Start your day with a 5-minute deep breathing exercise.' },
    { time: 'Afternoon', title: 'VR Nature Walk', description: 'Take a 15-minute break with an immersive forest therapy session.' },
    { time: 'Evening', title: 'Gentle Sleep Scape', description: 'Prepare for restful sleep with a guided audio experience.' },
];

// --- Helper Functions ---
const getStressLevelDetails = (score) => {
    if (score === null || score === undefined) {
        return { category: 'N/A', description: 'Take an assessment to get started.', rawColor: '#A78BFA' };
    }
    if (score <= 13) {
        return { category: 'Low Stress', description: 'Your stress level is low. Keep up the great work!', rawColor: '#5EEAD4' };
    }
    if (score <= 26) {
        return { category: 'Moderate Stress', description: 'You have moderate stress. Our exercises can help.', rawColor: '#60A5FA' };
    }
    return { category: 'High Stress', description: 'Your results suggest high stress. We recommend our meditations.', rawColor: '#A78BFA' };
};

const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-gray-800/80 p-3 rounded-lg border border-vyoma-purple/50">
                <p className="label text-white font-bold">{`Day: ${label}`}</p>
                <p className="intro text-vyoma-purple">{`Score: ${payload[0].value}`}</p>
            </div>
        );
    }
    return null;
};

// Custom shape for rounded bars in the chart
const RoundedBar = (props) => {
    const { fill, x, y, width, height } = props;
    const radius = 6;
    return (
      <g>
        <path d={`M${x},${y + radius} A${radius},${radius} 0 0 1 ${x + radius},${y} L${x + width - radius},${y} A${radius},${radius} 0 0 1 ${x + width},${y + radius} L${x + width},${y + height} L${x},${y + height} Z`} fill={fill} />
      </g>
    );
};

const Dashboard = () => {
    // --- All Hooks must be called at the top level ---
    const { user } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [dashboardData, setDashboardData] = useState(null);
    const [loading, setLoading] = useState(true);

    const userName = useMemo(() => user?.displayName || 'Friend', [user]);

    const weekActivity = useMemo(() => {
        const activityByDate = new Map(
            dashboardData?.stats?.currentStreak?.weekActivity?.map(day => {
                const dateObj = new Date(day.date);
                if (!isNaN(dateObj)) {
                     const dateStr = dateObj.toISOString().split('T')[0];
                     return [dateStr, day];
                }
                return null;
            }).filter(Boolean) ?? []
        );

        const week = [];
        for (let i = 6; i >= 0; i--) {
            const date = new Date();
            date.setDate(date.getDate() - i);
            const dateString = date.toISOString().split('T')[0];
            const apiDay = activityByDate.get(dateString);
            week.push({ completed: apiDay?.completed ?? false, dayOfMonth: date.getDate() });
        }
        return week;
    }, [dashboardData]);
    
    const progressStats = useMemo(() => {
        const weekData = dashboardData?.progressChart?.weekData;
        if (!weekData || weekData.length === 0) {
            return { avg: 0, min: 0, max: 0, summary: "Take an assessment to track your progress." };
        }
        const scores = weekData.map(d => d.score);
        const avg = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
        const min = Math.min(...scores);
        const max = Math.max(...scores);

        let summary = "Your stress score has been stable this week. Consistency is key!";
        if(weekData.length > 1) {
            const firstScore = weekData[0].score;
            const lastScore = weekData[weekData.length - 1].score;
            if (lastScore < firstScore) {
                summary = `Great job! Your stress score has decreased by ${firstScore - lastScore} points this week.`;
            } else if (lastScore > firstScore) {
                summary = `Your score has increased by ${lastScore - firstScore} points. Remember to take time for our relaxation sessions.`;
            }
        }

        return { avg, min, max, summary };
    }, [dashboardData]);

    // --- useEffect for data fetching ---
    useEffect(() => {
        const fetchDashboardData = async () => {
            if (userName === 'Friend') {
                setLoading(false);
                return;
            }

            setLoading(true);
            try {
                const response = await fetch(`http://localhost:5000/api/assessment/dashboard?name=${encodeURIComponent(userName)}`);
                if (response.ok) {
                    const data = await response.json();
                    const enrichedRecommendations = data.recommendations.map(rec => {
                        const fullSession = allTherapySessions.find(s => s.id === rec.id);
                        return fullSession ? { ...rec, ...fullSession } : rec;
                    });
                    setDashboardData({ ...data, recommendations: enrichedRecommendations });
                } else {
                    console.warn(`API call failed: ${response.status}. Displaying default view.`);
                    setDashboardData(null);
                }
            } catch (error) {
                console.error("Failed to fetch dashboard data:", error);
                setDashboardData(null);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, [userName, location.state?.newScore]);

    // --- Event Handlers (No hooks inside) ---
    const handleStartAssessment = () => {
        navigate('/stress-assessment');
    };
    
    const handleStartSession = async (session) => {
        if (!user || !user.displayName) {
          console.warn('User not logged in.');
          alert('Please log in to start a session!');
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
          if (response.ok) console.log('✅ Activity logged.');
          else console.error(`Failed to log activity: ${response.status}`);
        } catch (error) {
          console.error('Error sending activity data:', error);
        } finally {
            navigate(`/therapy/${session.id}`, { state: { session } });
        }
    };

    // --- Render Functions (No hooks inside) ---
    const renderAssessmentCard = () => {
        if (!dashboardData || dashboardData.assessment.latestScore === null) {
            return (
                <Card className="p-8 bg-gradient-to-r from-vyoma-purple/20 to-vyoma-pink/20 border-2 border-vyoma-purple/50 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-vyoma-purple/20 to-transparent rounded-full blur-3xl" />
                    <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
                        <div className="w-20 h-20 bg-gradient-to-br from-vyoma-purple to-vyoma-pink rounded-2xl flex items-center justify-center animate-pulse flex-shrink-0">
                            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                        </div>
                        <div className="flex-grow text-center md:text-left">
                            <h3 className="text-2xl font-bold text-white">Unlock Your Personalized Dashboard</h3>
                            <p className="text-gray-300 mt-2 mb-4 max-w-xl">Take the 2-minute PSS-10 stress assessment to get your personalized dashboard and tailored VR therapy recommendations.</p>
                        </div>
                        <button onClick={handleStartAssessment} className="btn-primary flex-shrink-0 px-6 py-3">Start Assessment</button>
                    </div>
                </Card>
            );
        }

        const { assessment } = dashboardData;
        const stressDetails = getStressLevelDetails(assessment.latestScore);
        const scoreChange = assessment.previousScore !== null ? assessment.latestScore - assessment.previousScore : null;

        return (
            <Card className="p-8 bg-gray-900 border border-white/10 overflow-hidden">
                <div className="grid md:grid-cols-3 gap-8 items-center">
                    <div className="md:col-span-1 flex flex-col items-center justify-center text-center">
                        <div className="w-40 h-40 rounded-full flex flex-col items-center justify-center" style={{ backgroundColor: `${stressDetails.rawColor}25` }}>
                            <span className="text-6xl font-bold text-white tracking-tighter">{assessment.latestScore}</span>
                            <span className="text-gray-400 text-lg">/ 40</span>
                        </div>
                        <p className="font-semibold text-white mt-3 text-lg">Your PSS Score</p>
                    </div>
                    <div className="md:col-span-2 text-center md:text-left">
                        <p className="font-bold uppercase tracking-wider" style={{ color: stressDetails.rawColor }}>{stressDetails.category}</p>
                        <h3 className="text-3xl font-bold text-white mt-2">Assessment Result</h3>
                        <p className="text-gray-300 mt-3 max-w-lg">{stressDetails.description}</p>
                        <div className="mt-6 flex flex-col sm:flex-row items-center justify-center md:justify-start gap-6">
                            {scoreChange !== null && (
                                <div className={`px-3 py-1 rounded-full text-sm font-semibold flex items-center ${scoreChange > 0 ? 'bg-red-500/10 text-red-400' : 'bg-green-500/10 text-green-400'}`}>
                                    {scoreChange > 0 ? <span>▲</span> : <span>▼</span>}
                                    <span className="ml-1.5">{Math.abs(scoreChange)} point {scoreChange >= 0 ? 'increase' : 'decrease'}</span>
                                </div>
                            )}
                            <button onClick={handleStartAssessment} className="font-semibold py-2 px-5 rounded-lg transition-colors bg-white/10 hover:bg-white/20 text-white">
                                Retake Assessment
                            </button>
                        </div>
                    </div>
                </div>
            </Card>
        );
    };
    
    // --- Conditional Return for Loading State ---
    if (loading) return <LoadingSpinner />;

    const stats = dashboardData?.stats;
    const currentMonth = new Date().toLocaleString('default', { month: 'long' });

    return (
        <GridBackground className="min-h-screen">
            <Navbar transparent={true} />
            <main className="pt-28 pb-20 px-6">
                <div className="max-w-7xl mx-auto">
                    <header className="mb-8">
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">Welcome back, <span className="gradient-text">{dashboardData?.name || userName}</span></h1>
                        <p className="text-xl text-gray-400">Your immersive wellness journey continues here.</p>
                    </header>

                    <section className="mb-12">
                        {renderAssessmentCard()}
                    </section>

                    <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                         <Card className="p-6 group relative overflow-hidden">
                             <div className="absolute -top-1 -left-1 w-2/3 h-2/3 bg-gradient-to-br from-yellow-400 to-amber-500 opacity-0 group-hover:opacity-10 transition-opacity duration-300 blur-3xl"></div>
                             <div className="relative">
                                <div className="flex items-center justify-between mb-2">
                                    <h3 className="text-white font-semibold">Mindful Minutes</h3>
                                    <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-amber-500 rounded-lg flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-12"><svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg></div>
                                </div>
                                <span className="text-4xl font-bold text-white">{stats?.totalMinutes.value ?? 0}</span>
                                <div className={`flex items-center text-sm mt-1 ${stats?.totalMinutes.changeType === 'increase' ? 'text-teal-400' : 'text-red-400'}`}>
                                    <span>{stats?.totalMinutes.changeType === 'increase' ? '▲' : '▼'}</span>
                                    <span className="ml-1">{stats?.totalMinutes.changePercentage ?? 0}% vs last week</span>
                                </div>
                             </div>
                        </Card>
                         <Card className="p-6 group relative overflow-hidden">
                            <div className="absolute -top-1 -right-1 w-2/3 h-2/3 bg-gradient-to-bl from-lime-400 to-green-500 opacity-0 group-hover:opacity-10 transition-opacity duration-300 blur-3xl"></div>
                            <div className="relative">
                                <div className="flex items-center justify-between mb-2">
                                     <h3 className="text-white font-semibold">Sessions Taken</h3>
                                     <div className="w-10 h-10 bg-gradient-to-br from-lime-400 to-green-500 rounded-lg flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12"><svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg></div>
                                </div>
                                <span className="text-4xl font-bold text-white">{stats?.sessionsCompleted.value ?? 0}</span>
                                <div className={`flex items-center text-sm mt-1 ${stats?.sessionsCompleted.changeType === 'increase' ? 'text-teal-400' : 'text-red-400'}`}>
                                    <span>{stats?.sessionsCompleted.changeType === 'increase' ? '▲' : '▼'}</span>
                                    <span className="ml-1">{stats?.sessionsCompleted.change > 0 ? `+${stats?.sessionsCompleted.change}`: (stats?.sessionsCompleted.change ?? 0)} vs last week</span>
                                </div>
                            </div>
                        </Card>
                         <Card className="p-6 group relative overflow-hidden">
                             <div className="absolute -bottom-1 -right-1 w-2/3 h-2/3 bg-gradient-to-tl from-green-500 to-lime-400 opacity-0 group-hover:opacity-10 transition-opacity duration-300 blur-3xl"></div>
                             <div className="relative">
                                <div className="flex items-center justify-between mb-2">
                                    <h3 className="text-white font-semibold">{currentMonth} Streak</h3>
                                    <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-lime-400 rounded-lg flex items-center justify-center transition-transform duration-300 group-hover:scale-110"><svg className="w-5 h-5 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" /></svg></div>
                                </div>
                                <span className="text-4xl font-bold text-white">{stats?.currentStreak.days ?? 0} <span className="text-xl font-medium text-gray-400">days</span></span>
                                <div className="flex justify-between items-center mt-2">
                                    <button disabled className="p-1 rounded-full opacity-50 cursor-not-allowed"><ChevronLeftIcon /></button>
                                    {weekActivity.map((day, i) => (
                                        <div key={i} className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${day.completed ? 'bg-lime-400 text-black' : 'bg-white/10 text-gray-400'}`}>{day.dayOfMonth ?? ''}</div>
                                    ))}
                                    <button disabled className="p-1 rounded-full opacity-50 cursor-not-allowed"><ChevronRightIcon /></button>
                                </div>
                            </div>
                        </Card>
                    </section>
                    
                    <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <div className="lg:col-span-2 space-y-8">
                            <div>
                                <h2 className="text-2xl font-bold text-white mb-6">Your Next Immersive Experience</h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {(dashboardData?.recommendations || defaultRecommendations).map((session) => (
                                        <button key={session.id} onClick={() => handleStartSession(session)} className="group block rounded-2xl overflow-hidden shadow-lg hover:shadow-vyoma-purple/30 text-left">
                                            <div className="relative h-64 w-full overflow-hidden">
                                                <div 
                                                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110" 
                                                    style={{ backgroundImage: `url(${session.thumbnail})` }} 
                                                />
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                                                <div className="absolute top-4 left-4"><span className="px-3 py-1 bg-black/40 text-white text-xs font-bold rounded-full">{session.category}</span></div>
                                                <div className="absolute inset-0 p-5 flex flex-col justify-end">
                                                    <h3 className="text-xl font-bold text-white">{session.title}</h3>
                                                    <div className="flex items-center justify-between text-gray-300 mt-3">
                                                        <span>{session.duration}</span>
                                                        <div className="w-10 h-10 bg-lime-400 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform group-hover:scale-110"><PlayIcon /></div>
                                                    </div>
                                                </div>
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div>
                                <Card className="p-6">
                                    <div className="flex justify-between items-center mb-4">
                                        <h2 className="text-2xl font-bold text-white">Your Progress</h2>
                                    </div>

                                    {dashboardData?.progressChart?.weekData?.length > 0 ? (
                                        <>
                                            <div className="grid grid-cols-3 gap-4 text-center mb-4 border-b border-white/10 pb-4">
                                                <div>
                                                    <div className="text-sm text-gray-400">Avg Score</div>
                                                    <div className="text-2xl font-bold text-white">{progressStats.avg}</div>
                                                </div>
                                                <div>
                                                    <div className="text-sm text-gray-400">Lowest</div>
                                                    <div className="text-2xl font-bold text-green-400">{progressStats.min}</div>
                                                </div>
                                                <div>
                                                    <div className="text-sm text-gray-400">Highest</div>
                                                    <div className="text-2xl font-bold text-red-400">{progressStats.max}</div>
                                                </div>
                                            </div>
                                            <div className="h-64">
                                                <ResponsiveContainer width="100%" height="100%">
                                                    <BarChart data={dashboardData.progressChart.weekData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                                        <defs>
                                                            <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                                                                <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.8}/>
                                                                <stop offset="95%" stopColor="#EC4899" stopOpacity={0.4}/>
                                                            </linearGradient>
                                                        </defs>
                                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
                                                        <XAxis dataKey="day" stroke="rgba(255, 255, 255, 0.5)" />
                                                        <YAxis stroke="rgba(255, 255, 255, 0.5)" domain={[0, 40]}/>
                                                        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(139, 92, 246, 0.1)' }}/>
                                                        
                                                        <ReferenceArea y1={0} y2={13} fill="rgba(94, 234, 212, 0.1)" strokeOpacity={0} />
                                                        <ReferenceArea y1={14} y2={26} fill="rgba(96, 165, 250, 0.1)" strokeOpacity={0} />
                                                        <ReferenceArea y1={27} y2={40} fill="rgba(167, 139, 250, 0.1)" strokeOpacity={0} />

                                                        <Bar dataKey="score" fill="url(#barGradient)" shape={<RoundedBar />} />
                                                    </BarChart>
                                                </ResponsiveContainer>
                                            </div>
                                            <p className="text-center text-gray-400 text-sm mt-4">{progressStats.summary}</p>
                                        </>
                                    ) : (
                                        <div className="h-80 flex flex-col items-center justify-center text-gray-400">
                                            <svg className="w-16 h-16 text-gray-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
                                            Take an assessment to see your progress chart.
                                        </div>
                                    )}
                                </Card>
                            </div>
                        </div>
                        
                        <aside className="space-y-6">
                            <Card className="p-6">
                                <div className="flex justify-between items-center mb-4">
                                    <h3 className="text-xl font-bold text-white">Recent Activity</h3>
                                    <CalendarIcon />
                                </div>
                                <div className="space-y-2">
                                     {dashboardData?.recentActivity?.length > 0 ? dashboardData.recentActivity.slice(0, 5).map(activity => {
                                         const session = allTherapySessions.find(s => s.id === activity.id);
                                         return (
                                            <button key={activity._id} onClick={() => session && navigate(`/therapy/${session.id}`, { state: { session } })} className="w-full text-left p-2 hover:bg-white/5 rounded-lg transition-colors disabled:opacity-50" disabled={!session}>
                                                <div className="flex items-center justify-between">
                                                    <div className="flex items-center space-x-4">
                                                        <div className="p-3 bg-gray-800 rounded-xl"><PlayIcon /></div>
                                                        <div>
                                                            <p className="font-semibold text-white">{activity.title}</p>
                                                            <p className="text-sm text-gray-400">{activity.category} &bull; {activity.duration}</p>
                                                        </div>
                                                    </div>
                                                    <RightArrowIcon />
                                                </div>
                                            </button>
                                         );
                                     }) : (
                                        <p className="text-gray-400 text-sm">Complete a session to see your recent activity.</p>
                                     )}
                                </div>
                            </Card>
                            <Card className="p-6">
                                <h3 className="text-xl font-bold text-white mb-4">Things To Do</h3>
                                <div className="space-y-4">
                                    {thingsToDoData.map((item, index) => (
                                        <div key={index} className="flex space-x-4">
                                            <div className="flex-shrink-0 mt-1"><CheckCircleIcon /></div>
                                            <div>
                                                <p className="font-bold text-lime-400">{item.time}: <span className="text-white font-semibold">{item.title}</span></p>
                                                <p className="text-gray-400 text-sm">{item.description}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </Card>
                        </aside>
                    </section>
                </div>
            </main>
            <Footer />
            <style jsx global>{`
                :root { --vyoma-purple: #8B5CF6; --vyoma-pink: #EC4899; }
                .btn-primary { background-image: linear-gradient(to right, #8B5CF6, #EC4899); color: white; font-weight: bold; border-radius: 9999px; }
                .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 6px 20px 0 rgba(236, 72, 153, 0.5); }
                .gradient-text { background: -webkit-linear-gradient(45deg, #8B5CF6, #EC4899); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
            `}</style>
        </GridBackground>
    );
};

export default Dashboard;

