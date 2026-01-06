import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Building2, FlaskConical, ArrowRight, Sparkles, Briefcase, Brain } from 'lucide-react';
import { Button } from './shadcnui/button';

interface ExperienceSelectorProps {
  onSelectExperience: (experience: 'executive' | 'neural') => void;
}

const ExperienceSelector: React.FC<ExperienceSelectorProps> = ({ onSelectExperience }) => {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  const experiences = [
    {
      id: 'executive',
      title: 'Executive Suite',
      subtitle: 'Professional Experience',
      description: 'Clean, professional interface designed for enterprise decision-makers and traditional business environments.',
      icon: Building2,
      accent: Briefcase,
      features: [
        'Traditional Corporate Design',
        'Professional Presentation',
        'Enterprise-Focused Content',
        'Familiar Navigation Patterns'
      ],
      colors: {
        primary: 'from-slate-600 to-slate-800',
        accent: 'border-slate-400 text-slate-700',
        glow: 'hover:shadow-slate-400/20'
      },
      buttonStyle: 'bg-slate-700 hover:bg-slate-600 text-white border-0'
    },
    {
      id: 'neural',
      title: 'Neural Lab', 
      subtitle: 'Innovation Experience',
      description: 'Cutting-edge cyberpunk interface showcasing our advanced technological capabilities and futuristic approach.',
      icon: FlaskConical,
      accent: Brain,
      features: [
        'Futuristic Cyberpunk Design',
        'Interactive Neural Elements', 
        'AI-Enhanced Animations',
        'Next-Generation Interface'
      ],
      colors: {
        primary: 'from-cyan-600 to-purple-700',
        accent: 'border-cyan-400 text-cyan-400',
        glow: 'hover:shadow-cyan-400/30'
      },
      buttonStyle: 'bg-gradient-to-r from-cyan-500 to-purple-600 text-white border-0'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-900 to-black flex items-center justify-center p-4 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,rgba(59,130,246,0.1),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_75%,rgba(168,85,247,0.1),transparent_50%)]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <motion.div 
            className="flex items-center justify-center gap-3 mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <div className="p-3 rounded-xl bg-gradient-to-br from-cyan-500/20 to-purple-600/20 border border-cyan-400/50">
              <Building2 className="h-8 w-8 text-cyan-400" />
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight">
              NewSharpe Inc
            </h1>
          </motion.div>
          
          <motion.p 
            className="text-xl md:text-2xl text-slate-300 mb-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.7 }}
          >
            Choose Your Experience
          </motion.p>
          
          <motion.p 
            className="text-slate-400 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.9 }}
          >
            Select the interface that best matches your preferences and business environment.
          </motion.p>
        </motion.div>

        {/* Experience Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {experiences.map((experience, index) => {
            const MainIcon = experience.icon;
            const AccentIcon = experience.accent;
            const isHovered = hoveredCard === experience.id;
            
            return (
              <motion.div
                key={experience.id}
                role="button"
                aria-label={`Select ${experience.title}: ${experience.subtitle}`}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    onSelectExperience(experience.id as 'executive' | 'neural');
                  }
                }}
                className={`relative p-8 rounded-2xl border-2 transition-all duration-500 cursor-pointer backdrop-blur-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-4 focus-visible:ring-offset-black ${
                  isHovered 
                    ? `${experience.colors.accent} ${experience.colors.glow} shadow-2xl scale-105` 
                    : 'border-slate-600 hover:border-slate-500'
                } ${experience.id === 'neural' ? 'bg-gradient-to-br from-slate-900/50 to-slate-800/50' : 'bg-slate-900/50'}`}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 + index * 0.2 }}
                onHoverStart={() => setHoveredCard(experience.id)}
                onHoverEnd={() => setHoveredCard(null)}
                whileHover={{ scale: 1.02 }}
                onClick={() => onSelectExperience(experience.id as 'executive' | 'neural')}
              >
                {/* Background Pattern */}
                <div className="absolute inset-0 rounded-2xl overflow-hidden">
                  <div className={`absolute inset-0 bg-gradient-to-br ${experience.colors.primary} opacity-10`} />
                  {experience.id === 'neural' && (
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,255,255,0.05),transparent_70%)]" />
                  )}
                </div>

                <div className="relative z-10">
                  {/* Header */}
                  <div className="flex items-center gap-4 mb-6">
                    <motion.div 
                      className={`p-4 rounded-xl ${
                        experience.id === 'neural' 
                          ? 'bg-gradient-to-br from-cyan-500/20 to-purple-600/20 border border-cyan-400/50' 
                          : 'bg-slate-700/50 border border-slate-500/50'
                      }`}
                      animate={isHovered ? { scale: 1.1, rotate: 5 } : { scale: 1, rotate: 0 }}
                      transition={{ type: "spring", stiffness: 400 }}
                    >
                      <MainIcon className={`w-8 h-8 ${
                        experience.id === 'neural' ? 'text-cyan-400' : 'text-slate-400'
                      }`} />
                    </motion.div>
                    
                    <div>
                      <h2 className="text-2xl font-bold text-white">
                        {experience.title}
                      </h2>
                      <p className={`text-sm font-medium ${
                        experience.id === 'neural' ? 'text-cyan-400' : 'text-slate-400'
                      }`}>
                        {experience.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-slate-300 leading-relaxed mb-6">
                    {experience.description}
                  </p>

                  {/* Features */}
                  <div className="space-y-3 mb-8">
                    {experience.features.map((feature, featureIndex) => (
                      <motion.div 
                        key={featureIndex}
                        className="flex items-center gap-3"
                        initial={{ opacity: 0, x: -20 }}
                        animate={isHovered ? { opacity: 1, x: 0 } : { opacity: 0.7, x: 0 }}
                        transition={{ duration: 0.3, delay: featureIndex * 0.1 }}
                      >
                        <AccentIcon className={`w-4 h-4 ${
                          experience.id === 'neural' ? 'text-cyan-400' : 'text-slate-400'
                        }`} />
                        <span className="text-slate-300 text-sm">{feature}</span>
                      </motion.div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button 
                      className={`w-full py-4 text-lg font-bold rounded-xl ${experience.buttonStyle} transition-all duration-300`}
                    >
                      <span>Enter {experience.title}</span>
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                  </motion.div>
                </div>

                {/* Hover Accent */}
                {isHovered && experience.id === 'neural' && (
                  <motion.div
                    className="absolute top-4 right-4"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0 }}
                  >
                    <Sparkles className="w-6 h-6 text-cyan-400" />
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Footer Note */}
        <motion.div 
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
        >
          <p className="text-slate-500 text-sm">
            You can change your experience preference at any time from the site settings.
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default ExperienceSelector;
