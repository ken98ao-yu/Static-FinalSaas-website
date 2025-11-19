
import React from 'react';

const SocialProof: React.FC = () => {
    const logos = ["FounderCo", "LaunchLab", "InnovateAI", "NextGen SaaS", "BuilderBox"];

    return (
        <section className="py-12 bg-slate-900/50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row items-center justify-center gap-8">
                    <p className="text-center text-slate-400 font-medium whitespace-nowrap">
                        Supporting fast-moving founders and small teams
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
                        {logos.map((logo, index) => (
                            <div key={index} className="text-slate-500 font-semibold text-lg opacity-70 hover:opacity-100 transition-opacity duration-300">
                                {logo}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SocialProof;
