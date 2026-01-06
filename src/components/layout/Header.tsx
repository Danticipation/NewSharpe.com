import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "../shadcnui/button";
import { Lightbulb, Menu, X, Zap, Brain, Cpu, ChevronDown, ArrowRight, Sparkles } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "../shadcnui/sheet";
import { HyperText } from "../magicui/hyper-text";
import { BorderBeam } from "../magicui/border-beam";

const Header = () => {
  const [scrollY, setScrollY] = useState(0);
  const [isGlitching, setIsGlitching] = useState(false);
  const [activeBeam, setActiveBeam] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);

  const navLinks = [
    { name: "Services", href: "#services", icon: Cpu },
    { name: "Process", href: "#process", icon: Brain }, 
    { name: "About", href: "#about", icon: Lightbulb },
    { name: "Contact", href: "#contact", icon: Zap }
  ];

  // Handle scroll effects
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Glitch effect
  useEffect(() => {
    const glitchInterval = setInterval(() => {
      if (Math.random() < 0.05) { // 5% chance to glitch
        setIsGlitching(true);
        setTimeout(() => setIsGlitching(false), 150);
      }
    }, 3000);
    return () => clearInterval(glitchInterval);
  }, []);

  // Scanning beam animation
  useEffect(() => {
    const beamInterval = setInterval(() => {
      setActiveBeam(prev => (prev + 1) % navLinks.length);
    }, 2000);
    return () => clearInterval(beamInterval);
  }, [navLinks.length]);

  const LogoComponent = () => (
    <motion.a 
      href="#home" 
      className="flex items-center space-x-3 relative group"
      aria-label="NewSharpe Inc Home"
      whileHover={{ scale: 1.05 }}
      transition={{ type: "spring", stiffness: 400, damping: 10 }}
    >
      {/* Logo Icon with Neural Network Effect */}
      <motion.div 
        className="relative p-2 rounded-xl bg-gradient-to-br from-cyan-500/20 to-purple-600/20 border border-cyan-400/50"
        animate={isGlitching ? { 
          rotateY: [0, 180, 0],
          scale: [1, 1.2, 1]
        } : {}}
        transition={{ duration: 0.3 }}
      >
        <Lightbulb className={`h-8 w-8 ${isGlitching ? 'neon-text-pink' : 'neon-text-cyan'} transition-all duration-300`} />
        
        {/* Particle Effects */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-cyan-400 rounded-full"
              style={{
                left: `${20 + (i * 10)}%`,
                top: `${20 + (i * 10)}%`
              }}
              animate={{
                opacity: [0, 1, 0],
                scale: [0, 1.5, 0],
                x: [0, Math.random() * 20 - 10],
                y: [0, Math.random() * 20 - 10]
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                delay: i * 0.2
              }}
            />
          ))}
        </div>
      </motion.div>

      {/* Company Name */}
      <div className="flex flex-col">
        <HyperText 
          text="NewSharpe"
          className={`text-2xl font-black tracking-tight ${isGlitching ? 'glitch-text neon-text-pink' : 'text-white'}`}
        />
        <motion.span 
          className="text-xs neon-text-cyan font-mono tracking-widest"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          NEURAL.SYSTEMS.INC
        </motion.span>
      </div>

      {/* Holographic Border */}
      <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <BorderBeam size={100} duration={3} />
      </div>
    </motion.a>
  );

  const NavLink = ({ link, index }: { link: { name: string, href: string, icon: React.ElementType }, index: number }) => (
    <motion.div
      key={link.name}
      className="relative"
      onHoverStart={() => setHoveredLink(link.name)}
      onHoverEnd={() => setHoveredLink(null)}
    >
      <motion.a
        href={link.href}
        aria-label={`Navigate to ${link.name}`}
        className={`
          flex items-center space-x-2 px-4 py-2 rounded-xl font-semibold transition-all duration-300 relative overflow-hidden
          ${hoveredLink === link.name ? 'neon-text-cyan bg-cyan-400/10' : 'text-slate-300 hover:text-white'}
          focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black
        `}
        whileHover={{ scale: 1.05, y: -2 }}
        transition={{ type: "spring", stiffness: 400, damping: 20 }}
      >
        <link.icon className="w-4 h-4" />
        <span>{link.name}</span>
        
        {/* Scanning Beam Effect */}
        {(hoveredLink === link.name || activeBeam === index) && (
          <motion.div 
            className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent"
            animate={{ x: ["-100%", "200%"] }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          />
        )}

        {/* Neural Connection Lines */}
        {hoveredLink === link.name && index < navLinks.length - 1 && (
          <motion.div 
            className="absolute -right-4 top-1/2 w-8 h-0.5 bg-gradient-to-r from-cyan-400 to-transparent"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.3 }}
          />
        )}
      </motion.a>
    </motion.div>
  );

  const CyberpunkButton = () => (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <a href="#contact">
        <Button 
          className="cyber-button relative overflow-hidden px-6 py-3 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 text-white border-0 font-bold rounded-xl"
        >
          <Sparkles className="w-4 h-4 mr-2" />
          Initialize Project
          <ArrowRight className="w-4 h-4 ml-2" />
          
          {/* Button Animation */}
          <motion.div 
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
            animate={{ x: ["-100%", "200%"] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
          />
        </Button>
      </a>
    </motion.div>
  );
        

  const MobileMenu = () => (
    <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
      <SheetTrigger asChild>
        <motion.div
          whileHover={{ scale: 1.1, rotate: 5 }}
          whileTap={{ scale: 0.9 }}
        >
          <Button 
            variant="outline" 
            size="icon"
            className="cyber-card border-cyan-400/50 bg-black/50 backdrop-blur-xl hover:bg-cyan-400/10"
          >
            <Menu className="h-6 w-6 neon-text-cyan" />
          </Button>
        </motion.div>
      </SheetTrigger>
      
      <SheetContent 
        side="right" 
        className="cyber-card bg-black/95 backdrop-blur-xl border-l border-cyan-400/30 w-80"
      >
        <div className="relative h-full overflow-hidden">
          {/* Matrix Rain Effect */}
          <div className="matrix-rain opacity-20" />
          
          {/* Mobile Menu Header */}
          <motion.div 
            className="flex items-center justify-between mb-8 pt-6"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <HyperText 
              text="NEURAL MENU"
              className="text-xl font-bold holographic-text"
            />
            <motion.button
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 rounded-xl border border-pink-400/50 neon-text-pink hover:bg-pink-400/10"
              whileHover={{ rotate: 90, scale: 1.1 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <X className="w-5 h-5" />
            </motion.button>
          </motion.div>

          {/* Mobile Navigation Links */}
          <nav className="flex flex-col space-y-4">
            {navLinks.map((link, index) => (
              <motion.a
                key={link.name}
                href={link.href}
                className="flex items-center space-x-4 p-4 rounded-xl cyber-card bg-gradient-to-r from-gray-900/50 to-gray-800/50 border border-cyan-400/20 hover:border-cyan-400/50 transition-all duration-300"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.02, x: 10 }}
                onClick={() => setMobileMenuOpen(false)}
              >
                <div className="p-2 rounded-lg bg-gradient-to-br from-cyan-500/20 to-purple-600/20 border border-cyan-400/30">
                  <link.icon className="w-5 h-5 neon-text-cyan" />
                </div>
                <span className="text-white font-semibold">{link.name}</span>
                <ChevronDown className="w-4 h-4 text-slate-400 ml-auto rotate-[-90deg]" />
              </motion.a>
            ))}
          </nav>

          {/* Mobile CTA */}
          <motion.div 
            className="absolute bottom-8 left-6 right-6"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <Button 
              className="w-full py-4 text-lg font-bold bg-gradient-to-r from-purple-600 via-pink-500 to-cyan-400 text-white border-0 rounded-xl"
              onClick={() => setMobileMenuOpen(false)}
            >
              <Brain className="w-5 h-5 mr-2" />
              Neural Interface Active
            </Button>
          </motion.div>
        </div>
      </SheetContent>
    </Sheet>
  );

  return (
    <motion.header 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrollY > 50 
          ? 'bg-cyber-black/90 backdrop-blur-xl border-b border-cyan-400/20' 
          : 'bg-transparent'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      {/* Neural Scan Line */}
      <motion.div 
        className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent"
        animate={{ scaleX: [0, 1, 0], opacity: [0, 1, 0] }}
        transition={{ duration: 3, repeat: Infinity, repeatDelay: 5 }}
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-20 relative">
        {/* Logo */}
        <LogoComponent />

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-2">
          {navLinks.map((link, index) => (
            <NavLink key={link.name} link={link} index={index} />
          ))}
        </nav>

        {/* Desktop CTA Button */}
        <div className="hidden lg:block">
          <CyberpunkButton />
        </div>

        {/* Mobile Menu */}
        <div className="lg:hidden">
          <MobileMenu />
        </div>

        {/* Glitch Overlay */}
        <AnimatePresence>
          {isGlitching && (
            <motion.div
              className="absolute inset-0 bg-cyan-400/10 mix-blend-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0, 1, 0] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15, times: [0, 0.2, 0.4, 0.6, 1] }}
            />
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Border Beam */}
      <div className="absolute bottom-0 left-0 w-full h-px overflow-hidden">
        <motion.div 
          className="w-full h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent"
          animate={{ x: ["-100%", "200%"] }}
          transition={{ duration: 4, repeat: Infinity, repeatDelay: 2 }}
        />
      </div>
    </motion.header>
  );
};

export default Header;
