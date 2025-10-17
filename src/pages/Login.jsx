import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import GridBackground from '../components/GridBackground'; // Import GridBackground

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [isMounted, setIsMounted] = useState(false);
    const { login, signInWithGoogle } = useAuth();
    const navigate = useNavigate();
    
    useEffect(() => {
        setIsMounted(true);
    }, []);


    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!email || !password) {
            setError('Please fill in all fields');
            return;
        }

        setLoading(true);
        try {
            await login(email, password);
            console.log('✅ Sign in successful, navigating...');
            navigate('/dashboard', { replace: true });
        } catch (error) {
            console.error('Sign in error:', error);
            setError(getErrorMessage(error.code));
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleSignIn = async () => {
        setError('');
        setLoading(true);
        try {
            await signInWithGoogle();
            console.log('✅ Google sign-in successful, navigating...');
            navigate('/dashboard', { replace: true });
        } catch (error) {
            console.error('Google sign-in error:', error);
            setError(getErrorMessage(error.code));
        } finally {
            setLoading(false);
        }
    };

    const getErrorMessage = (errorCode) => {
        switch (errorCode) {
            case 'auth/user-not-found':
            case 'auth/wrong-password':
            case 'auth/invalid-credential':
                return 'Invalid credentials. Please check your email and password.';
            case 'auth/invalid-email':
                return 'Invalid email address format.';
            case 'auth/too-many-requests':
                return 'Too many failed attempts. Please try again later.';
            case 'auth/popup-closed-by-user':
                return 'Sign-in cancelled. Please try again.';
            default:
                return 'Sign-in failed. Please check your credentials and try again.';
        }
    };

    return (
        <GridBackground className="min-h-screen">
            <Navbar transparent={true} />
            <div className={`min-h-screen flex items-center justify-center px-6 pt-28 pb-12 transition-opacity duration-1000 ${isMounted ? 'opacity-100' : 'opacity-0'}`}>
                <div className="w-full max-w-6xl grid md:grid-cols-2 gap-16 items-center">
                    {/* Left Side - Branding */}
                    <div className="hidden md:block animate-slide-in-left">
                        <h1 className="text-6xl font-bold gradient-text mb-6">
                            Welcome Back
                        </h1>
                        <p className="text-xl text-gray-300 mb-10 max-w-md">
                            Step back into your immersive journey to mental wellness.
                        </p>
                        <div className="space-y-6">
                            <div className="flex items-center space-x-4">
                                <div className="w-12 h-12 bg-vyoma-green/20 border border-vyoma-green/30 rounded-full flex items-center justify-center flex-shrink-0">
                                    <svg className="w-6 h-6 text-vyoma-green" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                                </div>
                                <span className="text-gray-300">Immerse yourself in personalized VR therapy sessions.</span>
                            </div>
                            <div className="flex items-center space-x-4">
                                <div className="w-12 h-12 bg-vyoma-green/20 border border-vyoma-green/30 rounded-full flex items-center justify-center flex-shrink-0">
                                    <svg className="w-6 h-6 text-vyoma-green" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
                                </div>
                                <span className="text-gray-300">Track your progress with insightful, dynamic feedback.</span>
                            </div>
                            <div className="flex items-center space-x-4">
                                <div className="w-12 h-12 bg-vyoma-green/20 border border-vyoma-green/30 rounded-full flex items-center justify-center flex-shrink-0">
                                    <svg className="w-6 h-6 text-vyoma-green" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                </div>
                                <span className="text-gray-300">Discover new worlds designed for relaxation and growth.</span>
                            </div>
                        </div>
                    </div>

                    {/* Right Side - Login Form */}
                    <div className="bg-gray-900/40 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl shadow-black/40 animate-slide-in-right">
                        <div className="mb-8 text-center">
                            <h2 className="text-3xl font-bold text-white">Sign In</h2>
                            <p className="text-gray-400 mt-2">to enter your virtual sanctuary</p>
                        </div>

                        {error && (
                            <div className="bg-red-500/20 border border-red-500 text-red-300 px-4 py-3 rounded-lg mb-6 animate-shake">
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div>
                                <label className="block text-gray-400 mb-2 font-medium">Email Address</label>
                                <div className="relative">
                                    <svg className="w-6 h-6 text-gray-500 absolute top-1/2 left-4 transform -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.206" /></svg>
                                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-white/5 border-2 border-white/10 rounded-xl px-4 py-3 pl-12 text-white placeholder-gray-500 focus:outline-none focus:border-vyoma-purple/50 focus:ring-2 focus:ring-vyoma-purple/50 transition-colors" placeholder="you@example.com" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-gray-400 mb-2 font-medium">Password</label>
                                <div className="relative">
                                    <svg className="w-6 h-6 text-gray-500 absolute top-1/2 left-4 transform -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full bg-white/5 border-2 border-white/10 rounded-xl px-4 py-3 pl-12 text-white placeholder-gray-500 focus:outline-none focus:border-vyoma-purple/50 focus:ring-2 focus:ring-vyoma-purple/50 transition-colors" placeholder="••••••••" />
                                </div>
                            </div>
                           
                            <Button type="submit" variant="primary" className="w-full !py-3" disabled={loading}>
                                {loading ? 'Signing In...' : 'Sign In'}
                            </Button>
                        </form>

                        <div className="mt-6 text-center">
                            <p className="text-gray-400">
                                Don't have an account?{' '}
                                <Link to="/signup" className="text-vyoma-green hover:text-vyoma-lime font-semibold transition-colors">Sign Up</Link>
                            </p>
                        </div>

                        <div className="my-6 flex items-center">
                            <div className="flex-grow border-t border-white/10"></div>
                            <span className="flex-shrink mx-4 text-gray-500 text-sm">Or continue with</span>
                            <div className="flex-grow border-t border-white/10"></div>
                        </div>
                        
                        <button onClick={handleGoogleSignIn} disabled={loading} className="w-full bg-white text-gray-800 font-semibold rounded-xl px-4 py-3 flex items-center justify-center space-x-2 hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed transform hover:-translate-y-1">
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
                            <span>{loading ? 'Signing in...' : 'Continue with Google'}</span>
                        </button>
                    </div>
                </div>
            </div>
            
            <style>{`
                .animate-slide-in-left {
                    animation: slide-in-left 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) both;
                }
                @keyframes slide-in-left {
                    from { opacity: 0; transform: translateX(-50px); }
                    to { opacity: 1; transform: translateX(0); }
                }
                .animate-slide-in-right {
                    animation: slide-in-right 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) both;
                }
                @keyframes slide-in-right {
                    from { opacity: 0; transform: translateX(50px); }
                    to { opacity: 1; transform: translateX(0); }
                }
                .animate-shake {
                    animation: shake 0.5s cubic-bezier(.36,.07,.19,.97) both;
                }
                @keyframes shake {
                    10%, 90% { transform: translate3d(-1px, 0, 0); }
                    20%, 80% { transform: translate3d(2px, 0, 0); }
                    30%, 50%, 70% { transform: translate3d(-4px, 0, 0); }
                    40%, 60% { transform: translate3d(4px, 0, 0); }
                }
            `}</style>
        </GridBackground>
    );
};

export default Login;

