import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Settings, Zap, Eye, Monitor } from 'lucide-react';
import { Button } from './shadcnui/button';

const PerformanceControl = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [performanceMode, setPerformanceMode] = useState(
    typeof window !== 'undefined' && localStorage.getItem('performanceMode') ? localStorage.getItem('performanceMode') : 'medium'
  );

  const handleModeChange = (mode: string) => {
    setPerformanceMode(mode);
    if (typeof window !== 'undefined') {
      localStorage.setItem('performanceMode', mode);
      window.location.reload(); // Reload to apply new settings
    }
  };

  const performanceModes = [
    {
      id: 'low',
      name: 'Performance Mode',
      description: 'Minimal effects for better performance',
      icon: Zap,
      color: 'green'
    },
    {
      id: 'medium',
      name: 'Balanced Mode',
      description: 'Good balance of effects and performance',
      icon: Monitor,
      color: 'cyan'
    },
    {
      id: 'high',
      name: 'Visual Mode',
      description: 'Full effects for powerful devices',
      icon: Eye,
      color: 'purple'
    }
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="absolute bottom-16 right-0 w-80 cyber-card p-6 bg-black/90 backdrop-blur-xl border border-cyan-400/30 rounded-2xl"
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Settings className="w-5 h-5 neon-text-cyan" />
              Performance Settings
            </h3>
            
            <div className="space-y-3">
              {performanceModes.map((mode) => {
                const Icon = mode.icon;
                const isActive = performanceMode === mode.id;
                return (
                  <motion.button
                    key={mode.id}
                    onClick={() => handleModeChange(mode.id)}
                    aria-label={`Set performance to ${mode.name}: ${mode.description}`}
                    aria-pressed={isActive}
                    className={`w-full p-4 rounded-xl border-2 transition-all duration-300 text-left focus-visible:ring-2 focus-visible:ring-${mode.color}-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black ${
                      isActive
                        ? `border-${mode.color}-400 bg-${mode.color}-500/10`
                        : 'border-slate-600 hover:border-slate-400 bg-slate-800/50'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className={`w-6 h-6 ${
                        isActive 
                          ? `neon-text-${mode.color}` 
                          : 'text-slate-400'
                      }`} />
                      <div>
                        <div className={`font-semibold ${
                          isActive 
                            ? `neon-text-${mode.color}` 
                            : 'text-white'
                        }`}>
                          {mode.name}
                        </div>
                        <div className="text-xs text-slate-400">
                          {mode.description}
                        </div>
                      </div>
                      {isActive && (
                        <div className="ml-auto w-3 h-3 bg-green-400 rounded-full animate-pulse" />
                      )}
                    </div>
                  </motion.button>
                );
              })}
            </div>
            
            <div className="mt-4 p-3 bg-slate-800/50 rounded-lg border border-slate-700">
              <p className="text-xs text-slate-400">
                Current mode: <span className="neon-text-cyan font-semibold">
                  {performanceModes.find(m => m.id === performanceMode)?.name || 'Balanced Mode'}
                </span>
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Page will reload to apply changes
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      <motion.div
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <Button
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close Performance Settings" : "Open Performance Settings"}
          aria-expanded={isOpen}
          className="w-14 h-14 rounded-full cyber-button bg-gradient-to-r from-cyan-500 to-purple-600 border-0 p-0 hover:shadow-lg hover:shadow-cyan-500/25 focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
        >
          <Settings className={`w-6 h-6 text-white transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`} aria-hidden="true" />
        </Button>
      </motion.div>
    </div>
  );
};

export default PerformanceControl;
