
import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import SocialProof from './components/SocialProof';
import WhatWeBuild from './components/WhatWeBuild';
import WhyTemponex from './components/WhyTemponex';
import HowItWorks from './components/HowItWorks';
import Booking from './components/Booking';
import FounderStories from './components/CaseStudies';
import Pricing from './components/Pricing';
import FoundersNote from './components/FoundersNote';
import FAQ from './components/FAQ';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import Dashboard from './components/Dashboard';

const LandingPage: React.FC<{ onNavigate: (sectionId: string) => void }> = ({ onNavigate }) => (
    <>
        <Hero onNavigate={onNavigate} />
        <SocialProof />
        <WhatWeBuild />
        <WhyTemponex />
        <HowItWorks />
        <FounderStories />
        <Pricing onNavigate={onNavigate} />
        <Booking />
        <FoundersNote />
        <FAQ />
        <FinalCTA onNavigate={onNavigate} />
    </>
);

const App: React.FC = () => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [scrollProgress, setScrollProgress] = useState(0);
    const [showBackToTop, setShowBackToTop] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                    }
                });
            },
            {
                threshold: 0.1,
            }
        );

        const targets = document.querySelectorAll('.fade-in-up');
        targets.forEach((target) => observer.observe(target));

        const handleScroll = () => {
            const totalHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const progress = (window.scrollY / totalHeight) * 100;
            setScrollProgress(progress);
            
            if (window.scrollY > 500) {
                setShowBackToTop(true);
            } else {
                setShowBackToTop(false);
            }
        };

        window.addEventListener('scroll', handleScroll);

        return () => {
            targets.forEach((target) => observer.unobserve(target));
            window.removeEventListener('scroll', handleScroll);
        };
    }, [isAuthenticated]); // Re-run when auth state changes to apply to new components

    const scrollToSection = (sectionId: string) => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    };
    
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleLogin = () => setIsAuthenticated(true);
    const handleLogout = () => setIsAuthenticated(false);

    return (
        <div className="bg-[#0A102F] text-slate-300 antialiased selection:bg-blue-500/30 min-h-screen flex flex-col">
            <div id="scroll-progress" style={{ width: `${scrollProgress}%` }}></div>
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
                <div className="absolute top-0 left-0 w-full h-[600px] bg-gradient-to-b from-[#101844] to-[#0A102F]"></div>
            </div>
            
            <div className="relative z-10 flex flex-col flex-grow">
                <Header 
                    onNavigate={scrollToSection} 
                    isAuthenticated={isAuthenticated}
                    onLogin={handleLogin}
                    onLogout={handleLogout}
                />
                <main className="flex-grow">
                    {isAuthenticated ? (
                        <Dashboard />
                    ) : (
                        <LandingPage onNavigate={scrollToSection} />
                    )}
                </main>
                <Footer />
            </div>

            <button
                onClick={scrollToTop}
                className={`fixed bottom-8 right-8 z-50 p-3 rounded-full bg-blue-600 text-white shadow-lg hover:bg-blue-500 transition-all duration-300 transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-blue-600/30 ${showBackToTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}`}
                aria-label="Back to top"
            >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18"></path></svg>
            </button>
        </div>
    );
};

export default App;
