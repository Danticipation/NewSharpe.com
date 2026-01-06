import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Marquee } from '../magicui/marquee';
import { BorderBeam } from '../magicui/border-beam';
import { MagicCard } from '../magicui/magic-card';
import { FlickeringGrid } from '../magicui/flickering-grid';
import { Avatar, AvatarFallback, AvatarImage } from '../shadcnui/avatar';
import { Brain, Zap, TrendingUp, Shield, Cpu, Eye, BarChart3 } from 'lucide-react';
import { useIntersectionObserver, usePerformanceMode, getPerformanceSettings } from '../../utils/performance';

const cyberpunkTestimonials = [
  {
    name: "Dr. Alex Quantum",
    title: "Neural Interface Pioneer", 
    company: "QuantumTech Industries",
    username: "@alex_neural",
    body: "NewSharpe's AI-driven development process revolutionized our quantum computing interface. Their neural algorithms exceeded our wildest expectations.",
    img: "https://avatar.vercel.sh/alex.png",
    sentiment: 98.7,
    neuralCompatibility: 94,
    projectSuccess: 100,
    rating: 5.0,
    location: "Neo Tokyo",
    industry: "Quantum Computing"
  },
  {
    name: "Zara CyberSmith",
    title: "Blockchain Architect",
    company: "CryptoVault Corp",
    username: "@zara_crypto",
    body: "The holographic prototyping phase was mind-blowing. They transformed my abstract blockchain vision into a tangible reality using pure innovation.",
    img: "https://avatar.vercel.sh/zara.png",
    sentiment: 96.2,
    neuralCompatibility: 91,
    projectSuccess: 98,
    rating: 4.9,
    location: "Digital Metropolis",
    industry: "Blockchain"
  },
  {
    name: "Marcus NeoCode",
    title: "AI Systems Director",
    company: "SynapseCore Labs",
    username: "@marcus_ai",
    body: "NewSharpe doesn't just build software—they architect digital ecosystems. Their quantum development protocols are from the future.",
    img: "https://avatar.vercel.sh/marcus.png",
    sentiment: 99.1,
    neuralCompatibility: 96,
    projectSuccess: 99,
    rating: 5.0,
    location: "Cyber District 7",
    industry: "AI Research"
  },
  {
    name: "Luna DataStream",
    title: "Virtual Reality Engineer", 
    company: "Hologram Dynamics",
    username: "@luna_vr",
    body: "The neural mapping phase identified patterns in my data I never knew existed. Their AI predicted market trends with 99.3% accuracy.",
    img: "https://avatar.vercel.sh/luna.png",
    sentiment: 97.8,
    neuralCompatibility: 93,
    projectSuccess: 97,
    rating: 4.8,
    location: "Virtual Tokyo",
    industry: "VR/AR"
  },
  {
    name: "Kai CyberForge",
    title: "Quantum Developer",
    company: "NeuralSoft Systems", 
    username: "@kai_quantum",
    body: "They utilized deep learning algorithms to optimize my platform's performance by 847%. The quantum development phase was absolutely revolutionary.",
    img: "https://avatar.vercel.sh/kai.png",
    sentiment: 95.4,
    neuralCompatibility: 89,
    projectSuccess: 96,
    rating: 4.7,
    location: "New Singapore",
    industry: "Software Dev"
  },
  {
    name: "Nova TechStorm",
    title: "Cybersecurity Analyst",
    company: "Shield Protocol Inc",
    username: "@nova_secure",
    body: "Their security protocols use advanced neural networks that adapt in real-time. My platform has been impenetrable since launch.",
    img: "https://avatar.vercel.sh/nova.png",
    sentiment: 98.9,
    neuralCompatibility: 95,
    projectSuccess: 100,
    rating: 5.0,
    location: "Cyber Fortress",
    industry: "Cybersecurity"
  },
];

interface NeuralAvatarProps {
  img: string;
  name: string;
  isGenerating?: boolean;
  enableAnimations?: boolean;
}

