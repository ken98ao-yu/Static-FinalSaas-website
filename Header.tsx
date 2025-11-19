
import React, { useState, useEffect } from 'react';

interface HeaderProps {
    onNavigate: (sectionId: string) => void;
    isAuthenticated: boolean;
    onLogin: () => void;
    onLogout: () => void;
}

const TemponexLogo = () => {
    const finalTagline = "SHIP THE FUTURE, FAST.";
    const [tagline, setTagline] = useState(finalTagline);

    useEffect(() => {
        // #6 Data Stream Tagline Effect
        // Scrambles the text on mount and decodes it over time
        const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_!@#%&";
        let iterations = 0;
        
        const interval = setInterval(() => {
            setTagline(prev => 
                finalTagline
                    .split("")
                    .map((letter, index) => {
                        if (index < iterations) {
                            return finalTagline[index];
                        }
                        // Preserve spaces and punctuation for better readability during scramble
                        if (letter === " " || letter === "." || letter === ",") return letter;
                        return chars[Math.floor(Math.random() * chars.length)];
                    })
                    .join("")
            );
            
            if (iterations >= finalTagline.length) {
                clearInterval(interval);
            }
            
            // Controls the speed of decoding
            iterations += 1/3; 
        }, 30);

        return () => clearInterval(interval);
    }, []);

    return (
        <svg viewBox="0 0 340 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-10 md:h-12 w-auto transition-opacity hover:opacity-90" aria-label="Temponex Logo">
            <defs>
                {/* #4 Gradient Text Masking: White to Silver */}
                <linearGradient id="textGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="white" />
                    <stop offset="100%" stopColor="#cbd5e1" /> {/* slate-300 */}
                </linearGradient>

                {/* #1 Energy Surge Gradient: Moving beam of light */}
                <linearGradient id="surgeGradient" gradientUnits="userSpaceOnUse" x1="-100" y1="0" x2="0" y2="80">
                    <stop offset="0%" stopColor="rgba(255,255,255,0)" />
                    <stop offset="45%" stopColor="rgba(255,255,255,0)" />
                    <stop offset="50%" stopColor="rgba(255,255,255,0.8)" />
                    <stop offset="55%" stopColor="rgba(255,255,255,0)" />
                    <stop offset="100%" stopColor="rgba(255,255,255,0)" />
                    {/* Moves the gradient across the X axis - Adjusted range for full sweep */}
                    <animateTransform 
                        attributeName="gradientTransform" 
                        type="translate" 
                        from="-50 0" 
                        to="250 0" 
                        dur="6s" 
                        repeatCount="indefinite" 
                    />
                </linearGradient>
            </defs>

            <style>{`
                /* #3 Neon Bloom: Breathing glow effect */
                .logo-icon-base {
                    animation: neon-breathe 4s ease-in-out infinite;
                }
                @keyframes neon-breathe {
                    0%, 100% { filter: drop-shadow(0 0 2px rgba(59, 130, 246, 0.4)); }
                    50% { filter: drop-shadow(0 0 10px rgba(59, 130, 246, 0.7)); }
                }
            `}</style>

            {/* Icon Group with Neon Bloom */}
            <g className="logo-icon-base">
                 {/* Base Solid Fill - Slightly off-white so the white surge is visible */}
                <path 
                    d="M10 12 L 75 12 L 50 82 L 30 82 L 53 34 L 0 34 L 10 12 Z" 
                    fill="#e2e8f0" 
                />
                {/* #1 Energy Surge Overlay - Standard blending for brightness */}
                <path 
                    d="M10 12 L 75 12 L 50 82 L 30 82 L 53 34 L 0 34 L 10 12 Z" 
                    fill="url(#surgeGradient)"
                />
            </g>
            
            {/* #4 Wordmark with Gradient Fill */}
            <text 
                x="90" 
                y="48" 
                fontFamily="'Inter', sans-serif" 
                fontSize="40" 
                fontWeight="900" 
                fill="url(#textGradient)" 
                letterSpacing="-1.0"
            >
                Temponex
            </text>
            
            {/* #6 Tagline with Data Stream Effect */}
            <text 
                x="90" 
                y="69" 
                fontFamily="'Inter', sans-serif" 
                fontSize="11" 
                fontWeight="700" 
                fill="currentColor" 
                letterSpacing="2.0"
                className="text-slate-300"
            >
                {tagline}
            </text>
        </svg>
    );
};

