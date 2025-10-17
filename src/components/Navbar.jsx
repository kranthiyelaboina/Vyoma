import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import TherapyModeSelector from './TherapyModeSelector';
import headsetIcon from '../assets/headset.png';

const NavLink = ({ to, children }) => {
    const location = useLocation();
    const isActive = location.pathname.startsWith(to);

    return (
        <Link 
            to={to} 
            className={`transition-colors duration-200 ${isActive ? 'text-vyoma-green font-semibold' : 'text-white hover:text-vyoma-green'}`}
        >
            {children}
        </Link>
    );
};

const Navbar = ({ transparent = false }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isSelectorOpen, setIsSelectorOpen] = useState(false);
    const { isAuthenticated, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const handleGuidedTherapyClick = () => {
        setIsSelectorOpen(true);
    };

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 ${transparent ? 'bg-black/60 backdrop-blur-md' : 'bg-vyoma-gray'} transition-all duration-300`}>
            <div className="max-w-7xl mx-auto px-6 lg:px-12">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-vyoma-purple to-vyoma-pink rounded-xl flex items-center justify-center p-1.5">
                            <img src={headsetIcon} alt="VR Headset" className="w-full h-full object-contain" />
                        </div>
                        <div className="text-2xl font-bold gradient-text">VYOMA</div>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-8">
                        <NavLink to="/dashboard">Dashboard</NavLink>
                        <button 
                            onClick={handleGuidedTherapyClick}
                            className="text-white hover:text-vyoma-green transition-colors duration-200"
                        >
                            Therapy Session
                        </button>
                        <NavLink to="/products">Products</NavLink>
                        <NavLink to="/blogs">Blogs</NavLink>
                        <NavLink to="/support">Support</NavLink>
                    </div>

                    {/* Right side buttons */}
                    <div className="hidden md:flex items-center space-x-4">
                        {isAuthenticated ? (
                            <>
                                <button
                                        onClick={handleLogout}
                                        className="w-full btn-primary py-2"
                                    >
                                        Logout
                                    </button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="text-white hover:text-vyoma-green transition-colors duration-200">
                                    Log In
                                </Link>
                                <Link to="/signup" className="btn-primary px-5 py-2">
                                    Join Now
                                </Link>
                            </>
                        )}
                    </div>

                    {/* Mobile menu button */}
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="md:hidden text-white p-2"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            {isMenuOpen ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                </div>

                {/* Mobile Menu */}
                {isMenuOpen && (
                    <div className="md:hidden pb-6 space-y-4">
                        <Link to="/dashboard" className="block text-white hover:text-vyoma-green transition-colors duration-200">
                            Dashboard
                        </Link>
                        <button 
                            onClick={() => {
                                handleGuidedTherapyClick();
                                setIsMenuOpen(false);
                            }}
                            className="block text-white hover:text-vyoma-green transition-colors duration-200 text-left"
                        >
                            Therapy Session
                        </button>
                        <Link to="/products" className="block text-white hover:text-vyoma-green transition-colors duration-200">
                            Products
                        </Link>
                        <Link to="/blogs" className="block text-white hover:text-vyoma-green transition-colors duration-200">
                            Blogs
                        </Link>
                        <Link to="/support" className="block text-white hover:text-vyoma-green transition-colors duration-200">
                            Support
                        </Link>
                        {isAuthenticated ? (
                            <>
                                <div className="border-t border-white/20 pt-4">
                                    <button
                                        onClick={handleLogout}
                                        className="w-full btn-primary py-2"
                                    >
                                        Logout
                                    </button>
                                </div>
                            </>
                        ) : (
                            <div className="border-t border-white/20 pt-4 flex items-center space-x-4">
                                <Link to="/login" className="flex-1 text-center text-white hover:text-vyoma-green transition-colors duration-200 bg-white/10 py-2 rounded-full">
                                    Log In
                                </Link>
                                <Link to="/signup" className="flex-1 text-center btn-primary py-2 rounded-full">
                                    Join Now
                                </Link>
                            </div>
                        )}
                    </div>
                )}
            </div>

            {/* Therapy Mode Selector Modal */}
            <TherapyModeSelector 
                isOpen={isSelectorOpen} 
                onClose={() => setIsSelectorOpen(false)} 
            />
        </nav>
    );
};

export default Navbar;

