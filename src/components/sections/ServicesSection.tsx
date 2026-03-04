import React from 'react';
import { motion } from 'framer-motion';
import { BentoGrid } from '../magicui/bento-grid';
import { Briefcase, ClipboardPen, Code, PenTool, Rocket, Zap, Database, Globe, Brain, Shield } from 'lucide-react';
import { MagicCard } from '../magicui/magic-card';
import { NeonGradientCard } from '../magicui/neon-gradient-card';
import { BorderBeam } from '../magicui/border-beam';
import { Meteors } from '../magicui/meteors';
import { RetroGrid } from '../magicui/retro-grid';

const features = [
  {
    Icon: Briefcase,
    name: "Business Development",
    description: "Strategic planning and market analysis to ensure your idea has a solid foundation for success.",
    href: "/",
    cta: "Launch Strategy",
    background: (
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-cyan-900/20 backdrop-blur-xl">
        <Meteors number={8} />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,212,255,0.1),transparent_70%)]" />
      </div>
    ),
    className: "lg:col-start-1 lg:col-end-2 lg:row-start-1 lg:row-end-3",
    neonColor: "cyan",
    stats: ["95% Success Rate", "200+ Markets Analyzed"]
  },
  {
    Icon: ClipboardPen,
    name: "Software Prototyping",
    description: "Rapidly create interactive prototypes to visualize and validate your concept before development.",
    href: "/",
    cta: "Build Prototype",
    background: (
      <div className="absolute inset-0 bg-gradient-to-br from-green-900/20 to-emerald-900/20 backdrop-blur-xl">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_70%,rgba(57,255,20,0.1),transparent_70%)]" />
      </div>
    ),
    className: "lg:col-start-2 lg:col-end-3 lg:row-start-1 lg:row-end-2",
    neonColor: "green",
    stats: ["48hr Turnaround", "Interactive Demos"]
  },
  {
    Icon: Code,
    name: "Full-Stack Development",
    description: "End-to-end software development, from robust back-end architecture to seamless front-end experiences.",
    href: "/",
    cta: "Start Coding",
    background: (
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 to-pink-900/20 backdrop-blur-xl">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(138,43,226,0.1),transparent_70%)]" />
      </div>
    ),
    className: "lg:col-start-2 lg:col-end-3 lg:row-start-2 lg:row-end-3",
    neonColor: "purple",
    stats: ["1M+ Lines Deployed", "99.9% Uptime"]
  },
  {
    Icon: PenTool,
    name: "UI/UX Design",
    description: "Crafting intuitive and beautiful user interfaces that provide an exceptional user experience.",
    href: "/",
    cta: "Design Magic",
    background: (
      <div className="absolute inset-0 bg-gradient-to-br from-pink-900/20 to-rose-900/20 backdrop-blur-xl">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(255,20,147,0.1),transparent_70%)]" />
      </div>
    ),
    className: "lg:col-start-3 lg:col-end-4 lg:row-start-1 lg:row-end-2",
    neonColor: "pink",
    stats: ["Pixel Perfect", "User Centered"]
  },
  {
    Icon: Rocket,
    name: "Launch Strategy",
    description: "Go-to-market strategies and support to ensure your product launch reaches its target audience effectively.",
    href: "/",
    cta: "Launch Now",
    background: (
      <div className="absolute inset-0 bg-gradient-to-br from-orange-900/20 to-yellow-900/20 backdrop-blur-xl">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_80%,rgba(255,107,0,0.1),transparent_70%)]" />
        <Meteors number={10} />
      </div>
    ),
    className: "lg:col-start-3 lg:col-end-4 lg:row-start-2 lg:row-end-3",
    neonColor: "orange",
    stats: ["Global Reach", "Market Domination"]
  },
];

const additionalServices = [
  {
    Icon: Database,
    name: "AI Integration",
    description: "Cutting-edge artificial intelligence and machine learning solutions.",
    color: "cyan",
    gradient: "from-cyan-500 to-blue-600"
  },
  {
    Icon: Shield,
    name: "Cybersecurity",
    description: "Enterprise-grade security solutions and penetration testing.",
    color: "red",
    gradient: "from-red-500 to-pink-600"
  },
  {
    Icon: Globe,
    name: "Cloud Architecture",
    description: "Scalable cloud infrastructure and DevOps automation.",
    color: "green",
    gradient: "from-green-500 to-emerald-600"
  },
  {
    Icon: Brain,
    name: "Neural Networks",
    description: "Deep learning models and neural network architectures.",
    color: "purple",
    gradient: "from-purple-500 to-indigo-600"
  }
];

