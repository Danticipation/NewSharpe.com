import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Play, Terminal, Cpu, Zap, Brain, Sparkles, Rocket } from 'lucide-react';
import { Button } from '../shadcnui/button';
import { HyperText } from '../magicui/hyper-text';
import { InteractiveHoverButton } from '../magicui/interactive-hover-button';
import { SparklesText } from '../magicui/sparkles-text';
import { FlickeringGrid } from '../magicui/flickering-grid';
import { DotPattern } from '../magicui/dot-pattern';
import { cn } from '@/lib/utils';

const InteractiveDemoSection = () => {
  const [activeDemo, setActiveDemo] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [output, setOutput] = useState('');
  const [typedCode, setTypedCode] = useState('');
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const demoProjects = [
    {
      title: "AI-Powered Analytics",
      description: "Real-time data processing with machine learning",
      icon: Brain,
      color: "cyan",
      code: `// AI Analytics Engine
const aiAnalytics = {
  processData: async (data) => {
    const insights = await ml.analyze(data);
    return {
      trends: insights.patterns,
      predictions: insights.forecast,
      anomalies: insights.outliers,
      confidence: insights.accuracy
    };
  },
  
  realTimeStream: (callback) => {
    const stream = new EventSource('/analytics');
    stream.onmessage = (event) => {
      const result = JSON.parse(event.data);
      callback(result);
    };
  }
};

// Execute analysis
const results = await aiAnalytics.processData(dataset);
console.log('AI Insights:', results);`,
      output: `AI Analysis Complete!
Trends Identified: 7 patterns
Predictions: 94.7% accuracy
Anomalies Detected: 3 outliers
Processing Time: 0.3s`
    },
    {
      title: "Blockchain Smart Contracts",
      description: "Decentralized applications with smart contracts",
      icon: Cpu,
      color: "green",
      code: `// Smart Contract Implementation
pragma solidity ^0.8.0;

contract NewSharpeToken {
    mapping(address => uint256) public balances;
    uint256 public totalSupply = 1000000;
    
    event Transfer(address from, address to, uint256 value);
    
    constructor() {
        balances[msg.sender] = totalSupply;
    }
    
    function transfer(address _to, uint256 _value) public {
        require(balances[msg.sender] >= _value, "Insufficient balance");
        balances[msg.sender] -= _value;
        balances[_to] += _value;
        emit Transfer(msg.sender, _to, _value);
    }
    
    function getBalance(address _account) public view returns (uint256) {
        return balances[_account];
    }
}`,
      output: `Smart Contract Deployed!
Contract Address: 0x742d35C...89Ab
Total Supply: 1,000,000 NST
Gas Used: 234,567
Transaction Hash: 0xabc123...def789`
    },
    {
      title: "Neural Network Training",
      description: "Deep learning model with real-time visualization",
      icon: Zap,
      color: "purple",
      code: `// Neural Network Implementation
import tensorflow as tf
from tensorflow.keras import layers, models

# Build the model
model = models.Sequential([
    layers.Dense(128, activation='relu', input_shape=(784,)),
    layers.Dropout(0.3),
    layers.Dense(64, activation='relu'),
    layers.Dropout(0.3),
    layers.Dense(10, activation='softmax')
])

# Compile and train
model.compile(
    optimizer='adam',
    loss='sparse_categorical_crossentropy',
    metrics=['accuracy']
)

# Real-time training
history = model.fit(
    x_train, y_train,
    epochs=100,
    validation_data=(x_test, y_test),
    callbacks=[real_time_callback]
)`,
      output: `Neural Network Training...
Epoch 100/100
Progress: 100% complete
Accuracy: 97.8%
Loss: 0.067
Validation Accuracy: 96.2%
Training Complete!`
    },
    {
      title: "Quantum Computing Simulation",
      description: "Quantum algorithms and qubit manipulation",
      icon: Sparkles,
      color: "pink",
      code: `// Quantum Circuit Simulation
import { QuantumCircuit, Qubit } from 'qiskit-js';

const quantumDemo = async () => {
  // Create quantum circuit
  const qc = new QuantumCircuit(3);
  
  // Apply quantum gates
  qc.h(0); // Hadamard gate
  qc.cx(0, 1); // CNOT gate
  qc.rz(Math.PI / 4, 2); // Rotation gate
  
  // Create superposition
  qc.h([1, 2]);
  
  // Measure qubits
  qc.measure_all();
  
  // Execute on quantum simulator
  const result = await qc.execute(1024);
  
  return {
    counts: result.get_counts(),
    probabilities: result.get_probabilities(),
    quantum_state: result.get_statevector()
  };
};

const results = await quantumDemo();
console.log('Quantum Results:', results);`,
      output: `Quantum Circuit Executed!
Qubits: 3
Superposition Created
Measurement Results:
   |000>: 23.4%
   |001>: 18.7%
   |010>: 15.2%
   |111>: 42.7%
Quantum Advantage Achieved!`
    }
  ];

  const currentDemo = demoProjects[activeDemo];

  // Typing animation effect
  useEffect(() => {
    if (isRunning) {
      const code = currentDemo.code;
      let i = 0;
      setTypedCode('');
      setOutput('');
      
      const typeInterval = setInterval(() => {
        if (i < code.length) {
          setTypedCode(code.slice(0, i + 1));
          i++;
        } else {
          clearInterval(typeInterval);
          // Show output after code is typed
          setTimeout(() => {
            setOutput(currentDemo.output);
            setIsRunning(false);
          }, 1000);
        }
      }, 30);
      
      return () => clearInterval(typeInterval);
    }
  }, [isRunning, activeDemo, currentDemo.code, currentDemo.output]);

  // Canvas animation for neural network visualization
  useEffect(() => {
    if (activeDemo === 2 && canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      interface Node {
        x: number;
        y: number;
        radius: number;
        vx: number;
        vy: number;
        color: string;
      }

      const nodes: Node[] = [];
      
      // Create nodes
      for (let i = 0; i < 20; i++) {
        nodes.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          radius: Math.random() * 3 + 1,
          vx: (Math.random() - 0.5) * 2,
          vy: (Math.random() - 0.5) * 2,
          color: `hsl(${280 + Math.random() * 40}, 100%, ${50 + Math.random() * 30}%)`
        });
      }
      
      const animate = () => {
        if (!ctx) return;
        ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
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
          
          // Draw connections
          nodes.forEach(otherNode => {
            const distance = Math.sqrt(
              Math.pow(node.x - otherNode.x, 2) + Math.pow(node.y - otherNode.y, 2)
            );
            
            if (distance < 100) {
              ctx.beginPath();
              ctx.moveTo(node.x, node.y);
              ctx.lineTo(otherNode.x, otherNode.y);
              ctx.strokeStyle = `rgba(138, 43, 226, ${1 - distance / 100})`;
              ctx.lineWidth = 1;
              ctx.stroke();
            }
          });
        });
        
        requestAnimationFrame(animate);
      };
      
      animate();
    }
  }, [activeDemo]);

  const runDemo = () => {
    setIsRunning(true);
  };

  return (
    <section className="py-32 relative overflow-hidden bg-cyber-darker">
      {/* Background Effects */}
      <FlickeringGrid
        className="absolute inset-0 z-0"
        squareSize={4}
        gridGap={6}
        color="#8A2BE2"
        maxOpacity={0.3}
        flickerChance={0.1}
      />
      
      <DotPattern
        width={20}
        height={20}
        cx={1}
        cy={1}
        cr={1}
        className={cn(
          "[mask-image:linear-gradient(to_bottom_right,white,transparent,transparent)]",
          "absolute inset-0 z-0 fill-cyan-400/20"
        )}
      />
      
      <div className="scan-lines opacity-20" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <SparklesText 
            text="Interactive Playground" 
            className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tighter mb-8 holographic-text"
            sparklesCount={15}
          />
          
          <motion.p 
            className="text-xl md:text-2xl text-slate-300 max-w-4xl mx-auto leading-relaxed"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            viewport={{ once: true }}
          >
            Experience our cutting-edge technologies in action. 
            <span className="neon-text-cyan">Watch, Learn, and Be Amazed</span> as we demonstrate 
            the future of software development.
          </motion.p>
        </motion.div>
        
        {/* Demo Selection */}
        <motion.div 
          className="flex flex-wrap justify-center gap-4 mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          {demoProjects.map((demo, index) => {
            const Icon = demo.icon;
            return (
              <InteractiveHoverButton
                key={index}
                aria-label={`Select Demo: ${demo.title}`}
                aria-pressed={activeDemo === index}
                className={`px-6 py-3 rounded-xl font-bold transition-all duration-300 focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black ${
                  activeDemo === index 
                    ? `neon-border-${demo.color} bg-${demo.color}-500/10` 
                    : 'border border-slate-600 hover:border-slate-400'
                }`}
                onClick={() => setActiveDemo(index)}
              >
                <Icon className="w-5 h-5 mr-2" aria-hidden="true" />
                {demo.title}
              </InteractiveHoverButton>
            );
          })}
        </motion.div>
        
        {/* Main Demo Area */}
        <motion.div 
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          viewport={{ once: true }}
        >
          {/* Code Editor */}
          <div className="cyber-card p-6 bg-black/50 backdrop-blur-xl border border-cyan-400/30 rounded-2xl">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
                <HyperText 
                  text={currentDemo.title}
                  className="text-lg font-bold neon-text-cyan"
                />
              </div>
              
              <Button 
                onClick={runDemo}
                disabled={isRunning}
                aria-label={isRunning ? 'Demo Running' : 'Execute Demo'}
                className="cyber-button flex items-center gap-2 px-4 py-2 border border-green-400 text-green-400 hover:bg-green-400/10 focus-visible:ring-2 focus-visible:ring-green-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              >
                <Play className="w-4 h-4" aria-hidden="true" />
                {isRunning ? 'Running...' : 'Execute'}
              </Button>
            </div>
            
            <div className="bg-black/80 rounded-lg p-4 min-h-[400px] font-mono text-sm overflow-auto">
              <pre className="text-green-400 whitespace-pre-wrap">
                {isRunning ? typedCode : currentDemo.code}
                {isRunning && (
                  <span className="inline-block w-2 h-5 bg-green-400 ml-1 animate-pulse"></span>
                )}
              </pre>
            </div>
          </div>
          
          {/* Output Terminal */}
          <div className="cyber-card p-6 bg-black/50 backdrop-blur-xl border border-green-400/30 rounded-2xl">
            <div className="flex items-center gap-3 mb-6">
              <Terminal className="w-6 h-6 neon-text-green" />
              <span className="text-lg font-bold neon-text-green">Output Terminal</span>
            </div>
            
            <div className="bg-black/80 rounded-lg p-4 min-h-[400px] relative overflow-hidden">
              {/* Neural Network Visualization Canvas */}
              {activeDemo === 2 && (
                <canvas 
                  ref={canvasRef}
                  width={500}
                  height={400}
                  className="absolute inset-0 w-full h-full object-cover rounded-lg opacity-30"
                />
              )}
              
              <pre className="text-green-400 font-mono text-sm whitespace-pre-wrap relative z-10">
                {output && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    {output}
                  </motion.div>
                )}
                {!output && !isRunning && (
                  <span className="text-slate-600">Ready for execution...</span>
                )}
              </pre>
            </div>
          </div>
        </motion.div>
        
        {/* Call to Action */}
        <motion.div 
          className="text-center mt-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="text-xl text-slate-300 mb-8">
            Ready to build something <span className="holographic-text">extraordinary</span>?
          </p>
          
          <Button 
            aria-label="Start Your Project - Contact Us"
            className="cyber-button px-12 py-6 text-xl font-bold border-2 border-purple-400 text-purple-400 rounded-2xl hover:bg-purple-400/10 transition-all duration-300 focus-visible:ring-2 focus-visible:ring-purple-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            <Rocket className="inline-block w-6 h-6 mr-3" aria-hidden="true" />
            Start Your Project
            <Rocket className="inline-block w-6 h-6 ml-3" aria-hidden="true" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default InteractiveDemoSection;
