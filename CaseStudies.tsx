import React, { useRef } from 'react';

const stories = [
    {
        name: "Sarah L.",
        company: "Founder of Servicely",
        avatarUrl: "https://randomuser.me/api/portraits/women/44.jpg",
        quote: "Temponex built our AI scheduling assistant in just over 6 weeks. It's reduced our team's manual booking work by over 70% and our clients love how easy it is to use."
    },
    {
        name: "Michael B.",
        company: "CEO at DataGrove",
        avatarUrl: "https://randomuser.me/api/portraits/men/32.jpg",
        quote: "The internal RAG app they developed has become indispensable. Our team can now get instant, accurate answers from thousands of documents. A total game-changer for our productivity."
    },
    {
        name: "Chen W.",
        company: "Marketing Lead at Convertly",
        avatarUrl: "https://randomuser.me/api/portraits/men/52.jpg",
        quote: "We were drowning in leads. The automated qualification workflow they created increased our sales team's efficiency and helped us boost lead conversion by 25% in the first quarter."
    }
];

const StoryCard: React.FC<{ story: typeof stories[0], delay: string }> = ({ story, delay }) => {
    const cardRef = useRef<HTMLDivElement>(null);

    const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return;
        const { left, top, width, height } = cardRef.current.getBoundingClientRect();
        const x = e.clientX - left;
        const y = e.clientY - top;
        
        const rotateX = (y - height / 2) / (height / 2) * -4;
        const rotateY = (x - width / 2) / (width / 2) * 4;
        
        cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03, 1.03, 1.03)`;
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
            className="interactive-card group bg-slate-900/50 p-8 rounded-xl border border-slate-800 transition-all duration-300 hover:border-blue-500/50 hover:bg-slate-900 fade-in-up flex flex-col"
            style={{ transitionDelay: delay }}
        >
            <div className="flex-grow mb-6">
                <p className="text-slate-300 text-lg leading-relaxed">"{story.quote}"</p>
            </div>
            <div className="flex items-center">
                <img src={story.avatarUrl} alt={story.name} className="w-12 h-12 rounded-full border-2 border-slate-700 mr-4" />
                <div>
                    <p className="font-bold text-white">{story.name}</p>
                    <p className="text-sm text-slate-400">{story.company}</p>
                </div>
            </div>
        </div>
    );
};

const FounderStories: React.FC = () => {
    return (
        <section className="py-20 md:py-32">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 fade-in-up">What Founders Are Saying</h2>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {stories.map((story, index) => (
                        <StoryCard
                            key={index}
                            story={story}
                            delay={`${0.2 + index * 0.15}s`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FounderStories;