const Header: React.FC<HeaderProps> = ({ onNavigate, isAuthenticated, onLogin, onLogout }) => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { id: 'how-it-works', label: 'How it works' },
        { id: 'what-we-build', label: 'What we build' },
        { id: 'pricing', label: 'Pricing' },
        { id: 'faq', label: 'FAQ' },
    ];
    
    const handleLinkClick = (id: string) => {
        onNavigate(id);
        setIsMenuOpen(false);
    };

    return (
        <header className={`sticky top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled || isMenuOpen ? 'bg-[#0A102F]/80 backdrop-blur-lg border-b border-slate-800 shadow-lg' : 'bg-transparent'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                        <TemponexLogo />
                    </div>
                    
                    <div className="hidden md:flex items-center space-x-6">
                        {!isAuthenticated ? (
                            <>
                                {navLinks.map((link) => (
                                    <button key={link.id} onClick={() => handleLinkClick(link.id)} className="text-slate-300 hover:text-white transition-colors duration-200">
                                        {link.label}
                                    </button>
                                ))}
                                <div className="w-px h-6 bg-slate-700"></div>
                                <button onClick={onLogin} className="text-slate-300 hover:text-white font-semibold transition-colors duration-200">
                                    Log In
                                </button>
                                <button onClick={onLogin} className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-5 rounded-lg transition-all duration-300 transform hover:scale-105">
                                    Sign Up
                                </button>
                            </>
                        ) : (
                            <>
                                <span className="text-white font-semibold">Dashboard</span>
                                <div className="w-px h-6 bg-slate-700"></div>
                                <button onClick={onLogout} className="bg-slate-800/80 hover:bg-slate-700 text-white font-semibold py-2 px-5 rounded-lg transition-colors duration-300">
                                    Log Out
                                </button>
                            </>
                        )}
                    </div>

                    <div className="md:hidden flex items-center">
                        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-slate-300 hover:text-white focus:outline-none">
                            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                {isMenuOpen ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
                                )}
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
            {isMenuOpen && (
                <div className="md:hidden bg-[#0A102F]/95 backdrop-blur-lg pb-4">
                    <nav className="flex flex-col items-center space-y-2 px-4 pt-2 pb-3">
                         {!isAuthenticated ? (
                            <>
                                {navLinks.map((link) => (
                                     <button key={link.id} onClick={() => handleLinkClick(link.id)} className="text-slate-300 hover:text-white block w-full text-center py-2 rounded-md text-base font-medium">
                                        {link.label}
                                    </button>
                                ))}
                                <div className="border-t border-slate-700 w-full my-2"></div>
                                <button onClick={() => { onLogin(); setIsMenuOpen(false); }} className="text-slate-300 hover:text-white block w-full text-center py-2 rounded-md text-base font-medium">
                                    Log In
                                </button>
                                <button onClick={() => { onLogin(); setIsMenuOpen(false); }} className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 w-full mt-2">
                                    Sign Up
                                </button>
                            </>
                        ) : (
                            <>
                                <span className="text-white font-semibold py-2">Dashboard</span>
                                <div className="border-t border-slate-700 w-full my-2"></div>
                                <button onClick={() => { onLogout(); setIsMenuOpen(false); }} className="bg-slate-800/80 hover:bg-slate-700 text-white font-semibold py-3 rounded-lg w-full">
                                    Log Out
                                </button>
                            </>
                        )}
                    </nav>
                </div>
            )}
        </header>
    );
};

export default Header;
