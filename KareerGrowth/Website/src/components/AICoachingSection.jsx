import React from 'react';
import { motion } from 'framer-motion';
import { UserCheck, MessageCircle, BarChart, Video } from 'lucide-react';

const AICoachingSection = () => {
    return (
        <section id="ai-coaching" className="py-20 bg-white relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                    {/* Text Content */}
                    <div className="order-2 lg:order-1">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <div className="inline-block px-3 py-1 mb-4 rounded-full bg-blue-50 text-blue-600 text-xs font-semibold tracking-wide uppercase border border-blue-100">
                                AI Coaching
                            </div>
                            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6 leading-tight">
                                Personalized Coaching <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">Powered by Intelligence</span>
                            </h2>
                            <p className="text-slate-600 text-lg mb-8 leading-relaxed">
                                Our AI Coach analyzes your performance in real-time, providing actionable insights to improve your communication, confidence, and technical accuracy.
                            </p>

                            <div className="space-y-6">
                                {[
                                    { icon: <Video className="w-5 h-5" />, title: "Real-time Behavior Analysis", desc: "Detects nervousness, eye contact, and posture." },
                                    { icon: <MessageCircle className="w-5 h-5" />, title: "Speech Pattern Recognition", desc: "Identifies filler words, pacing, and tone." },
                                    { icon: <BarChart className="w-5 h-5" />, title: "Data-Driven Feedback", desc: "Detailed reports on your strengths and areas for growth." }
                                ].map((item, index) => (
                                    <div key={index} className="flex gap-4">
                                        <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                                            {item.icon}
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-slate-900">{item.title}</h4>
                                            <p className="text-sm text-slate-500">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>

                    {/* Visual/Image Area */}
                    <div className="order-1 lg:order-2 relative">
                        {/* Placeholder for an illustration - using CSS shapes for now */}
                        <div className="relative w-full aspect-video bg-gradient-to-br from-blue-50 to-slate-50 rounded-2xl overflow-hidden border border-slate-100 shadow-xl">
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="text-center p-8">
                                    <div className="w-20 h-20 bg-white rounded-full shadow-lg mx-auto mb-4 flex items-center justify-center">
                                        <UserCheck className="w-10 h-10 text-blue-500" />
                                    </div>
                                    <h3 className="font-bold text-slate-800 text-xl">AI Coach Active</h3>
                                    <p className="text-slate-500 text-sm mt-2">Analyzing response...</p>

                                    {/* Fake waveform */}
                                    <div className="flex gap-1 justify-center mt-6 h-8 items-end">
                                        {[...Array(10)].map((_, i) => (
                                            <motion.div
                                                key={i}
                                                className="w-1 bg-blue-400 rounded-full"
                                                animate={{ height: [10, 32, 10] }}
                                                transition={{ duration: 1, repeat: Infinity, delay: i * 0.1 }}
                                            />
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AICoachingSection;
