import React from 'react';
import { motion } from 'framer-motion';
import { Book, GraduationCap, Trophy, Play } from 'lucide-react';

const LMSSection = () => {
    return (
        <section id="lms" className="py-20 bg-slate-900 text-white relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500/20 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-[120px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl lg:text-4xl font-bold mb-6">Master Your Skills with Our LMS</h2>
                    <p className="text-slate-300 text-lg">
                        A complete Learning Management System designed to take you from beginner to expert.
                        Structured paths, interactive modules, and certification upon completion.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Card 1 */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 p-8 rounded-2xl hover:border-indigo-500 transition-colors group"
                    >
                        <div className="w-14 h-14 bg-indigo-500/20 text-indigo-400 rounded-xl flex items-center justify-center mb-6 group-hover:bg-indigo-500 group-hover:text-white transition-all">
                            <Book className="w-7 h-7" />
                        </div>
                        <h3 className="text-xl font-bold mb-3">Structured Curriculums</h3>
                        <p className="text-slate-400 text-sm leading-relaxed mb-6">
                            Follow step-by-step learning paths tailored for different roles like Full Stack Developer, Data Scientist, and more.
                        </p>
                        <a href="#" className="text-indigo-400 text-sm font-semibold hover:text-indigo-300 flex items-center gap-1">
                            View Paths <Play className="w-3 h-3 fill-current" />
                        </a>
                    </motion.div>

                    {/* Card 2 */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 p-8 rounded-2xl hover:border-purple-500 transition-colors group"
                    >
                        <div className="w-14 h-14 bg-purple-500/20 text-purple-400 rounded-xl flex items-center justify-center mb-6 group-hover:bg-purple-500 group-hover:text-white transition-all">
                            <GraduationCap className="w-7 h-7" />
                        </div>
                        <h3 className="text-xl font-bold mb-3">Interactive Modules</h3>
                        <p className="text-slate-400 text-sm leading-relaxed mb-6">
                            Engage with video lessons, quizzes, and coding challenges that reinforce your learning immediately.
                        </p>
                        <a href="#" className="text-purple-400 text-sm font-semibold hover:text-purple-300 flex items-center gap-1">
                            Start Learning <Play className="w-3 h-3 fill-current" />
                        </a>
                    </motion.div>

                    {/* Card 3 */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                        className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 p-8 rounded-2xl hover:border-emerald-500 transition-colors group"
                    >
                        <div className="w-14 h-14 bg-emerald-500/20 text-emerald-400 rounded-xl flex items-center justify-center mb-6 group-hover:bg-emerald-500 group-hover:text-white transition-all">
                            <Trophy className="w-7 h-7" />
                        </div>
                        <h3 className="text-xl font-bold mb-3">Industry Certifications</h3>
                        <p className="text-slate-400 text-sm leading-relaxed mb-6">
                            Earn recognized certificates upon course completion to showcase your skills to potential recruiters.
                        </p>
                        <a href="#" className="text-emerald-400 text-sm font-semibold hover:text-emerald-300 flex items-center gap-1">
                            See Certificates <Play className="w-3 h-3 fill-current" />
                        </a>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default LMSSection;
