
import React from 'react';

interface PricingProps {
    onNavigate: (sectionId: string) => void;
}

const pricingTiers = [
    {
        name: "MVP Sprint",
        description: "Perfect for solo founders and early-stage ideas.",
        price: "From $8,500+",
        popular: false
    },
    {
        name: "AI Automation Package",
        description: "Ideal for teams wanting to automate existing workflows.",
        price: "From $5,000+",
        popular: true
    },
    {
        name: "Custom Build",
        description: "For more complex products or multi-system integrations.",
        price: "Custom pricing",
        popular: false
    }
];

const Pricing: React.FC<PricingProps> = ({ onNavigate }) => {
    return (
        <section id="pricing" className="py-20 md:py-32 bg-slate-900/50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 fade-in-up">Flexible, Founder-Friendly Engagements</h2>
                    <p className="text-lg text-slate-400 fade-in-up" style={{transitionDelay: '0.2s'}}>Simple pricing to get you started.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
                    {pricingTiers.map((tier, index) => (
                        <div
                            key={index}
                            className={`relative bg-slate-900 p-8 rounded-xl border transition-all duration-300 flex flex-col fade-in-up ${tier.popular ? 'border-blue-500' : 'border-slate-800'}`}
                            style={{ transitionDelay: `${0.3 + index * 0.15}s` }}
                        >
                            {tier.popular && (
                                <div className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2">
                                    <div className="bg-blue-600 text-white text-xs font-bold px-4 py-1 rounded-full uppercase">Most Popular</div>
                                </div>
                            )}
                            <div className="flex-grow">
                                <h3 className="text-2xl font-bold text-white mb-2">{tier.name}</h3>
                                <p className="text-slate-400 mb-6">{tier.description}</p>
                                <p className="text-4xl font-extrabold text-white mb-8">{tier.price}</p>
                            </div>
                            <button onClick={() => onNavigate('booking')} className={`w-full font-semibold py-3 px-6 rounded-lg transition-all duration-300 ${tier.popular ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-slate-800 hover:bg-slate-700 text-white'}`}>
                                Talk to Us
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Pricing;
