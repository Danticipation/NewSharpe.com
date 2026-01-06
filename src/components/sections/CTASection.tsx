import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Star, Sparkles, Globe, Brain, Code } from 'lucide-react';
import { Button } from '../shadcnui/button';
import { SparklesText } from '../magicui/sparkles-text';
import { MagicCard } from '../magicui/magic-card';
import { Particles } from '../magicui/particles';
import { NumberTicker } from '../magicui/number-ticker';
import { Globe as Globe3D } from '../magicui/globe';
import { useIntersectionObserver, usePerformanceMode, getPerformanceSettings } from '../../utils/performance';

const CTASection = () => {
  const [sectionRef, isInView] = useIntersectionObserver();
  const performanceMode = usePerformanceMode();
  const settings = getPerformanceSettings(performanceMode);

  const stats = [
    { number: 100, suffix: '+', label: 'Projects Launched' },
    { number: 50000, suffix: '+', label: 'Lines of Code' },
    { number: 99.9, suffix: '%', label: 'Uptime' },
    { number: 24, suffix: '/7', label: 'Innovation Mode' }
  ];

  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Development',
      description: 'Leverage cutting-edge artificial intelligence'
    },
    {
      icon: Globe,
      title: 'Global Scale',
      description: 'Built for worldwide deployment'
    },
    {
      icon: Zap,
      title: 'Lightning Fast',
      description: 'Optimized for maximum performance'
    },
    {
      icon: Code,
      title: 'Future-Proof',
      description: 'Technology that evolves with you'
    }
  ];

  return (
    <section ref={sectionRef as React.RefObject<HTMLElement>} className="relative py-32 overflow-hidden bg-cyber-black">
      {/* Conditional Background Effects Based on Performance */}
      {isInView && (
        <>
          {settings.enableMatrixRain && (
            <div className="absolute inset-0 opacity-20">
              <div className="matrix-rain opacity-10" />
            </div>
          )}
          
          {settings.enableScanLines && (
            <div className="scan-lines opacity-5" />
          )}

          {/* Reduced opacity Globe for better performance */}
          {settings.enableComplexEffects && (
            <div className="absolute inset-0 opacity-15 z-10">
              <Globe3D className="h-full w-full" />
            </div>
          )}

          {/* Optimized Particles */}
          <Particles
            className="absolute inset-0"
            quantity={settings.particles}
            ease={60}
            color="#00FFFF"
            refresh={false}
          />
        </>
      )}

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        {/* Main CTA Content - Only animate when in view */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 100 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 100 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <SparklesText
            text="Ready to Build the Future?"
            className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tighter mb-8 holographic-text"
            sparklesCount={settings.sparkles}
          />

          <motion.p
            className="text-xl md:text-2xl text-slate-300 max-w-4xl mx-auto leading-relaxed mb-12"
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            Join the <span className="neon-text-cyan">revolution</span> of innovators who chose 
            NewSharpe Inc to turn their <span className="holographic-text">impossible ideas</span> into 
            world-changing reality.
          </motion.p>

          {/* Simplified Button Group */}
          <motion.div
            className="flex flex-col sm:flex-row justify-center items-center gap-6 mb-16"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            {/* Primary CTA Button */}
            <motion.div
              whileHover={settings.enableComplexEffects ? { scale: 1.05 } : {}}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto"
            >
              <a href="#contact" aria-label="Transform Your Vision Into Reality - Contact Us">
                <Button className="w-full sm:w-auto px-12 py-6 text-xl font-bold bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 text-white border-0 rounded-2xl shadow-2xl hover:shadow-cyan-500/25 transition-all duration-300 focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black">
                  <Sparkles className="mr-3 h-6 w-6" aria-hidden="true" />
                  Transform Your Vision Into Reality
                  <Sparkles className="ml-3 h-6 w-6" aria-hidden="true" />
                </Button>
              </a>
            </motion.div>

            {/* Secondary Button */}
            <motion.div
              whileHover={settings.enableComplexEffects ? { scale: 1.05 } : {}}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto"
            >
              <a href="#services" aria-label="View Our Services">
                <Button 
                  variant="outline"
                  className="w-full sm:w-auto px-8 py-6 text-lg font-bold border-2 border-pink-400 text-pink-300 bg-black/40 hover:bg-pink-400/10 hover:text-pink-200 rounded-2xl backdrop-blur-sm transition-all duration-300 focus-visible:ring-2 focus-visible:ring-pink-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                >
                  <Star className="mr-3 h-5 w-5" aria-hidden="true" />
                  View Services
                </Button>
              </a>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Optimized Stats Counter */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto mb-16"
          initial={{ opacity: 0, y: 80 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 80 }}
          transition={{ duration: 1, delay: 0.7 }}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="cyber-card p-6 text-center relative overflow-hidden"
              whileHover={settings.enableComplexEffects ? { 
                scale: 1.03,
                boxShadow: "0 15px 30px rgba(0, 212, 255, 0.2)"
              } : {}}
              transition={{ type: "spring", stiffness: 300, damping: 15 }}
            >
              <div className="relative z-10">
                <div className="text-2xl md:text-3xl font-black mb-2 neon-text-cyan">
                  {isInView ? <NumberTicker value={stat.number} /> : stat.number}
                  {stat.suffix}
                </div>
                <div className="text-slate-400 text-sm font-medium uppercase tracking-wider">
                  {stat.label}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Simplified Feature Highlights */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mb-16"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 1, delay: 0.9 }}
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.6, delay: index * 0.1 + 1 }}
                whileHover={settings.enableComplexEffects ? { scale: 1.02 } : {}}
              >
                <MagicCard
                  className="cyber-card p-6 h-full bg-gradient-to-br from-gray-900/30 to-gray-800/30 backdrop-blur-lg border border-cyan-400/20"
                  gradientColor="#00D2FF"
                >
                  <div className="text-center">
                    <div className="inline-block p-3 mb-3 rounded-full bg-gradient-to-r from-cyan-500/20 to-purple-600/20 border border-cyan-400/30">
                      <Icon className="w-6 h-6 neon-text-cyan" />
                    </div>
                    <h4 className="text-lg font-bold text-white mb-2">
                      {feature.title}
                    </h4>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </MagicCard>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Final Message */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 1, delay: 1.2 }}
        >
          <motion.p
            className="text-lg text-slate-400 max-w-2xl mx-auto"
          >
            Don't let your <span className="holographic-text">brilliant idea</span> stay just an idea.
            Join the ranks of visionaries who trusted NewSharpe Inc with their most ambitious projects.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
