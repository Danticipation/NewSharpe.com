import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Send, User, MessageSquare, Sparkles, CheckCircle2, AlertCircle } from 'lucide-react';
import { Button } from '../shadcnui/button';
import { Input } from '../shadcnui/input';
import { Textarea } from '../shadcnui/textarea';
import { MagicCard } from '../magicui/magic-card';
import { BorderBeam } from '../magicui/border-beam';

const ContactSection = () => {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');

    try {
      // Using Netlify Forms for functionality
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          "form-name": "contact",
          ...formData
        }).toString(),
      });

      if (response.ok) {
        setFormState('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setFormState('error');
      }
    } catch {
      setFormState('error');
    }
  };

  return (
    <section id="contact" className="py-32 relative overflow-hidden bg-cyber-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tighter mb-8 holographic-text">
            Initialize Connection
          </h2>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Ready to turn your vision into reality? Send a transmission to our neural network.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <MagicCard 
            className="cyber-card p-8 md:p-12 bg-slate-900/50 backdrop-blur-xl border border-cyan-400/20 relative overflow-hidden"
            gradientColor="#00D2FF"
          >
            <BorderBeam size={300} duration={20} />
            
            {formState === 'success' ? (
              <motion.div 
                className="text-center py-12"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <CheckCircle2 className="w-20 h-20 text-green-400 mx-auto mb-6" />
                <h3 className="text-3xl font-bold text-white mb-4">Transmission Received</h3>
                <p className="text-slate-300 text-lg mb-8">
                  Our neural processors are analyzing your request. We will respond shortly.
                </p>
                <Button 
                  onClick={() => setFormState('idle')}
                  className="cyber-button px-8 py-4 text-lg font-bold border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400/10"
                >
                  Send Another Transmission
                </Button>
              </motion.div>
            ) : (
              <form 
                name="contact" 
                method="POST" 
                data-netlify="true"
                onSubmit={handleSubmit}
                className="space-y-8"
              >
                <input type="hidden" name="form-name" value="contact" />
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-mono text-cyan-400 uppercase tracking-widest flex items-center gap-2">
                      <User className="w-4 h-4" aria-hidden="true" /> Identity
                    </label>
                    <Input 
                      id="name"
                      required
                      name="name"
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="bg-black/40 border-slate-700 text-white placeholder:text-slate-600 focus:border-cyan-400 focus-visible:ring-2 focus-visible:ring-cyan-400 transition-all h-12"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-mono text-cyan-400 uppercase tracking-widest flex items-center gap-2">
                      <Mail className="w-4 h-4" aria-hidden="true" /> Frequency
                    </label>
                    <Input 
                      id="email"
                      required
                      type="email"
                      name="email"
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="bg-black/40 border-slate-700 text-white placeholder:text-slate-600 focus:border-cyan-400 focus-visible:ring-2 focus-visible:ring-cyan-400 transition-all h-12"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-mono text-cyan-400 uppercase tracking-widest flex items-center gap-2">
                    <MessageSquare className="w-4 h-4" aria-hidden="true" /> Transmission Data
                  </label>
                  <Textarea 
                    id="message"
                    required
                    name="message"
                    placeholder="Describe your vision..."
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="bg-black/40 border-slate-700 text-white placeholder:text-slate-600 focus:border-cyan-400 focus-visible:ring-2 focus-visible:ring-cyan-400 transition-all min-h-[150px] resize-none"
                  />
                </div>

                {formState === 'error' && (
                  <div role="alert" className="flex items-center gap-2 text-red-400 bg-red-400/10 p-4 rounded-lg border border-red-400/20">
                    <AlertCircle className="w-5 h-5" aria-hidden="true" />
                    <span>Transmission failed. Please check your connection and try again.</span>
                  </div>
                )}

                <Button 
                  type="submit"
                  disabled={formState === 'submitting'}
                  className="w-full py-8 text-xl font-bold bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 text-white border-0 rounded-xl shadow-lg hover:shadow-cyan-500/25 transition-all duration-300 group focus-visible:ring-2 focus-visible:ring-purple-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                >
                  {formState === 'submitting' ? (
                    <span className="flex items-center gap-3">
                      <motion.div 
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      >
                        <Sparkles className="w-6 h-6" />
                      </motion.div>
                      Processing...
                    </span>
                  ) : (
                    <span className="flex items-center gap-3">
                      <Send className="w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      Send Transmission
                    </span>
                  )}
                </Button>
              </form>
            )}
          </MagicCard>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
