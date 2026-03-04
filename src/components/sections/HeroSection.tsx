import React from "react";
import { motion } from "framer-motion";
import { Globe } from "../magicui/globe";
import { Button } from "../shadcnui/button";
import { ArrowRight, BrainCircuit, Code, Lightbulb, Rocket, Zap, Star, Cpu } from "lucide-react";
import { TypingAnimation } from "../magicui/typing-animation";
import { AuroraText } from "../magicui/aurora-text";
import { InteractiveGridPattern } from "../magicui/interactive-grid-pattern";
import { cn } from "@/lib/utils";

const HeroSection = () => {
    const floatingIcons = [
        { icon: Lightbulb, className: "top-1/4 left-1/4", delay: 0 },
        { icon: Rocket, className: "top-1/3 right-1/4", delay: 0.5 },
        { icon: Code, className: "bottom-1/3 left-1/3", delay: 1 },
        { icon: BrainCircuit, className: "bottom-1/4 right-1/3", delay: 1.5 },
        { icon: Zap, className: "top-1/2 left-1/6", delay: 2 },
        { icon: Star, className: "top-3/4 right-1/6", delay: 2.5 },
        { icon: Cpu, className: "top-1/6 right-1/2", delay: 3 },
    ];

    return (
        <section id="home" className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-cyber-black py-16">
            {/* Matrix Rain Background */}
            <div className="matrix-rain" />
            
            {/* Scan Lines */}
            <div className="scan-lines" />
            
            {/* Neural Network Background */}
            <div className="neural-network" />
            
            {/* Interactive Grid */}
            <InteractiveGridPattern
                width={60}
                height={60}
                x={-1}
                y={-1}
                className={cn(
                    "[mask-image:radial-gradient(500px_circle_at_center,white,transparent)]",
                    "absolute inset-0 z-10 stroke-cyan-500/30"
                )}
            />
            
            {/* 3D Globe */}
            <div className="absolute inset-0 z-20 opacity-40">
                <Globe className="h-full w-full" />
            </div>
            
            <div className="container relative z-30 mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.5 }}
                >
                    {/* Glitch Title */}
                    <motion.h1 
                        className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter mb-8"
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 1, delay: 1 }}
                    >
                        <span className="block">
                            <span className="holographic-text glitch-text" data-text="From Idea">
                                From Idea
                            </span>
                        </span>
                        <span className="block mt-4">
                            <span className="holographic-text glitch-text" data-text="From Idea">
                                to
                            </span>
                        </span>
                        <span className="block mt-4">
                            <AuroraText className="text-6xl md:text-8xl lg:text-9xl font-black neon-text-cyan">
                                REALITY
                            </AuroraText>
                        </span>
                    </motion.h1>
                    
                    {/* Typing Animation Subtitle */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 2 }}
                        className="mb-12"
                    >
                        <TypingAnimation
                            className="text-xl md:text-2xl lg:text-3xl text-slate-300 max-w-4xl mx-auto leading-relaxed"
                            text="NewSharpe Inc is where innovators, free minds, and inventors turn ideas into reality. We provide expert business and software development to bring your vision to life."
                            duration={80}
                        />
                    </motion.div>
                    
                    {/* Futuristic Buttons */}
                    <motion.div 
                        className="flex flex-col sm:flex-row justify-center gap-6 mb-16"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 3 }}
                    >
                        <a href="#contact" aria-label="Launch Your Project - Contact Us">
                            <Button 
                                size="lg" 
                                className="cyber-button group bg-transparent border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400/10 px-8 py-4 text-lg font-bold w-full sm:w-auto focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                            >
                                <Rocket className="mr-3 h-6 w-6" aria-hidden="true" />
                                Launch Your Project
                                <ArrowRight className="ml-3 h-6 w-6 transition-transform duration-300 group-hover:translate-x-2" aria-hidden="true" />
                            </Button>
                        </a>
                        
                        <a href="#services" aria-label="Explore Innovation - Our Services">
                            <Button 
                                size="lg" 
                                variant="outline"
                                className="border-2 border-pink-500 text-pink-400 hover:bg-pink-500/10 hover:text-pink-300 px-8 py-4 text-lg font-bold backdrop-blur-sm w-full sm:w-auto focus-visible:ring-2 focus-visible:ring-pink-500 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                            >
                                <BrainCircuit className="mr-3 h-6 w-6" aria-hidden="true" />
                                Explore Innovation
                            </Button>
                        </a>
                    </motion.div>
                    
                    {/* Stats Counter */}
                    <motion.div 
                        className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto"
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 3.5 }}
                    >
                        {[
                            { number: "100+", label: "Projects Launched", color: "neon-text-cyan" },
                            { number: "50K+", label: "Lines of Code", color: "neon-text-green" },
                            { number: "24/7", label: "Innovation Mode", color: "neon-text-pink" },
                            { number: "Unlimited", label: "Possibilities", color: "neon-text-purple" }
                        ].map((stat, index) => (
                            <motion.div 
                                key={index}
                                className="cyber-card p-6 text-center overflow-visible"
                                whileHover={{ scale: 1.05, rotateY: 5 }}
                                transition={{ type: "spring", stiffness: 400, damping: 10 }}
                            >
                                <div className={`text-3xl md:text-4xl font-black mb-2 ${stat.color} overflow-visible`}>
                                    {stat.number}
                                </div>
                                <div className="text-slate-400 text-sm font-medium uppercase tracking-wider">
                                    {stat.label}
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </motion.div>
            </div>
            
            {/* Floating Icons */}
            {floatingIcons.map(({ icon: Icon, className, delay }, index) => (
                <motion.div
                    key={index}
                    className={`absolute ${className} text-cyan-400/30`}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ 
                        opacity: 1, 
                        scale: 1,
                        y: [0, -20, 0, 20, 0],
                        rotate: [0, 10, 0, -10, 0],
                    }}
                    transition={{
                        opacity: { duration: 1, delay: delay + 1 },
                        scale: { duration: 0.5, delay: delay + 1 },
                        y: { duration: 8 + index * 2, repeat: Infinity, ease: "easeInOut" },
                        rotate: { duration: 6 + index, repeat: Infinity, ease: "easeInOut" }
                    }}
                >
                    <Icon className="w-12 h-12 md:w-20 md:h-20 drop-shadow-2xl" />
                </motion.div>
            ))}
            
            {/* Scroll Indicator */}
            <motion.div 
                className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-40"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 4 }}
            >
                <motion.div 
                    className="w-6 h-10 border-2 border-cyan-400 rounded-full flex justify-center"
                    animate={{ 
                        boxShadow: [
                            "0 0 20px rgba(0, 212, 255, 0.3)",
                            "0 0 40px rgba(0, 212, 255, 0.6)",
                            "0 0 20px rgba(0, 212, 255, 0.3)"
                        ]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                >
                    <motion.div 
                        className="w-1 h-3 bg-cyan-400 rounded-full mt-2"
                        animate={{ y: [0, 16, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    />
                </motion.div>
                <p className="text-cyan-400 text-sm mt-3 font-medium">Scroll to Explore</p>
            </motion.div>
        </section>
    );
};

export default HeroSection;
