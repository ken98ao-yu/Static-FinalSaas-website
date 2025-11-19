
import React, { useState, useEffect, useRef } from 'react';
import { Lightbulb, Wrench, DraftingCompass, Cpu, Rocket } from './icons/IconComponents';

const steps = [
    {
        icon: <Lightbulb className="h-8 w-8 text-blue-500" />,
        title: "1. Discovery & Strategy",
        description: "We dive deep into your idea, goals, and target users in a collaborative strategy call.",
        visual: (
             <div className="w-full h-full bg-slate-800 rounded-lg flex items-center justify-center p-8">
                <Lightbulb className="h-24 w-24 text-slate-600" />
            </div>
        )
    },
    {
        icon: <DraftingCompass className="h-8 w-8 text-blue-500" />,
        title: "2. Scope & Technical Blueprint",
        description: "We define the core features and map out a lean, scalable technical architecture for your MVP.",
        visual: (
            <div className="w-full h-full bg-slate-800 rounded-lg flex items-center justify-center p-8">
                <DraftingCompass className="h-24 w-24 text-slate-600" />
            </div>
        )
    },
    {
        icon: <Wrench className="h-8 w-8 text-blue-500" />,
        title: "3. Rapid Prototyping & Design",
        description: "Visualizing the user experience with clean, intuitive UI/UX design and interactive prototypes.",
         visual: (
             <div className="w-full h-full bg-slate-800 rounded-lg flex items-center justify-center p-8">
                <Wrench className="h-24 w-24 text-slate-600" />
            </div>
        )
    },
    {
        icon: <Cpu className="h-8 w-8 text-blue-500" />,
        title: "4. Build, Integrate & Automate",
        description: "Our core development phase where we bring your product to life using AI-accelerated workflows.",
         visual: (
             <div className="w-full h-full bg-slate-800 rounded-lg flex items-center justify-center p-8">
                <Cpu className="h-24 w-24 text-slate-600" />
            </div>
        )
    },
    {
        icon: <Rocket className="h-8 w-8 text-blue-500" />,
        title: "5. Test, Refine & Launch",
        description: "Rigorous testing and refinement based on your feedback, culminating in a successful launch.",
         visual: (
             <div className="w-full h-full bg-slate-800 rounded-lg flex items-center justify-center p-8">
                <Rocket className="h-24 w-24 text-slate-600" />
            </div>
        )
    }
];

const HowItWorks: React.FC = () => {
    const [activeStep, setActiveStep] = useState(0);
    const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const index = stepRefs.current.indexOf(entry.target as HTMLDivElement);
                        if (index !== -1) {
                            setActiveStep(index);
                        }
                    }
                });
            },
            {
                rootMargin: '-50% 0px -50% 0px', // Trigger when the element is in the middle of the viewport
                threshold: 0
            }
        );

        stepRefs.current.forEach((ref) => {
            if (ref) observer.observe(ref);
        });

        return () => {
            stepRefs.current.forEach((ref) => {
                if (ref) observer.unobserve(ref);
            });
        };
    }, []);

    return (
        <section id="how-it-works" className="py-20 md:py-32">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 fade-in-up">Our 6-8 Week Build Process</h2>
                    <p className="text-lg text-slate-400 fade-in-up" style={{ transitionDelay: '0.2s' }}>
                        A transparent, iterative process designed for speed and quality.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Left Column: Steps */}
                    <div className="space-y-8">
                        {steps.map((step, index) => (
                            <div
                                key={index}
                                // FIX: The ref callback function should not return a value.
                                // An arrow function without braces implicitly returns the result of the expression.
                                // Adding braces makes it a statement block with an implicit undefined return.
                                ref={el => { stepRefs.current[index] = el; }}
                                className={`p-6 rounded-lg border transition-all duration-300 ${activeStep === index ? 'bg-slate-900 border-blue-500 shadow-lg' : 'bg-slate-900/50 border-slate-800'}`}
                            >
                                <div className="flex items-center mb-4">
                                    <div className={`flex-shrink-0 w-12 h-12 bg-slate-800 rounded-lg flex items-center justify-center mr-4 transition-colors duration-300 ${activeStep === index ? 'bg-blue-600/20' : ''}`}>
                                        {step.icon}
                                    </div>
                                    <h3 className="text-xl font-bold text-white">{step.title}</h3>
                                </div>
                                <p className={`text-slate-400 transition-colors duration-300 ${activeStep === index ? 'text-slate-300' : ''}`}>{step.description}</p>
                            </div>
                        ))}
                    </div>

                    {/* Right Column: Sticky Visual */}
                    <div className="hidden lg:block relative">
                        <div className="sticky top-24 h-[60vh] rounded-xl border border-slate-800 overflow-hidden">
                             {steps.map((step, index) => (
                                <div key={index} className={`absolute inset-0 transition-opacity duration-500 ease-in-out ${activeStep === index ? 'opacity-100' : 'opacity-0'}`}>
                                    {step.visual}
                                </div>
                             ))}
                        </div>
                    </div>
                </div>

                 <div className="text-center mt-16 fade-in-up">
                    <p className="text-md text-slate-500 italic">
                        "You’ll always know what’s happening, what’s shipped, and what’s next."
                    </p>
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
