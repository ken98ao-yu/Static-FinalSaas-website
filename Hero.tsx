
import React, { useMemo } from 'react';

interface HeroProps {
    onNavigate: (sectionId: string) => void;
}

const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
    const nextQuarterDisplay = useMemo(() => {
        const now = new Date();
        const currentMonth = now.getMonth(); // 0-11
        const currentYear = now.getFullYear();
        
        // Calculate current quarter (1-4)
        // Jan(0)-Mar(2) = Q1
        // Apr(3)-Jun(5) = Q2
        // Jul(6)-Sep(8) = Q3
        // Oct(9)-Dec(11) = Q4
        const currentQuarter = Math.floor(currentMonth / 3) + 1;
        
        let nextQuarter = currentQuarter + 1;
        let nextQuarterYear = currentYear;
        
        // If next quarter exceeds 4, wrap to Q1 of next year
        if (nextQuarter > 4) {
            nextQuarter = 1;
            nextQuarterYear += 1;
        }
        
        return `Q${nextQuarter} ${nextQuarterYear}`;
    }, []);

    return (
        <section className="relative pt-32 pb-16 md:pt-48 md:pb-32 overflow-hidden min-h-[90vh] flex flex-col justify-center">
             <div className="hero-grid-bg"></div>
             {/* Dynamic Background Orbs */}
             <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[70%] md:w-[40%] h-[40%] rounded-full bg-blue-500/10 blur-[80px] md:blur-[100px] animate-pulse-slow"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[70%] md:w-[40%] h-[40%] rounded-full bg-purple-500/10 blur-[80px] md:blur-[100px] animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
             </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    {/* Left Column: Text Content */}
                    <div className="text-center lg:text-left animate-fade-in-up relative z-10" style={{ animationDelay: '0.2s' }}>
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-medium mb-6 md:mb-8 animate-fade-in-up hover:bg-blue-500/20 transition-colors cursor-default w-auto mx-auto lg:mx-0" style={{ animationDelay: '0.1s' }}>
                            <span className="relative flex h-2 w-2">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                            </span>
                            Accepting New Projects for {nextQuarterDisplay}
                        </div>
                        <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white leading-tight tracking-tighter mb-6">
                            Ship Your MVP in <br className="hidden lg:block" />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-blue-400 bg-[length:200%_auto] animate-gradient-x">
                                6–8 Weeks
                            </span>
                            {" "}with AI
                        </h1>
                        <p className="max-w-xl mx-auto lg:mx-0 text-base sm:text-lg md:text-xl text-slate-400 mb-8 md:mb-10 leading-relaxed">
                            Temponex is an AI-first product studio. We replace expensive agencies with intelligent automation and lean execution to turn your idea into a working product fast.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                            <button 
                                onClick={() => onNavigate('booking')} 
                                className="group relative w-full sm:w-auto bg-blue-600 hover:bg-blue-500 text-white font-semibold py-3.5 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg shadow-blue-600/25 overflow-hidden"
                            >
                                <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shimmer"></div>
                                <span className="relative z-10 flex items-center justify-center gap-2">
                                    Start Your MVP
                                    <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path></svg>
                                </span>
                            </button>
                            <button 
                                onClick={() => onNavigate('booking')} 
                                className="w-full sm:w-auto bg-slate-800/50 hover:bg-slate-800 text-white font-semibold py-3.5 px-8 rounded-lg border border-slate-700 hover:border-slate-600 transition-all duration-300 backdrop-blur-sm"
                            >
                                Book a Strategy Call
                            </button>
                        </div>
                        
                        {/* Trust Indicators */}
                        <div className="mt-8 md:mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-3 text-slate-500 text-sm font-medium">
                            <div className="flex items-center gap-2">
                                <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                <span>Fixed Price & Timeline</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                <span>Full IP Ownership</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                <span>Scalable Tech Stack</span>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Visuals */}
                    <div className="relative animate-fade-in-up mt-8 lg:mt-0 flex justify-center lg:justify-end" style={{ animationDelay: '0.4s' }}>
                        {/* Scale down wrapper for mobile to prevent cutoff */}
                        <div className="transform scale-[0.85] sm:scale-100 transition-transform duration-300 origin-center">
                             <div className="relative w-[340px] h-[340px] sm:w-[500px] sm:h-[450px]">
                                
                                {/* Center Glow */}
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[250px] sm:w-[300px] h-[250px] sm:h-[300px] bg-blue-500/20 rounded-full blur-[80px] -z-10 animate-pulse-slow"></div>

                                {/* Connecting Lines (SVG) */}
                                <svg className="absolute inset-0 w-full h-full z-0 pointer-events-none overflow-visible">
                                    <defs>
                                        <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                            <stop offset="0%" stopColor="rgba(59, 130, 246, 0)" />
                                            <stop offset="50%" stopColor="rgba(59, 130, 246, 0.5)" />
                                            <stop offset="100%" stopColor="rgba(59, 130, 246, 0)" />
                                        </linearGradient>
                                    </defs>
                                    <path d="M50,50 Q150,100 250,225" fill="none" stroke="url(#lineGradient)" strokeWidth="2" className="animate-dash-flow" strokeDasharray="10 5" />
                                    <path d="M250,225 Q350,350 450,400" fill="none" stroke="url(#lineGradient)" strokeWidth="2" className="animate-dash-flow" strokeDasharray="10 5" />
                                </svg>

                                {/* Card 1: Timeline (Top Left) */}
                                <div className="absolute top-0 left-0 z-10 w-44 sm:w-64 p-3 sm:p-5 bg-slate-900/80 backdrop-blur-xl border border-slate-700/50 rounded-2xl shadow-2xl animate-float" style={{ animationDuration: '6s' }}>
                                    <div className="flex items-center justify-between mb-2">
                                        <div className="flex items-center gap-2">
                                            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                                            <p className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-wider">Velocity</p>
                                        </div>
                                        <span className="text-[10px] sm:text-xs font-mono text-slate-500">v2.4</span>
                                    </div>
                                    <p className="text-xl sm:text-3xl font-bold text-white mb-1">6–8 Weeks</p>
                                    <p className="text-[10px] sm:text-xs text-slate-400">Avg. time to market</p>
                                    <div className="mt-3 h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                                        <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 w-[85%] rounded-full animate-grow-bar"></div>
                                    </div>
                                </div>

                                {/* Card 2: Center "Core" (Center) */}
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-52 sm:w-72 p-4 sm:p-6 bg-gradient-to-b from-slate-800 to-slate-900 border border-blue-500/30 rounded-2xl shadow-[0_0_50px_rgba(59,130,246,0.15)] animate-float" style={{ animationDuration: '8s', animationDelay: '1s' }}>
                                    <div className="absolute inset-0 bg-blue-500/5 rounded-2xl animate-pulse"></div>
                                    <div className="relative flex items-center gap-3 sm:gap-4 mb-4">
                                        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-blue-600/20 flex items-center justify-center border border-blue-500/30 flex-shrink-0">
                                            <svg className="w-5 h-5 sm:w-6 sm:h-6 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                                        </div>
                                        <div>
                                            <p className="text-sm font-semibold text-white leading-tight">AI Automation</p>
                                            <p className="text-xs text-slate-400">Processing...</p>
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <div className="flex items-center justify-between text-xs text-slate-500">
                                            <span>Ingesting</span>
                                            <span className="text-blue-400">Done</span>
                                        </div>
                                        <div className="flex items-center justify-between text-xs text-slate-500">
                                            <span>Generating UI</span>
                                            <span className="text-blue-400 animate-pulse">Processing...</span>
                                        </div>
                                        <div className="flex items-center justify-between text-xs text-slate-500">
                                            <span>Deploying</span>
                                            <span className="text-slate-600">Pending</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Card 3: Stack (Bottom Right) */}
                                <div className="absolute bottom-0 right-0 z-10 w-44 sm:w-64 p-3 sm:p-5 bg-slate-900/80 backdrop-blur-xl border border-slate-700/50 rounded-2xl shadow-2xl animate-float" style={{ animationDuration: '7s', animationDelay: '2s' }}>
                                    <p className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Tech Stack</p>
                                    <div className="flex flex-wrap gap-2">
                                        <span className="px-2 py-1 rounded bg-slate-800 border border-slate-700 text-[10px] sm:text-xs text-slate-300">Next.js</span>
                                        <span className="px-2 py-1 rounded bg-slate-800 border border-slate-700 text-[10px] sm:text-xs text-slate-300">Supabase</span>
                                        <span className="px-2 py-1 rounded bg-slate-800 border border-slate-700 text-[10px] sm:text-xs text-slate-300">OpenAI</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                 {/* Scroll Indicator - Visible on all screens now */}
                 <div className="absolute bottom-4 md:bottom-8 left-1/2 -translate-x-1/2 animate-bounce flex flex-col items-center gap-2 opacity-60 hover:opacity-100 transition-opacity cursor-pointer" onClick={() => onNavigate('social-proof')}>
                    <span className="text-[10px] md:text-xs text-slate-500 font-medium uppercase tracking-widest">Scroll</span>
                    <svg className="w-4 h-4 md:w-5 md:h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path></svg>
                 </div>
            </div>
            <style>{`
                @keyframes float {
                    0% { transform: translateY(0px); }
                    50% { transform: translateY(-15px); }
                    100% { transform: translateY(0px); }
                }
                .animate-float {
                    animation-name: float;
                    animation-timing-function: ease-in-out;
                    animation-iteration-count: infinite;
                }
                
                @keyframes gradient-x {
                    0% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                    100% { background-position: 0% 50%; }
                }
                .animate-gradient-x {
                    animation: gradient-x 3s linear infinite;
                }

                @keyframes shimmer {
                    100% { transform: translateX(100%); }
                }
                .group:hover .group-hover\\:animate-shimmer {
                    animation: shimmer 1.5s infinite;
                }

                @keyframes pulse-slow {
                    0%, 100% { opacity: 0.5; transform: scale(1); }
                    50% { opacity: 0.8; transform: scale(1.1); }
                }
                .animate-pulse-slow {
                    animation: pulse-slow 4s ease-in-out infinite;
                }

                @keyframes dash-flow {
                    to { stroke-dashoffset: -20; }
                }
                .animate-dash-flow {
                    animation: dash-flow 1s linear infinite;
                }
                .animate-dash-flow-reverse {
                    animation: dash-flow 20s linear infinite reverse;
                }
                
                @keyframes grow-bar {
                    from { width: 0%; }
                    to { width: 85%; }
                }
                .animate-grow-bar {
                    animation: grow-bar 1.5s ease-out forwards;
                }
            `}</style>
        </section>
    );
};

export default Hero;
