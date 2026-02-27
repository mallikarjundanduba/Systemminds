import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, FileText, Users, TrendingUp, Code2, Bell, MessageSquare, Monitor, ArrowRight } from 'lucide-react';

const FeatureCard = ({ title, description, icon }) => {
    return (
        <div className="relative group mx-4">
            {/* Main Card */}
            <div className={`
                w-[220px] md:w-[260px] h-[300px] md:h-[350px] 
                rounded-[1.5rem] bg-white 
                shadow-lg shadow-slate-200/40
                border border-slate-100 
                flex flex-col items-center justify-center p-6 text-center 
                transition-all duration-300
                group-hover:scale-105 group-hover:shadow-xl group-hover:border-yellow-200
            `}>
                <div className="mb-5 p-3 bg-yellow-50 rounded-xl text-yellow-600 group-hover:bg-yellow-100 transition-colors">
                    {React.cloneElement(icon, { size: 28 })}
                </div>

                <h3 className="text-slate-900 font-bold text-lg md:text-xl mb-3 font-display leading-tight">{title}</h3>
                <p className="text-slate-600 text-xs md:text-sm leading-relaxed line-clamp-4 font-medium opacity-80">
                    {description}
                </p>

                {/* Explore Button */}
                <div className="mt-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-900 hover:text-yellow-600 transition-colors">
                        Explore <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                </div>
            </div>

            {/* Reflection Effect */}
            <div
                className="absolute top-[100%] left-0 w-full h-full mt-2 select-none pointer-events-none opacity-0 group-hover:opacity-40 transition-opacity duration-300"
                aria-hidden="true"
                style={{
                    transform: 'scaleY(-1)',
                    filter: 'blur(2px)',
                    maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0) 40%)',
                    WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0) 40%)'
                }}
            >
                <div className={`
                    w-full h-full
                    rounded-[1.5rem] bg-white 
                    border border-slate-100 
                    flex flex-col items-center justify-center p-6 text-center 
                `}>
                    <div className="mb-5 p-3 bg-yellow-50 rounded-xl text-yellow-600">
                        {React.cloneElement(icon, { size: 28 })}
                    </div>
                </div>
            </div>
        </div>
    );
};

const Services = () => {
    const features = [
        {
            title: "Comprehensive Practice",
            description: "Master essential skills with unlimited practice across multiple domains.",
            icon: <BookOpen />
        },
        {
            title: "Resume Builder",
            description: "Build professional, ATS-friendly resumes with instant scores and tips.",
            icon: <FileText />
        },
        {
            title: "Mock Tests",
            description: "Realistic simulations based on your performance history.",
            icon: <Users />
        },
        {
            title: "Trending Questions",
            description: "Access the latest and most asked interview questions in one place.",
            icon: <TrendingUp />
        },
        {
            title: "Coding Problems",
            description: "Custom coding challenges with real-time execution and test cases.",
            icon: <Code2 />
        },
        {
            title: "Daily Job Updates",
            description: "Daily curated job openings matched to your profile.",
            icon: <Bell />
        },
        {
            title: "Job-Specific Prep",
            description: "Prepare with questions tailored to specific roles and companies.",
            icon: <MessageSquare />
        },
        {
            title: "Code Editor",
            description: "Pro-level editor with syntax highlighting and debug tools.",
            icon: <Monitor />
        }
    ];

    // Duplicate list for seamless loop
    const loopedFeatures = [...features, ...features, ...features];

    return (
        <section id="services" className="relative py-16 lg:py-20 bg-slate-50 overflow-hidden flex flex-col justify-start items-center">

            {/* Background Decorations */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
                <div className="absolute top-[20%] left-[10%] w-[500px] h-[500px] bg-yellow-200/20 rounded-full blur-[100px]" />
                <div className="absolute bottom-[20%] right-[10%] w-[400px] h-[400px] bg-slate-200/20 rounded-full blur-[100px]" />
            </div>

            {/* Heading */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="z-10 text-center px-4 mb-12"
            >
                <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 rounded-full bg-yellow-50 border border-yellow-100 text-yellow-700 text-xs font-semibold tracking-wide uppercase">
                    <span className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse" />
                    What We Offer
                </div>
                <h2 className="text-3xl lg:text-5xl font-bold text-slate-900 font-display">Our Services</h2>
            </motion.div>

            {/* Marquee Slider */}
            <div className="relative w-full overflow-hidden pb-20"> {/* pb-20 for reflection space */}
                <div className="flex w-fit hover:pause-animation">
                    <motion.div
                        className="flex"
                        animate={{ x: ["0%", "-33.33%"] }} // Move 1/3 of the triplicated list
                        transition={{
                            repeat: Infinity,
                            ease: "linear",
                            duration: 30, // Adjust speed here
                            times: [0, 1]
                        }}
                        style={{
                            width: "fit-content"
                        }}
                    >
                        {loopedFeatures.map((feature, index) => (
                            <FeatureCard
                                key={`${index}`}
                                {...feature}
                            />
                        ))}
                    </motion.div>
                </div>

                {/* Fade Gradients for Edges */}
                <div className="absolute top-0 left-0 h-full w-20 md:w-40 bg-gradient-to-r from-slate-50 to-transparent z-10 pointer-events-none" />
                <div className="absolute top-0 right-0 h-full w-20 md:w-40 bg-gradient-to-l from-slate-50 to-transparent z-10 pointer-events-none" />

            </div>

        </section>
    );
};

export default Services;
