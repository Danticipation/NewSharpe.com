import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Twitter, Lightbulb, Mail, MapPin, Phone, Send, Brain, Zap, Globe, Shield, Cpu, Eye, ArrowRight, LucideIcon } from 'lucide-react';
import { SparklesText } from '../magicui/sparkles-text';
import { HyperText } from '../magicui/hyper-text';
import { BorderBeam } from '../magicui/border-beam';
import { Meteors } from '../magicui/meteors';
import { FlickeringGrid } from '../magicui/flickering-grid';
import { Button } from '../shadcnui/button';
import { Input } from '../shadcnui/input';

const Footer = () => {
    const [isScanning, setIsScanning] = useState(false);
    const [email, setEmail] = useState('');
    const [isGlitching, setIsGlitching] = useState(false);
    const [activeNode, setActiveNode] = useState(0);
    const canvasRef = useRef<HTMLCanvasElement>(null);

    const navSections = [
        {
            title: "Neural Services",
            links: [
                { name: "AI Development", href: "#services", icon: Brain },
                { name: "Quantum Prototyping", href: "#services", icon: Cpu },
                { name: "Neural Architecture", href: "#services", icon: Zap },
                { name: "Cyber Security", href: "#services", icon: Shield }
            ]
        },
        {
            title: "Process Matrix",
            links: [
                { name: "Neural Discovery", href: "#process", icon: Eye },
                { name: "Strategic Mapping", href: "#process", icon: Brain },
                { name: "Reality Synthesis", href: "#process", icon: Zap },
                { name: "Launch Protocol", href: "#process", icon: Globe }
            ]
        },
        {
            title: "Neural Networks",
            links: [
                { name: "About the System", href: "#about", icon: Cpu },
                { name: "Contact Interface", href: "#contact", icon: Mail },
                { name: "Neural Blog", href: "#blog", icon: Brain },
                { name: "Support Matrix", href: "#support", icon: Shield }
            ]
        }
    ];

    const socialNetworks = [
        { icon: Twitter, href: "#", name: "Twitter", color: "cyan", followers: "12.4K" },
        { icon: Github, href: "#", name: "GitHub", color: "green", followers: "8.7K" },
        { icon: Linkedin, href: "#", name: "LinkedIn", color: "purple", followers: "15.2K" },
    ];

    const contactNodes = [
        { icon: Mail, info: "neural@newsharpe.inc", type: "Email Interface", color: "cyan" },
        { icon: Phone, info: "+1 (555) NEURAL", type: "Voice Channel", color: "green" },
        { icon: MapPin, info: "Neo Silicon Valley, CA", type: "Physical Node", color: "purple" },
    ];

    // Neural network canvas animation
    useEffect(() => {
        if (canvasRef.current) {
            const canvas = canvasRef.current;
            const ctx = canvas.getContext('2d');
            if (!ctx) return;

            interface Node {
                x: number;
                y: number;
                vx: number;
                vy: number;
                radius: number;
                color: string;
            }
            const nodes: Node[] = [];
            
            // Create nodes
            for (let i = 0; i < 15; i++) {
                nodes.push({
                    x: Math.random() * canvas.width,
                    y: Math.random() * canvas.height,
                    vx: (Math.random() - 0.5) * 1,
                    vy: (Math.random() - 0.5) * 1,
                    radius: Math.random() * 2 + 1,
                    color: `hsl(${180 + Math.random() * 60}, 100%, ${60 + Math.random() * 30}%)`
                });
            }

            const animate = () => {
                if (!ctx) return;
                ctx.fillStyle = 'rgba(10, 10, 10, 0.1)';
                ctx.fillRect(0, 0, canvas.width, canvas.height);

                nodes.forEach(node => {
                    node.x += node.vx;
                    node.y += node.vy;

                    if (node.x <= 0 || node.x >= canvas.width) node.vx *= -1;
                    if (node.y <= 0 || node.y >= canvas.height) node.vy *= -1;

                    ctx.beginPath();
                    ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
                    ctx.fillStyle = node.color;
                    ctx.fill();

                    // Neural connections
                    nodes.forEach(otherNode => {
                        const distance = Math.sqrt(
                            Math.pow(node.x - otherNode.x, 2) + Math.pow(node.y - otherNode.y, 2)
                        );

                        if (distance < 80) {
                            ctx.beginPath();
                            ctx.moveTo(node.x, node.y);
                            ctx.lineTo(otherNode.x, otherNode.y);
                            ctx.strokeStyle = `rgba(0, 255, 255, ${0.3 - distance / 240})`;
                            ctx.lineWidth = 0.5;
                            ctx.stroke();
                        }
                    });
                });

                requestAnimationFrame(animate);
            };

            animate();
        }
    }, []);

    // Glitch effect
    useEffect(() => {
        const glitchInterval = setInterval(() => {
            if (Math.random() < 0.03) {
                setIsGlitching(true);
                setTimeout(() => setIsGlitching(false), 200);
            }
        }, 5000);
        return () => clearInterval(glitchInterval);
    }, []);

    // Auto-cycle contact nodes
    useEffect(() => {
        const nodeInterval = setInterval(() => {
            setActiveNode(prev => (prev + 1) % contactNodes.length);
        }, 3000);
        return () => clearInterval(nodeInterval);
    }, [contactNodes.length]);

    const handleNewsletterSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsScanning(true);
        setTimeout(() => {
            setIsScanning(false);
            setEmail('');
        }, 3000);
    };

    const NewsletterInterface = () => (
        <motion.div 
            className="cyber-card p-8 bg-gradient-to-br from-gray-900/50 to-gray-800/50 backdrop-blur-xl border border-cyan-400/30 rounded-2xl relative overflow-hidden"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
        >
            <BorderBeam size={150} duration={12} />
            <Meteors number={10} />
            
            <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                    <div className="p-3 rounded-xl bg-gradient-to-r from-purple-500/20 to-pink-600/20 border border-purple-400/30">
                        <Mail className="w-6 h-6 neon-text-purple" />
                    </div>
                    <div>
                        <HyperText 
                            text="Neural Newsletter"
                            className="text-2xl font-bold holographic-text"
                        />
                        <p className="text-slate-400 text-sm">Subscribe to our quantum updates</p>
                    </div>
                </div>

                <form onSubmit={handleNewsletterSubmit} className="space-y-4">
                    <div className="relative">
                        <Input
                            type="email"
                            placeholder="Enter neural interface email..."
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="cyber-card bg-black/50 border-purple-400/50 text-white placeholder-slate-500 focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20 rounded-xl"
                            disabled={isScanning}
                        />
                        
                        {/* Scanning effect */}
                        {isScanning && (
                            <motion.div 
                                className="absolute inset-0 bg-gradient-to-r from-transparent via-purple-400/30 to-transparent rounded-xl"
                                animate={{ x: ["-100%", "200%"] }}
                                transition={{ duration: 1.5, repeat: Infinity }}
                            />
                        )}
                    </div>

                    <Button 
                        type="submit"
                        disabled={isScanning || !email}
                        className="w-full cyber-button bg-gradient-to-r from-purple-600 to-pink-500 text-white border-0 py-3 rounded-xl font-bold"
                    >
                        {isScanning ? (
                            <>
                                <Eye className="w-4 h-4 mr-2 animate-spin" />
                                Neural Scanning...
                            </>
                        ) : (
                            <>
                                <Send className="w-4 h-4 mr-2" />
                                Initialize Connection
                                <ArrowRight className="w-4 h-4 ml-2" />
                            </>
                        )}
                    </Button>
                </form>

                {isScanning && (
                    <motion.p 
                        className="text-xs neon-text-green mt-4 text-center"
                        animate={{ opacity: [0.5, 1, 0.5] }}
                        transition={{ duration: 1, repeat: Infinity }}
                    >
                        Establishing neural link... Quantum encryption active...
                    </motion.p>
                )}
            </div>
        </motion.div>
    );

    interface ContactNodeProps {
        node: {
            icon: LucideIcon;
            info: string;
            type: string;
            color: string;
        };
        isActive: boolean;
    }

    const ContactNode = ({ node, isActive }: ContactNodeProps) => (
        <motion.div
            className={`relative cyber-card p-6 transition-all duration-500 ${
                isActive ? `border-${node.color}-400/50 bg-${node.color}-500/10` : 'border-slate-600/30'
            }`}
            whileHover={{ scale: 1.05, rotateY: 5 }}
            transition={{ type: "spring", stiffness: 300 }}
        >
            {isActive && <BorderBeam size={100} duration={4} />}
            
            <div className="flex items-center gap-4">
                <motion.div 
                    className={`p-3 rounded-xl ${
                        isActive 
                            ? `bg-gradient-to-r from-${node.color}-500/20 to-${node.color}-600/20 border border-${node.color}-400/50` 
                            : 'bg-gray-800/50 border border-slate-600/30'
                    }`}
                    animate={isActive ? { scale: [1, 1.1, 1] } : {}}
                    transition={{ duration: 2, repeat: Infinity }}
                >
                    <node.icon className={`w-6 h-6 ${isActive ? `neon-text-${node.color}` : 'text-slate-400'}`} />
                </motion.div>
                
                <div className="flex-1">
                    <p className={`font-bold ${isActive ? `neon-text-${node.color}` : 'text-white'}`}>
                        {node.info}
                    </p>
                    <p className="text-xs text-slate-500 uppercase tracking-wider">
                        {node.type}
                    </p>
                </div>

                {isActive && (
                    <motion.div 
                        className="w-3 h-3 bg-green-400 rounded-full"
                        animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                        transition={{ duration: 1, repeat: Infinity }}
                    />
                )}
            </div>
        </motion.div>
    );

    return (
        <footer className="relative bg-cyber-black border-t border-cyan-400/20 overflow-hidden">
            {/* Neural Network Canvas Background */}
            <canvas
                ref={canvasRef}
                width={1920}
                height={600}
                className="absolute inset-0 w-full h-full object-cover opacity-20"
            />

            {/* Background Effects */}
            <FlickeringGrid
                className="absolute inset-0 z-0"
                squareSize={4}
                gridGap={6}
                color="#00D2FF"
                maxOpacity={0.1}
                flickerChance={0.05}
            />
            <div className="scan-lines opacity-10" />
            <div className="matrix-rain opacity-5" />

            <div className="relative z-10 py-20">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Main Footer Content */}
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 mb-16">
                        {/* Company Neural Hub */}
                        <motion.div 
                            className="lg:col-span-1"
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            viewport={{ once: true }}
                        >
                            <motion.div 
                                className="flex items-center space-x-3 mb-6"
                                whileHover={{ scale: 1.05 }}
                                aria-label="NewSharpe Inc"
                            >
                                <div className="relative p-3 rounded-xl bg-gradient-to-br from-cyan-500/20 to-purple-600/20 border border-cyan-400/50">
                                    <Lightbulb className={`h-8 w-8 ${isGlitching ? 'neon-text-pink' : 'neon-text-cyan'}`} />
                                    <div className="absolute inset-0 rounded-xl opacity-0 hover:opacity-100 transition-opacity duration-300">
                                        <BorderBeam size={80} duration={3} />
                                    </div>
                                </div>
                                <div>
                                    <HyperText 
                                        text="NewSharpe Inc"
                                        className={`text-2xl font-black ${isGlitching ? 'glitch-text neon-text-pink' : 'text-white'}`}
                                    />
                                    <p className="text-xs neon-text-cyan font-mono">NEURAL.SYSTEMS.INC</p>
                                </div>
                            </motion.div>

                            <p className="text-slate-400 leading-relaxed mb-6">
                                Pioneering the future through <span className="neon-text-cyan">neural-enhanced development</span> and 
                                <span className="holographic-text"> quantum innovation protocols</span>. 
                                We transform impossible ideas into reality.
                            </p>

                            {/* Neural Status Indicators */}
                            <div className="space-y-3">
                                {[
                                    { label: "Neural Network", status: "ONLINE", color: "green" },
                                    { label: "Quantum Core", status: "ACTIVE", color: "cyan" },
                                    { label: "AI Matrix", status: "OPTIMAL", color: "purple" }
                                ].map((system) => (
                                    <div key={system.label} className="flex items-center justify-between text-xs">
                                        <span className="text-slate-500">{system.label}:</span>
                                        <span className={`neon-text-${system.color} font-mono font-bold`}>
                                            {system.status}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Navigation Sections */}
                        {navSections.map((section, sectionIndex) => (
                            <motion.div 
                                key={section.title}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: sectionIndex * 0.1 }}
                                viewport={{ once: true }}
                            >
                                <h3 className="holographic-text text-lg font-bold mb-6">
                                    {section.title}
                                </h3>
                                <nav className="space-y-3">
                                    {section.links.map((link) => (
                                        <motion.a
                                            key={link.name}
                                            href={link.href}
                                            aria-label={`Navigate to ${link.name}`}
                                            className="flex items-center space-x-3 text-slate-400 hover:text-white transition-all duration-300 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:rounded-lg"
                                            whileHover={{ x: 5 }}
                                        >
                                            <link.icon className="w-4 h-4 group-hover:neon-text-cyan transition-all duration-300" />
                                            <span>{link.name}</span>
                                        </motion.a>
                                    ))}
                                </nav>
                            </motion.div>
                        ))}
                    </div>

                    {/* Neural Contact Interface */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
                        <div>
                            <SparklesText 
                                text="Neural Contact Interface"
                                className="text-3xl font-bold mb-8 holographic-text"
                                sparklesCount={8}
                            />
                            <div className="space-y-4">
                                {contactNodes.map((node, index) => (
                                    <ContactNode 
                                        key={index}
                                        node={node}
                                        isActive={activeNode === index}
                                    />
                                ))}
                            </div>
                        </div>

                        <NewsletterInterface />
                    </div>

                    {/* Social Neural Networks */}
                    <motion.div 
                        className="border-t border-cyan-400/20 pt-12"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 1 }}
                        viewport={{ once: true }}
                    >
                        <div className="flex flex-col lg:flex-row justify-between items-center gap-8">
                            {/* Social Links */}
                            <div className="flex space-x-6">
                                {socialNetworks.map((social) => (
                                    <motion.a
                                        key={social.name}
                                        href={social.href}
                                        aria-label={`Follow us on ${social.name}`}
                                        className={`relative flex items-center space-x-3 p-4 rounded-xl cyber-card border border-${social.color}-400/30 hover:border-${social.color}-400/60 transition-all duration-300 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-${social.color}-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black`}
                                        whileHover={{ scale: 1.05, y: -5 }}
                                        transition={{ type: "spring", stiffness: 400 }}
                                    >
                                        <social.icon className={`w-6 h-6 neon-text-${social.color}`} />
                                        <div className="hidden lg:block">
                                            <p className="text-white font-semibold">{social.name}</p>
                                            <p className="text-xs text-slate-500">{social.followers} neural links</p>
                                        </div>
                                        
                                        {/* Hover effect */}
                                        <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                            <BorderBeam size={80} duration={2} />
                                        </div>
                                    </motion.a>
                                ))}
                            </div>

                            {/* Copyright */}
                            <motion.div 
                                className="text-center lg:text-right"
                                animate={{ opacity: isGlitching ? [1, 0.5, 1] : 1 }}
                            >
                                <p className={`text-slate-500 text-sm ${isGlitching ? 'glitch-text' : ''}`}>
                                    &copy; {new Date().getFullYear()} NewSharpe Inc. All neural rights reserved.
                                </p>
                                <p className="text-xs neon-text-cyan mt-1 font-mono">
                                    QUANTUM.ENCRYPTED • NEURAL.SECURED • AI.VERIFIED
                                </p>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Bottom Neural Scan */}
            <motion.div 
                className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent"
                animate={{ scaleX: [0, 1, 0] }}
                transition={{ duration: 4, repeat: Infinity, repeatDelay: 3 }}
            />
        </footer>
    );
};

export default Footer;
