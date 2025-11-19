
import React from 'react';

interface FinalCTAProps {
    onNavigate: (sectionId: string) => void;
}

const FinalCTA: React.FC<FinalCTAProps> = ({ onNavigate }) => {
    return (
        <section className="relative py-20 md:py-32 overflow-hidden">
             <div 
                className="absolute inset-0 -z-10" 
                style={{
                    background: 'linear-gradient(125deg, #0A102F 0%, #101844 50%, #00225A 100%)',
                    backgroundSize: '400% 400%',
                    animation: 'aurora 20s ease infinite'
                }}
            ></div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#101844] via-[#0A102F] to-[#0A102F]"></div>
            <div className="absolute inset-0 -z-0 opacity-30 bg-[radial-gradient(circle_at_50%_100%,rgba(0,122,255,0.3)_0%,rgba(255,255,255,0)_50%)]"></div>

            <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <div className="fade-in-up">
                    <h2 className="text-4xl md:text-5xl font-black text-white leading-tight tracking-tighter mb-6">
                        Your MVP Won’t Build Itself. Let’s Ship It Together.
                    </h2>
                    <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-400 mb-10">
                        Share your idea and we’ll show you the fastest path to a real, working product. No obligation, just a clear, actionable plan.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <button onClick={() => onNavigate('booking')} className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg shadow-blue-600/20">
                            Start Your MVP
                        </button>
                        <button onClick={() => onNavigate('booking')} className="w-full sm:w-auto bg-slate-800/80 hover:bg-slate-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-300">
                            Book a Strategy Call
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FinalCTA;