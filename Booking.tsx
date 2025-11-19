
import React from 'react';

const Booking: React.FC = () => {
    return (
        <section id="booking" className="py-20 md:py-32 bg-slate-900/50">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 fade-in-up">Start Your MVP Journey</h2>
                    <p className="text-lg text-slate-400 fade-in-up" style={{ transitionDelay: '0.2s' }}>
                        Tell us about your project, or book a call to discuss your idea.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                    {/* Lead Form */}
                    <div className="bg-slate-900 p-8 rounded-xl border border-slate-800 fade-in-up" style={{ transitionDelay: '0.3s' }}>
                        <h3 className="text-2xl font-bold text-white mb-6">Send a Project Brief</h3>
                        <form action="YOUR_FORM_HANDLER_ENDPOINT" method="POST" className="space-y-6">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-slate-400 mb-2">Name</label>
                                <input type="text" name="name" id="name" required className="w-full bg-slate-800 border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-blue-500 focus:border-blue-500 transition" />
                            </div>
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-slate-400 mb-2">Email</label>
                                <input type="email" name="email" id="email" required className="w-full bg-slate-800 border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-blue-500 focus:border-blue-500 transition" />
                            </div>
                            <div>
                                <label htmlFor="company" className="block text-sm font-medium text-slate-400 mb-2">Company (Optional)</label>
                                <input type="text" name="company" id="company" className="w-full bg-slate-800 border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-blue-500 focus:border-blue-500 transition" />
                            </div>
                            <div>
                                <label htmlFor="project-description" className="block text-sm font-medium text-slate-400 mb-2">What are you trying to build?</label>
                                <textarea name="project-description" id="project-description" rows={4} required className="w-full bg-slate-800 border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-blue-500 focus:border-blue-500 transition"></textarea>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="timeline" className="block text-sm font-medium text-slate-400 mb-2">Timeline</label>
                                    <select id="timeline" name="timeline" className="w-full bg-slate-800 border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-blue-500 focus:border-blue-500 transition">
                                        <option>ASAP</option>
                                        <option>1-2 months</option>
                                        <option>3+ months</option>
                                    </select>
                                </div>
                                <div>
                                    <label htmlFor="budget" className="block text-sm font-medium text-slate-400 mb-2">Budget Range</label>
                                    <select id="budget" name="budget" className="w-full bg-slate-800 border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-blue-500 focus:border-blue-500 transition">
                                        <option>$5k - $10k</option>
                                        <option>$10k - $25k</option>
                                        <option>$25k+</option>
                                    </select>
                                </div>
                            </div>
                            <div>
                                <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105">
                                    Send Project Brief
                                </button>
                            </div>
                        </form>
                    </div>

                    {/* Calendly Embed */}
                    <div className="fade-in-up" style={{ transitionDelay: '0.4s' }}>
                        <h3 className="text-2xl font-bold text-white mb-6 text-center lg:text-left">Book a 30-Min Strategy Call</h3>
                        <div className="w-full min-h-[400px] lg:min-h-[720px] bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
                            {/* 
                                Replace the src below with your actual Calendly booking link.
                                For a seamless experience, you can hide Calendly's branding details in its settings.
                            */}
                            <iframe
                                src="https://calendly.com/d/cn3g-hgd-q9g/temponex-discovery-call"
                                className="w-full h-full"
                                style={{minHeight: '720px'}}
                                loading="lazy"
                            ></iframe>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Booking;