const NeuralAvatar = ({ img, name, isGenerating = false, enableAnimations = true }: NeuralAvatarProps) => {
  return (
    <div className="relative">
      <div className={`relative overflow-hidden rounded-full ${isGenerating && enableAnimations ? 'animate-pulse' : ''}`}>
        <Avatar className="w-16 h-16 border-2 border-cyan-400/50">
          <AvatarImage src={img} />
          <AvatarFallback className="bg-gradient-to-br from-cyan-900 to-purple-900 text-cyan-300 font-bold">
            {name.charAt(0)}
          </AvatarFallback>
        </Avatar>
        
        {/* Simplified Neural Network Overlay */}
        {enableAnimations && (
          <div className="absolute inset-0 rounded-full overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/20 to-purple-600/20" />
            {/* Reduced neural dots for performance */}
            <div className="absolute inset-0">
              {[...Array(4)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1 h-1 bg-cyan-400 rounded-full"
                  style={{
                    left: `${25 + (i * 15)}%`,
                    top: `${20 + (i * 15)}%`
                  }}
                  animate={{
                    opacity: [0.3, 1, 0.3],
                    scale: [0.5, 1.2, 0.5]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: i * 0.3
                  }}
                />
              ))}
            </div>
          </div>
        )}
        
        {/* Simplified Scanning Line */}
        {isGenerating && enableAnimations && (
          <motion.div 
            className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-400/50 to-transparent"
            animate={{ y: ["-100%", "200%"] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          />
        )}
      </div>
      
      {/* Neural Status Indicator */}
      <motion.div 
        className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-black flex items-center justify-center"
        animate={enableAnimations ? { scale: [1, 1.2, 1] } : {}}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <Brain className="w-3 h-3 text-white" />
      </motion.div>
    </div>
  );
};

interface SentimentAnalysisProps {
  sentiment: number;
  neuralCompatibility: number;
  projectSuccess: number;
}

const SentimentAnalysis = ({ sentiment, neuralCompatibility, projectSuccess }: SentimentAnalysisProps) => {
  return (
    <div className="space-y-2 text-xs">
      <div className="flex justify-between items-center">
        <span className="text-slate-400">Sentiment AI:</span>
        <span className="neon-text-green font-mono">{sentiment}%</span>
      </div>
      <div className="flex justify-between items-center">
        <span className="text-slate-400">Neural Sync:</span>
        <span className="neon-text-cyan font-mono">{neuralCompatibility}%</span>
      </div>
      <div className="flex justify-between items-center">
        <span className="text-slate-400">Success Rate:</span>
        <span className="neon-text-purple font-mono">{projectSuccess}%</span>
      </div>
    </div>
  );
};

interface CyberpunkReviewCardProps {
  name: string;
  title: string;
  company: string;
  username: string;
  body: string;
  img: string;
  sentiment: number;
  neuralCompatibility: number;
  projectSuccess: number;
  rating: number;
  location: string;
  industry: string;
  isGenerating?: boolean;
  enableAnimations?: boolean;
}

const CyberpunkReviewCard = ({
  name,
  title,
  company,
  body,
  img,
  sentiment,
  neuralCompatibility,
  projectSuccess,
  location,
  industry,
  isGenerating = false,
  enableAnimations = true
}: CyberpunkReviewCardProps) => {
  const [isGlitching, setIsGlitching] = useState(false);

  useEffect(() => {
    if (!enableAnimations) return;
    
    const glitchInterval = setInterval(() => {
      if (Math.random() < 0.1) {
        setIsGlitching(true);
        setTimeout(() => setIsGlitching(false), 200);
      }
    }, 5000); // Increased interval for better performance

    return () => clearInterval(glitchInterval);
  }, [enableAnimations]);

  return (
    <motion.div
      className="relative w-80 cursor-pointer"
      whileHover={enableAnimations ? { 
        scale: 1.02, // Reduced scale for performance
        rotateY: 2,   // Reduced rotation
        z: 20         // Reduced z-transform
      } : {}}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <MagicCard 
        className={`cyber-card p-6 relative overflow-hidden backdrop-blur-xl border border-cyan-400/30 ${
          isGlitching ? 'animate-pulse' : ''
        }`}
        gradientColor="#00D2FF"
      >
        {enableAnimations && <BorderBeam size={120} duration={12} delay={Math.random() * 4} />}
        
        {/* Reduced meteors for performance */}
        {enableAnimations && <div className="absolute inset-0 opacity-30">
          {[...Array(2)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-0.5 h-6 bg-gradient-to-b from-cyan-400 to-transparent rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`
              }}
              animate={{
                x: [0, 30],
                y: [0, 30],
                opacity: [0, 0.8, 0]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                delay: i * 3,
                ease: "linear"
              }}
            />
          ))}
        </div>}
        
        <div className="relative z-10">
          {/* Header */}
          <div className="flex items-start gap-4 mb-4">
            <NeuralAvatar 
              img={img} 
              name={name} 
              isGenerating={isGenerating} 
              enableAnimations={enableAnimations}
            />
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <h3 className={`font-bold text-white truncate ${isGlitching ? 'glitch-text' : ''}`} data-text={name}>
                  {name}
                </h3>
                {/* Removed star ratings for cleaner look */}
              </div>
              
              <p className="text-xs text-slate-400 mb-1">{title}</p>
              <p className="text-xs neon-text-cyan">{company}</p>
              <p className="text-xs text-slate-500 font-mono">{location} • {industry}</p>
            </div>
          </div>

          {/* Testimonial */}
          <blockquote className={`text-sm text-slate-300 leading-relaxed mb-4 ${isGlitching ? 'glitch-text' : ''}`} data-text={body}>
            "{body}"
          </blockquote>

          {/* Neural Analytics */}
          <div className="grid grid-cols-2 gap-4">
            <SentimentAnalysis 
              sentiment={sentiment}
              neuralCompatibility={neuralCompatibility}
              projectSuccess={projectSuccess}
            />
            
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Cpu className="w-4 h-4 neon-text-cyan" />
                <span className="text-xs text-slate-400">AI Verified</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 neon-text-green" />
                <span className="text-xs text-slate-400">Quantum Secured</span>
              </div>
              <div className="flex items-center gap-2">
                <BarChart3 className="w-4 h-4 neon-text-purple" />
                <span className="text-xs text-slate-400">Neural Analyzed</span>
              </div>
            </div>
          </div>

          {/* Generation Status */}
          {isGenerating && enableAnimations && (
            <motion.div 
              className="absolute bottom-2 right-2 flex items-center gap-2 text-xs neon-text-green"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              <Eye className="w-4 h-4" />
              <span>AI Generating...</span>
            </motion.div>
          )}
        </div>
      </MagicCard>
    </motion.div>
  );
};

const TestimonialsSection = () => {
  const [sectionRef, isInView] = useIntersectionObserver();
  const performanceMode = usePerformanceMode();
  const settings = getPerformanceSettings(performanceMode);
  const [generatingNew, setGeneratingNew] = useState(false);
  const [displayedTestimonials, setDisplayedTestimonials] = useState(cyberpunkTestimonials);

  // Only run generation animation if complex effects are enabled
  useEffect(() => {
    if (!settings.enableComplexEffects || !isInView) return;
    
    const generateInterval = setInterval(() => {
      setGeneratingNew(true);
      
      setTimeout(() => {
        setGeneratingNew(false);
        setDisplayedTestimonials(prev => [...prev.slice(1), prev[0]]);
      }, 3000);
    }, 20000); // Increased interval for better performance

    return () => clearInterval(generateInterval);
  }, [settings.enableComplexEffects, isInView]);

  const firstRow = displayedTestimonials.slice(0, Math.ceil(displayedTestimonials.length / 2));
  const secondRow = displayedTestimonials.slice(Math.ceil(displayedTestimonials.length / 2));

  return (
    <section ref={sectionRef} id="testimonials" className="py-32 relative overflow-hidden bg-cyber-dark">
      {/* Conditional Background Effects */}
      {isInView && settings.enableComplexEffects && (
        <FlickeringGrid
          className="absolute inset-0 z-0"
          squareSize={4}
          gridGap={6}
          color="#8A2BE2"
          maxOpacity={0.2}
          flickerChance={0.1}
        />
      )}
      
      {isInView && settings.enableMatrixRain && (
        <div className="neural-network opacity-20" />
      )}
      
      {isInView && settings.enableScanLines && (
        <div className="scan-lines opacity-10" />
      )}

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 1 }}
        >
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tighter mb-8 holographic-text">
            Neural Testimonial Matrix
          </h2>
          
          <motion.p 
            className="text-xl md:text-2xl text-slate-300 max-w-4xl mx-auto leading-relaxed mb-8"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            Real-time <span className="neon-text-cyan">AI-analyzed feedback</span> from visionaries who trusted 
            NewSharpe Inc to <span className="holographic-text">manifest their impossible dreams</span> into reality.
          </motion.p>

          {/* AI Generation Status - Only show if complex effects enabled */}
          {settings.enableComplexEffects && (
            <motion.div 
              className="flex justify-center items-center gap-4 text-sm"
              animate={{ opacity: generatingNew ? 1 : 0.6 }}
            >
              <Brain className={`w-5 h-5 ${generatingNew ? 'neon-text-green animate-pulse' : 'text-slate-500'}`} />
              <span className={`${generatingNew ? 'neon-text-green' : 'text-slate-500'}`}>
                {generatingNew ? 'AI Generating New Testimonials...' : 'Neural Network Standby'}
              </span>
              <TrendingUp className={`w-5 h-5 ${generatingNew ? 'neon-text-cyan animate-bounce' : 'text-slate-500'}`} />
            </motion.div>
          )}
        </motion.div>

        {/* Floating Testimonials - Only animate if in view */}
        {isInView && (
          <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-lg py-20">
            <Marquee pauseOnHover className="[--duration:120s] mb-8">
              {firstRow.map((testimonial, index) => (
                <CyberpunkReviewCard 
                  key={`${testimonial.username}-${index}`} 
                  {...testimonial} 
                  isGenerating={generatingNew && index === 0}
                  enableAnimations={settings.enableComplexEffects}
                />
              ))}
            </Marquee>
            
            <Marquee reverse pauseOnHover className="[--duration:150s]">
              {secondRow.map((testimonial, index) => (
                <CyberpunkReviewCard 
                  key={`${testimonial.username}-${index}-reverse`} 
                  {...testimonial} 
                  isGenerating={generatingNew && index === 1}
                  enableAnimations={settings.enableComplexEffects}
                />
              ))}
            </Marquee>

            {/* Gradient Overlays */}
            <div className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-cyber-dark"></div>
            <div className="pointer-events-none absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-cyber-dark"></div>
          </div>
        )}

        {/* Neural Analytics Summary - Only animate if in view */}
        {isInView && (
          <motion.div 
            className="mt-16 max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { label: "Avg Sentiment", value: "97.2%", icon: Brain, color: "green" },
                { label: "Neural Sync", value: "92.8%", icon: Zap, color: "cyan" },
                { label: "Success Rate", value: "98.3%", icon: TrendingUp, color: "purple" },
                { label: "AI Verified", value: "100%", icon: Shield, color: "pink" }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  className="cyber-card p-6 text-center relative overflow-hidden"
                  whileHover={settings.enableComplexEffects ? { scale: 1.03, rotateY: 2 } : {}}
                  transition={{ type: "spring", stiffness: 300 }}
                  aria-label={`${stat.label}: ${stat.value}`}
                >
                  <stat.icon className={`w-8 h-8 mx-auto mb-3 neon-text-${stat.color}`} aria-hidden="true" />
                  <div className={`text-2xl font-black neon-text-${stat.color} mb-1`}>
                    {stat.value}
                  </div>
                  <div className="text-slate-400 text-sm font-medium uppercase tracking-wider">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default TestimonialsSection;
