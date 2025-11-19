import React, { useRef } from 'react';
import { BrainCircuit, BotMessageSquare, AppWindow, CodeXml, Workflow, DatabaseZap } from './icons/IconComponents';

const features = [
    {
        icon: <BrainCircuit className="h-8 w-8 text-blue-500 mb-4" />,
        title: "AI-powered MVPs",
        description: "Fully functional web and mobile applications with AI at their core, ready for user feedback."
    },
    {
        icon: <AppWindow className="h-8 w-8 text-blue-500 mb-4" />,
        title: "SaaS Prototypes & Dashboards",
        description: "Interactive dashboards and SaaS platforms to visualize data and manage operations."
    },
    {
        icon: <BotMessageSquare className="h-8 w-8 text-blue-500 mb-4" />,
        title: "AI Voice Agents & Receptionists",
        description: "Automated, human-like voice agents for customer support, appointment booking, and more."
    },
    {
        icon: <CodeXml className="h-8 w-8 text-blue-500 mb-4" />,
        title: "Internal Tools & Automations",
        description: "Custom tools to streamline your internal processes, saving you time and reducing errors."
    },
    {
        icon: <DatabaseZap className="h-8 w-8 text-blue-500 mb-4" />,
        title: "RAG Apps & AI Assistants",
        description: "Build custom AI assistants that can reason over your company's private data."
    },
    {
        icon: <Workflow className="h-8 w-8 text-blue-500 mb-4" />,
        title: "No-code / Low-code Workflows",
        description: "Complex business logic automated through powerful no-code and low-code platforms."
    }
];

const FeatureCard: React.FC<{ feature: typeof features[0], delay: string }> = ({ feature, delay }) => {
    const cardRef = useRef<HTMLDivElement>(null);

    const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return;
        const { left, top, width, height } = cardRef.current.getBoundingClientRect();
        const x = e.clientX - left;
        const y = e.clientY - top;
        
        const rotateX = (y - height / 2) / (height / 2) * -5;
        const rotateY = (x - width / 2) / (width / 2) * 5;
        
        cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
        cardRef.current.style.setProperty('--card-glow-x', `${x}px`);
        cardRef.current.style.setProperty('--card-glow-y', `${y}px`);
    };

    const onMouseLeave = () => {
        if (!cardRef.current) return;
        cardRef.current.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
    };

    return (
        <div
            ref={cardRef}
            onMouseMove={onMouseMove}
            onMouseLeave={onMouseLeave}
            className="interactive-card group bg-slate-900/50 p-8 rounded-xl border border-slate-800 transition-all duration-300 hover:border-blue-500/50 hover:bg-slate-900 fade-in-up"
            style={{ transitionDelay: delay }}
        >
            <div className="glow-border rounded-xl">
                {feature.icon}
                <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-slate-400">{feature.description}</p>
            </div>
        </div>
    );
};


const WhatWeBuild: React.FC = () => {
    return (
        <section id="what-we-build" className="py-20 md:py-32">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 fade-in-up">What Temponex Builds for You</h2>
                    <p className="text-lg text-slate-400 max-w-3xl mx-auto fade-in-up" style={{ transitionDelay: '0.2s' }}>
                        We combine AI, no-code, and modern stacks to shorten your time-to-MVP without sacrificing quality.
                    </p>
                </div>
                <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <FeatureCard 
                            key={index}
                            feature={feature}
                            delay={`${0.3 + index * 0.1}s`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhatWeBuild;