import React, { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { BrainCircuit, DraftingCompass, Lightbulb, Rocket, TestTube, Zap, ArrowRight, CheckCircle, LucideIcon } from 'lucide-react';
import { SparklesText } from '../magicui/sparkles-text';
import { BorderBeam } from '../magicui/border-beam';
import { Meteors } from '../magicui/meteors';
import { RetroGrid } from '../magicui/retro-grid';
import { FlickeringGrid } from '../magicui/flickering-grid';

const ProcessSection = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const isInView = useInView(containerRef, { once: true, margin: "-100px" });
    const [activeStep, setActiveStep] = useState(0);
    const [progress, setProgress] = useState(0);

    interface ProcessStep {
        icon: LucideIcon;
        title: string;
        subtitle: string;
        description: string;
        duration: string;
        color: string;
        glowColor: string;
    }

    const processSteps: ProcessStep[] = [
        { 
            icon: Lightbulb, 
            title: "Neural Ideation Discovery", 
            subtitle: "Idea Synthesis Phase",
            description: "Advanced AI-driven analysis of your vision using quantum ideation algorithms and market intelligence fusion.",
            duration: "2-3 days",
            color: "cyan",
            glowColor: "#00D2FF"
        },
        { 
            icon: BrainCircuit, 
            title: "Strategic Neural Mapping", 
            subtitle: "Architecture Planning",
            description: "Deep learning strategy formulation with predictive roadmapping and milestone quantum-encryption.",
            duration: "1 week",
            color: "green", 
            glowColor: "#39FF14"
        },
        { 
            icon: DraftingCompass, 
            title: "Holographic Prototyping", 
            subtitle: "Reality Simulation",
            description: "Multi-dimensional UI/UX synthesis with neural-responsive design patterns and user experience algorithms.",
            duration: "2-3 weeks",
            color: "purple",
            glowColor: "#8A2BE2"
        },
        { 
            icon: TestTube, 
            title: "Quantum Development", 
            subtitle: "Code Manifestation",
            description: "Hyper-scalable architecture deployment with automated testing matrices and performance optimization protocols.",
            duration: "4-8 weeks",
            color: "pink",
            glowColor: "#FF1493"
        },
        { 
            icon: Rocket, 
            title: "Reality Launch Sequence", 
            subtitle: "Deployment Protocol",
            description: "Multi-vector launch strategies with growth acceleration algorithms and continuous evolution frameworks.",
            duration: "Ongoing",
            color: "orange",
            glowColor: "#FF6B00"
        },
    ];

    // Auto-progress through steps
    useEffect(() => {
        if (!isInView) return;
        
        const interval = setInterval(() => {
            setActiveStep(prev => (prev + 1) % processSteps.length);
            setProgress(prev => (prev >= 100 ? 0 : prev + 20));
        }, 3000);
        
        return () => clearInterval(interval);
    }, [isInView, processSteps.length]);

    interface NeuralNodeProps {
        step: ProcessStep;
        index: number;
        isActive: boolean;
        isCompleted: boolean;
    }

    const NeuralNode = ({ step, index, isActive, isCompleted }: NeuralNodeProps) => {
        return (
            <motion.div
                role="button"
                aria-pressed={isActive}
                aria-label={`Process Step ${index + 1}: ${step.title}`}
                tabIndex={0}
                onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        setActiveStep(index);
                    }
                }}
                className="relative group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-4 focus-visible:ring-offset-black rounded-full"
                initial={{ opacity: 0, scale: 0, rotateY: -90 }}
                animate={isInView ? { 
                    opacity: 1, 
                    scale: 1, 
                    rotateY: 0,
                    boxShadow: isActive ? `0 0 40px ${step.glowColor}` : "0 0 20px rgba(0,255,255,0.3)"
                } : {}}
                transition={{ 
                    duration: 0.8, 
                    delay: index * 0.2,
                    type: "spring",
                    stiffness: 200,
                    damping: 20
                }}
                whileHover={{ 
                    scale: 1.1, 
                    rotateY: 10,
                    rotateX: 5,
                    z: 50,
                    boxShadow: `0 0 60px ${step.glowColor}`
                }}
                onHoverStart={() => setActiveStep(index)}
            >
                <div className={`
                    relative w-32 h-32 rounded-full border-4 
                    ${isActive ? `border-${step.color}-400 bg-${step.color}-500/20` : 'border-slate-600 bg-slate-800/50'}
                    backdrop-blur-xl transition-all duration-500 overflow-hidden
                    flex items-center justify-center
                `}>
                    {/* Background Effects */}
                    <div className="absolute inset-0">
                        <Meteors number={isActive ? 15 : 5} />
                        {isActive && (
                            <BorderBeam 
                                size={100} 
                                duration={3} 
                                colorFrom={step.glowColor}
                                colorTo={step.glowColor}
                            />
                        )}
                    </div>

                    {/* Scanning Effect */}
                    {isActive && (
                        <motion.div 
                            className={`absolute inset-0 bg-gradient-to-b from-transparent via-${step.color}-400/30 to-transparent`}
                            animate={{ y: ["-100%", "200%"] }}
                            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        />
                    )}

                    {/* Icon */}
                    <motion.div
                        className="relative z-10"
                        animate={isActive ? { 
                            rotateY: [0, 360],
                            scale: [1, 1.2, 1]
                        } : {}}
                        transition={{ duration: 2, repeat: isActive ? Infinity : 0 }}
                    >
                        <step.icon className={`w-12 h-12 ${isActive ? `neon-text-${step.color}` : 'text-slate-400'} transition-all duration-300`} />
                    </motion.div>

                    {/* Completion Check */}
                    {isCompleted && (
                        <motion.div 
                            className="absolute -top-2 -right-2 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center"
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.5, type: "spring" }}
                        >
                            <CheckCircle className="w-5 h-5 text-white" />
                        </motion.div>
                    )}

                    {/* Step Number */}
                    <div className={`absolute -bottom-8 left-1/2 transform -translate-x-1/2 
                        text-2xl font-black ${isActive ? `neon-text-${step.color}` : 'text-slate-500'}`}>
                        {(index + 1).toString().padStart(2, '0')}
                    </div>
                </div>
            </motion.div>
        );
    };

    interface StepDetailsProps {
        step: ProcessStep;
        index: number;
        isActive: boolean;
    }

    const StepDetails = ({ step, index, isActive }: StepDetailsProps) => {
        if (!isActive) return null;

        return (
            <motion.div
                key={index}
                className="cyber-card p-8 bg-gradient-to-br from-gray-900/50 to-gray-800/50 backdrop-blur-xl border border-cyan-400/30 rounded-2xl relative overflow-hidden"
                initial={{ opacity: 0, y: 50, rotateX: -20 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                exit={{ opacity: 0, y: -50 }}
                transition={{ duration: 0.8, type: "spring" }}
            >
                <BorderBeam size={150} duration={8} delay={0} />
                <div className="relative z-10">
                    <div className="flex items-center gap-4 mb-6">
                        <div className={`p-3 rounded-xl bg-gradient-to-r from-${step.color}-500/20 to-${step.color}-600/20 border border-${step.color}-400/30`}>
                            <step.icon className={`w-8 h-8 neon-text-${step.color}`} />
                        </div>
                        <div>
                            <h3 className={`text-2xl font-bold neon-text-${step.color} mb-1`}>
                                {step.title}
                            </h3>
                            <p className="text-slate-400 text-sm uppercase tracking-wider">
                                {step.subtitle}
                            </p>
                        </div>
                        <div className="ml-auto">
                            <div className="text-right">
                                <div className={`text-lg font-bold neon-text-${step.color}`}>
                                    {step.duration}
                                </div>
                                <div className="text-xs text-slate-500 uppercase">Duration</div>
                            </div>
                        </div>
                    </div>

                    <p className="text-slate-300 text-lg leading-relaxed mb-6">
                        {step.description}
                    </p>

                    {/* Progress Indicator */}
                    <div className="space-y-3">
                        <div className="flex justify-between items-center">
                            <span className="text-sm font-medium text-slate-400">Process Status</span>
                            <span className={`text-sm font-bold neon-text-${step.color}`}>
                                {progress}% Complete
                            </span>
                        </div>
                        <div className="w-full bg-gray-700 rounded-full h-2 overflow-hidden">
                            <motion.div
                                className={`h-2 bg-gradient-to-r from-${step.color}-400 to-${step.color}-600 rounded-full`}
                                initial={{ width: 0 }}
                                animate={{ width: `${progress}%` }}
                                transition={{ duration: 1.5, ease: "easeInOut" }}
                            />
                        </div>
                    </div>
                </div>
            </motion.div>
        );
    };

    return (
        <section id="process" className="py-32 relative overflow-hidden bg-cyber-darker">
            {/* Background Effects */}
            <RetroGrid className="absolute inset-0 opacity-20" />
            <FlickeringGrid
                className="absolute inset-0 z-0"
                squareSize={4}
                gridGap={6}
                color="#00D2FF"
                maxOpacity={0.1}
                flickerChance={0.05}
            />
            <div className="scan-lines opacity-20" />
            <div className="neural-network" />

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={containerRef}>
                {/* Section Header */}
                <motion.div 
                    className="text-center mb-20"
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                    viewport={{ once: true }}
                >
                    <SparklesText 
                        text="Neural Process Matrix" 
                        className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tighter mb-8 holographic-text"
                        sparklesCount={12}
                    />
                    
                    <motion.p 
                        className="text-xl md:text-2xl text-slate-300 max-w-4xl mx-auto leading-relaxed"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 0.3 }}
                        viewport={{ once: true }}
                    >
                        A <span className="neon-text-cyan">quantum-enhanced</span> journey from conceptual spark to 
                        <span className="holographic-text"> reality manifestation</span> using advanced neural processing protocols.
                    </motion.p>
                </motion.div>

                {/* Neural Timeline */}
                <div className="max-w-7xl mx-auto">
                    {/* Process Nodes */}
                    <div className="flex justify-center items-center mb-16 relative">
                        <div className="flex space-x-8 md:space-x-16 relative">
                            {/* Neural Connection Lines */}
                            <div className="absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 opacity-30 -z-10" />
                            
                            {processSteps.map((step, index) => (
                                <div key={index} className="relative">
                                    <NeuralNode 
                                        step={step}
                                        index={index}
                                        isActive={index === activeStep}
                                        isCompleted={index < activeStep}
                                    />
                                    
                                    {/* Animated Particles between nodes */}
                                    {index < processSteps.length - 1 && (
                                        <motion.div 
                                            className={`absolute top-1/2 left-full w-8 md:w-16 h-1 ${
                                                index < activeStep ? 'bg-cyan-400' : 'bg-slate-600'
                                            } -z-10`}
                                            animate={index < activeStep ? {
                                                boxShadow: [
                                                    "0 0 5px #00D2FF",
                                                    "0 0 20px #00D2FF", 
                                                    "0 0 5px #00D2FF"
                                                ]
                                            } : {}}
                                            transition={{ duration: 2, repeat: Infinity }}
                                        />
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Step Details Panel */}
                    <div className="max-w-4xl mx-auto">
                        <StepDetails 
                            step={processSteps[activeStep]}
                            index={activeStep}
                            isActive={true}
                        />
                    </div>

                    {/* Process Controls */}
                    <motion.div 
                        className="flex justify-center items-center mt-12 gap-6"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 1 }}
                        viewport={{ once: true }}
                    >
                        <div className="flex gap-3">
                            {processSteps.map((_, index) => (
                                <motion.button
                                    key={index}
                                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                                        index === activeStep 
                                            ? 'bg-cyan-400 scale-125 shadow-cyan-400/50 shadow-lg' 
                                            : index < activeStep 
                                                ? 'bg-green-400' 
                                                : 'bg-slate-600'
                                    }`}
                                    whileHover={{ scale: 1.5 }}
                                    onClick={() => setActiveStep(index)}
                                />
                            ))}
                        </div>
                        
                        <motion.button 
                            aria-label="Initialize Process"
                            className="cyber-button px-8 py-3 text-lg font-bold border-2 border-cyan-400 text-cyan-400 rounded-xl hover:bg-cyan-400/10 transition-all duration-300 focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                            whileHover={{ 
                                scale: 1.05,
                                boxShadow: "0 0 30px rgba(0, 212, 255, 0.5)"
                            }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <Zap className="inline-block w-5 h-5 mr-2" aria-hidden="true" />
                            Initialize Process
                            <ArrowRight className="inline-block w-5 h-5 ml-2" aria-hidden="true" />
                        </motion.button>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default ProcessSection;
