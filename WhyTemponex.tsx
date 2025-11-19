
import React, { useRef, useState } from 'react';
import { Rocket, ShieldCheck, GanttChartSquare, Scaling } from './icons/IconComponents';

const advantages = [
    {
        icon: <Rocket className="h-8 w-8 text-blue-500" />,
        title: "AI-Accelerated Delivery",
        description: "We use AI, no-code, and proven patterns to move from idea to MVP in weeks, not months."
    },
    {
        icon: <ShieldCheck className="h-8 w-8 text-blue-500" />,
        title: "Senior-Level Architecture",
        description: "You get clean, scalable system design, not just a hacked-together prototype that needs a rewrite."
    },
    {
        icon: <GanttChartSquare className="h-8 w-8 text-blue-500" />,
        title: "Transparent Weekly Progress",
        description: "No black boxes. You get weekly checkpoints, live demos, and clear timelines in your founder portal."
    },
    {
        icon: <Scaling className="h-8 w-8 text-blue-500" />,
        title: "Flexible Engagements",
        description: "From one-off MVP builds to ongoing AI automation, we offer packages that fit your startup's stage."
    }
];

const AdvantageCard: React.FC<{ advantage: typeof advantages[0]; index: number }> = ({ advantage, index }) => {
    const cardRef = useRef<HTMLDivElement>(null);
    const [offset, setOffset] = useState({ x: 0, y: 0 });

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return;
        const { left, top, width, height } = cardRef.current.getBoundingClientRect();
        const x = e.clientX - left - width / 2;
        const y = e.clientY - top - height / 2;
        
        // Set offset for parallax calculation
        setOffset({ x, y });
    };

    const handleMouseLeave = () => {
        setOffset({ x: 0, y: 0 });
    };

    return (
        <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="group relative p-8 rounded-2xl border border-slate-800 bg-slate-900/40 hover:bg-slate-900/60 overflow-hidden transition-all duration-500 fade-in-up"
            style={{ transitionDelay: `${0.2 + index * 0.1}s` }}
        >
            {/* Parallax Background Layer 1: Soft Gradient Blob (Moves opposite to mouse) */}
            <div 
                className="absolute top-1/2 left-1/2 w-[300px] h-[300px] -translate-x-1/2 -translate-y-1/2 bg-blue-600/5 rounded-full blur-[80px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                    transform: `translate(calc(-50% + ${offset.x * -0.15}px), calc(-50% + ${offset.y * -0.15}px))`
                }}
            />
            
            {/* Parallax Background Layer 2: Grid Pattern (Moves slightly) */}
            <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none"
                style={{
                    backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px)',
                    backgroundSize: '20px 20px',
                    transform: `translate(${offset.x * -0.05}px, ${offset.y * -0.05}px)`
                }}
            />

            <div className="relative z-10 flex items-start space-x-5">
                {/* Icon Container - Moves slightly with mouse for 3D feel */}
                <div 
                    className="flex-shrink-0 bg-slate-800 p-4 rounded-xl border border-slate-700 shadow-lg group-hover:border-blue-500/40 group-hover:shadow-blue-500/10 transition-all duration-300"
                    style={{
                        transform: `translate(${offset.x * 0.03}px, ${offset.y * 0.03}px)`,
                        transition: 'transform 0.1s ease-out, border-color 0.3s, box-shadow 0.3s'
                    }}
                >
                    {advantage.icon}
                </div>
                
                {/* Content - Moves even less for depth hierarchy */}
                <div
                    style={{
                        transform: `translate(${offset.x * 0.015}px, ${offset.y * 0.015}px)`,
                        transition: 'transform 0.1s ease-out'
                    }}
                >
                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors duration-300">{advantage.title}</h3>
                    <p className="text-slate-400 leading-relaxed">{advantage.description}</p>
                </div>
            </div>
        </div>
    );
};

const WhyTemponex: React.FC = () => {
    return (
        <section className="py-20 md:py-32 relative overflow-hidden">
            {/* Background decorations */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none -z-10">
                <div className="absolute top-[20%] left-[-10%] w-[500px] h-[500px] bg-blue-900/10 rounded-full blur-[120px]"></div>
                <div className="absolute bottom-[10%] right-[-5%] w-[400px] h-[400px] bg-indigo-900/10 rounded-full blur-[100px]"></div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-white fade-in-up">Why Founders Choose Temponex</h2>
                    <p className="mt-4 text-lg text-slate-400 fade-in-up" style={{ transitionDelay: '0.1s' }}>
                        We bridge the gap between slow agencies and risky freelancer hires.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {advantages.map((advantage, index) => (
                        <AdvantageCard key={index} advantage={advantage} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyTemponex;
