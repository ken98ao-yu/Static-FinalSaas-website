
import React, { useState } from 'react';
import { ChevronDown } from './icons/IconComponents';

const faqData = [
    {
        question: "What can I realistically get in 6–8 weeks?",
        answer: "You can get a fully functional Minimum Viable Product (MVP). This typically includes user authentication, core business logic, a database, a clean user interface, and integration with one or two key services (like Stripe for payments or an AI API)."
    },
    {
        question: "Do I need technical experience?",
        answer: "Not at all. We're your technical partner. We handle all the architecture, coding, and deployment. We just need your vision and feedback. We'll explain everything in plain English."
    },
    {
        question: "What tech stacks do you use?",
        answer: "We use modern, scalable technologies tailored to your project. This often includes React/Next.js for the frontend, Node.js/Python for the backend, Supabase/Firebase for rapid development, and various no-code tools like Zapier and Bubble where they make sense."
    },
    {
        question: "How do we communicate during the build?",
        answer: "You'll have a dedicated Slack channel with our team and access to a founder portal with progress tracking. We do weekly sync calls and demos to ensure you're always in the loop."
    },
    {
        question: "Can we extend beyond the MVP?",
        answer: "Absolutely. Many of our clients continue with us for ongoing feature development, AI integrations, or support retainers after the initial MVP is launched and validated."
    },
    {
        question: "Do you help with AI-specific ideas (RAG, agents, etc.)?",
        answer: "Yes, this is our specialty. We can build custom AI assistants, Retrieval-Augmented Generation (RAG) systems over your data, AI voice agents, and complex automation flows using the latest models from providers like OpenAI and Google."
    },
];

const FAQItem: React.FC<{ q: string; a: string; isOpen: boolean; onClick: () => void; }> = ({ q, a, isOpen, onClick }) => {
    return (
        <div className="border-b border-slate-800">
            <button
                className="w-full flex justify-between items-center text-left py-6"
                onClick={onClick}
                aria-expanded={isOpen}
            >
                <span className="text-lg font-medium text-white">{q}</span>
                <ChevronDown className={`h-6 w-6 text-slate-500 transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
            </button>
            <div 
              className={`grid transition-all duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
            >
                <div className="overflow-hidden">
                    <p className="pb-6 text-slate-400">{a}</p>
                </div>
            </div>
        </div>
    );
};


const FAQ: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const handleClick = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section id="faq" className="py-20 md:py-32">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 fade-in-up">Frequently Asked Questions</h2>
                </div>
                <div className="fade-in-up" style={{transitionDelay: '0.2s'}}>
                    {faqData.map((item, index) => (
                        <FAQItem
                            key={index}
                            q={item.question}
                            a={item.answer}
                            isOpen={openIndex === index}
                            onClick={() => handleClick(index)}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQ;