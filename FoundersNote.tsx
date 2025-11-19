
import React from 'react';

const FoundersNote: React.FC = () => {
    return (
        <section className="py-20 md:py-32">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-slate-900/50 p-8 md:p-12 rounded-xl border border-slate-800 text-center fade-in-up">
                    <div className="flex justify-center mb-6">
                        {/* Placeholder for founder's avatar */}
                        <div className="w-24 h-24 rounded-full bg-slate-800 border-2 border-slate-700 flex items-center justify-center">
                           <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-slate-500"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                        </div>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-4">A Note from Temponex</h3>
                    <p className="text-slate-400 text-lg leading-relaxed mb-6">
                        "We started Temponex for one simple reason: to help founders move faster. Too many great ideas get stuck in endless planning cycles or die waiting for a full-time engineering team. We're here to be your technical co-founder on demand, focusing on shipping real, working software. Our process is built on collaboration, clarity, and a relentless bias for action. Let's build something amazing together."
                    </p>
                    <p className="font-semibold text-white">Founder, Temponex</p>
                </div>
            </div>
        </section>
    );
};

export default FoundersNote;
