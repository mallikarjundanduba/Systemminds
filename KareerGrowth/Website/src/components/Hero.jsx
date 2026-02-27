import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, PlayCircle } from 'lucide-react';
import iconInterview from '../assets/images/hero-ai-interview.png';
import iconResume from '../assets/images/hero-ai-resume.png';
import iconCoding from '../assets/images/hero-coding-practice.png';
import iconJobs from '../assets/images/hero-job-updates.png';
import iconCommunication from '../assets/images/hero-communication.png';

const Hero = () => {
    return (
        <section id="home" className="relative min-h-[100dvh] sm:min-h-0 pt-8 pb-4 sm:pt-10 sm:pb-5 lg:pt-12 lg:pb-5 overflow-hidden bg-white flex flex-col justify-center sm:justify-start">
            {/* Background Decorations */}
            <div className="absolute top-0 left-0 w-full h-full sm:h-[260px] lg:h-[280px] overflow-hidden -z-10 pointer-events-none">
                <div className="absolute top-0 left-[10%] sm:left-[15%] w-[220px] h-[220px] sm:w-[280px] sm:h-[280px] lg:w-[320px] lg:h-[320px] bg-yellow-200/30 rounded-full blur-[70px] sm:blur-[90px] mix-blend-multiply" />
                <div className="absolute top-2 sm:top-6 right-[10%] sm:right-[15%] w-[180px] h-[180px] sm:w-[240px] sm:h-[240px] lg:w-[260px] lg:h-[260px] bg-slate-200/40 rounded-full blur-[60px] sm:blur-[80px] mix-blend-multiply" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">

                <div className="flex flex-col items-center w-full">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-base sm:text-lg md:text-xl text-slate-600 font-medium mb-3 sm:mb-4 tracking-wide"
                    >
                        An AI-Driven Practice & Job-Readiness Platform to Build Your Career.
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-tight mb-4 sm:mb-6"
                    >
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-600 to-yellow-500">
                            AI Next-Gen Career Platform
                        </span>

                        <div className="flex justify-center flex-wrap gap-6 sm:gap-8 mt-8 sm:mt-10">
                            <img src={iconInterview} alt="AI Interview" title="AI Interview Practice" className="w-16 h-16 sm:w-20 sm:h-20 object-contain hover:scale-110 transition-transform duration-300" />
                            <img src={iconResume} alt="AI Resume Builder" title="AI Resume Builder" className="w-16 h-16 sm:w-20 sm:h-20 object-contain hover:scale-110 transition-transform duration-300" />
                            <img src={iconCoding} alt="Coding Platform" title="Coding Practice with AI" className="w-16 h-16 sm:w-20 sm:h-20 object-contain hover:scale-110 transition-transform duration-300" />
                            <img src={iconJobs} alt="Job Updates" title="Daily Fresh Job Updates" className="w-16 h-16 sm:w-20 sm:h-20 object-contain hover:scale-110 transition-transform duration-300" />
                            <img src={iconCommunication} alt="Communication Practice" title="Communication Practice with AI" className="w-16 h-16 sm:w-20 sm:h-20 object-contain hover:scale-110 transition-transform duration-300" />
                        </div>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="text-base sm:text-lg md:text-xl text-slate-600 mb-2 sm:mb-3 leading-snug max-w-3xl px-1"
                    >
                        Your complete path to a better career. Create a perfect resume with AI, master your skills through real-time coding practice and proctored mock exams, and access daily job updates to land your dream role.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.6 }}
                        className="flex flex-col sm:flex-row gap-2 sm:gap-3 w-full sm:w-auto justify-center"
                    >
                        <button className="inline-flex items-center justify-center px-6 py-2.5 sm:px-8 sm:py-3 bg-yellow-500 text-slate-900 rounded-full font-bold text-base sm:text-lg hover:bg-yellow-400 hover:-translate-y-1 transition-all duration-300 shadow-lg shadow-yellow-200/50 w-full sm:w-auto sm:min-w-[200px]">
                            Start Practicing Now
                            <ArrowRight className="w-5 h-5 ml-2 flex-shrink-0" />
                        </button>
                        <button className="inline-flex items-center justify-center px-6 py-2.5 sm:px-8 sm:py-3 bg-white text-slate-700 border border-slate-200 rounded-full font-bold text-base sm:text-lg hover:bg-slate-50 hover:border-slate-300 transition-all duration-300 w-full sm:w-auto sm:min-w-[200px]">
                            <PlayCircle className="w-5 h-5 mr-2 flex-shrink-0 text-slate-400" />
                            Watch Demo
                        </button>
                    </motion.div>
                </div>

            </div>
        </section>
    );
};

export default Hero;