const ServicesSection = () => {
    return (
        <section id="services" className="py-32 md:py-48 relative overflow-hidden bg-cyber-dark">
            {/* Background Effects */}
            <RetroGrid className="absolute inset-0 opacity-20" />
            <div className="neural-network" />
            <div className="scan-lines opacity-30" />
            
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Section Header */}
                <motion.div 
                    className="text-center mb-20"
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                    viewport={{ once: true }}
                >
                    <motion.h2 
                        className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tighter mb-8"
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        viewport={{ once: true }}
                    >
                        <span className="holographic-text">
                            What We Build
                        </span>
                    </motion.h2>
                    
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        viewport={{ once: true }}
                    >
                        <p className="text-xl md:text-2xl text-slate-300 max-w-4xl mx-auto leading-relaxed">
                            A complete suite of cutting-edge services to transform your idea into a market-dominating product. 
                            We don't just build software – we architect the future.
                        </p>
                    </motion.div>
                </motion.div>
                
                {/* Main Bento Grid */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    viewport={{ once: true }}
                >
                    <BentoGrid className="lg:grid-rows-2 gap-6">
                        {features.map((feature, index) => (
                            <motion.div
                                key={feature.name}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                viewport={{ once: true }}
                                whileHover={{ scale: 1.02 }}
                                className={feature.className}
                            >
                                <NeonGradientCard 
                                    className="cyber-card group h-full p-8 relative overflow-hidden transition-all duration-300"
                                    borderSize={2}
                                    borderRadius={20}
                                    neonColors={{
                                        firstColor: feature.neonColor === 'cyan' ? '#00D2FF' : 
                                                   feature.neonColor === 'green' ? '#39FF14' :
                                                   feature.neonColor === 'purple' ? '#8A2BE2' :
                                                   feature.neonColor === 'pink' ? '#FF1493' : '#FF6B00',
                                        secondColor: feature.neonColor === 'cyan' ? '#00FFFF' : 
                                                    feature.neonColor === 'green' ? '#00FF7F' :
                                                    feature.neonColor === 'purple' ? '#DA70D6' :
                                                    feature.neonColor === 'pink' ? '#FF69B4' : '#FFA500'
                                    }}
                                >
                                    {feature.background}
                                    <BorderBeam size={100} duration={15} delay={index * 3} />
                                    
                                    <div className="relative z-10 h-full flex flex-col">
                                        {/* Icon */}
                                        <motion.div 
                                            className={`mb-6 inline-block p-4 rounded-2xl bg-gradient-to-br from-${feature.neonColor}-500/20 to-${feature.neonColor}-600/20 border border-${feature.neonColor}-400/30`}
                                            whileHover={{ scale: 1.1 }}
                                            transition={{ type: "spring", duration: 0.3 }}
                                        >
                                            <feature.Icon className={`w-8 h-8 neon-text-${feature.neonColor}`} />
                                        </motion.div>
                                        
                                        {/* Title */}
                                        <h3 className="text-2xl font-bold text-white mb-4 group-hover:neon-text-cyan transition-all duration-300">
                                            {feature.name}
                                        </h3>
                                        
                                        {/* Description */}
                                        <p className="text-slate-300 text-base leading-relaxed mb-6 flex-grow">
                                            {feature.description}
                                        </p>
                                        
                                        {/* Stats */}
                                        <div className="grid grid-cols-1 gap-2 mb-6">
                                            {feature.stats.map((stat, statIndex) => (
                                                <div key={statIndex} className={`text-sm font-semibold neon-text-${feature.neonColor} opacity-80`}>
                                                    &gt; {stat}
                                                </div>
                                            ))}
                                        </div>
                                        
                                        {/* CTA Button */}
                                        <a href="#contact" className="block w-full" aria-label={`${feature.cta} for ${feature.name}`}>
                                            <motion.button 
                                                className={`cyber-button w-full py-3 px-6 rounded-xl border-2 border-${feature.neonColor}-400 text-${feature.neonColor}-400 font-bold hover:bg-${feature.neonColor}-400/10 transition-all duration-300 focus-visible:ring-2 focus-visible:ring-${feature.neonColor}-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black`}
                                                whileHover={{ scale: 1.03 }}
                                                whileTap={{ scale: 0.97 }}
                                            >
                                                {feature.cta}
                                            </motion.button>
                                        </a>
                                    </div>
                                </NeonGradientCard>
                            </motion.div>
                        ))}
                    </BentoGrid>
                </motion.div>
                
                {/* Additional Services Grid */}
                <motion.div 
                    className="mt-20"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                    viewport={{ once: true }}
                >
                    <h3 className="text-3xl md:text-4xl font-bold text-center mb-12 holographic-text">
                        Unlimited Capabilities
                    </h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {additionalServices.map((service, index) => (
                            <motion.div
                                key={service.name}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                viewport={{ once: true }}
                                whileHover={{ scale: 1.03 }}
                            >
                                <MagicCard 
                                    className="cyber-card p-6 h-full bg-gradient-to-br from-gray-900/50 to-gray-800/50 backdrop-blur-xl border border-white/10"
                                    gradientColor={service.color === 'cyan' ? '#00D2FF' : 
                                                  service.color === 'red' ? '#FF1493' :
                                                  service.color === 'green' ? '#39FF14' : '#8A2BE2'}
                                >
                                    <div className="text-center">
                                        <motion.div 
                                            className={`inline-block p-4 mb-4 rounded-full bg-gradient-to-r ${service.gradient} bg-opacity-20`}
                                            whileHover={{ scale: 1.1 }}
                                            transition={{ duration: 0.3 }}
                                        >
                                            <service.Icon className={`w-8 h-8 text-${service.color}-400`} />
                                        </motion.div>
                                        <h4 className="text-xl font-bold text-white mb-3">
                                            {service.name}
                                        </h4>
                                        <p className="text-slate-400 text-sm leading-relaxed">
                                            {service.description}
                                        </p>
                                    </div>
                                </MagicCard>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
                
                {/* Call to Action */}
                <motion.div 
                    className="text-center mt-16"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1 }}
                    viewport={{ once: true }}
                >
                    <a href="#contact" aria-label="Start Building the Future - Contact Us">
                        <motion.button 
                            className="cyber-button px-12 py-6 text-xl font-bold border-2 border-cyan-400 text-cyan-400 rounded-2xl hover:bg-cyan-400/10 transition-all duration-300 focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                            whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(0, 212, 255, 0.3)" }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <Zap className="inline-block w-6 h-6 mr-3" aria-hidden="true" />
                            Start Building the Future
                            <Zap className="inline-block w-6 h-6 ml-3" aria-hidden="true" />
                        </motion.button>
                    </a>
                </motion.div>
            </div>
        </section>
    );
};

export default ServicesSection;
