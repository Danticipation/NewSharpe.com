import React, { useState, useEffect } from "react";
import Header from "./components/layout/Header";
import HeroSection from "./components/sections/HeroSection";
import ServicesSection from "./components/sections/ServicesSection";
import InteractiveDemoSection from "./components/sections/InteractiveDemoSection";
import ProcessSection from "./components/sections/ProcessSection";
import TestimonialsSection from "./components/sections/TestimonialsSection";
import ValuePropSection from "./components/sections/ValuePropSection";
import AudienceSection from "./components/sections/AudienceSection";
import FAQSection from "./components/sections/FAQSection";
import ContactSection from "./components/sections/ContactSection";
import CTASection from "./components/sections/CTASection";
import Footer from "./components/layout/Footer";
import NeonCursorTrail from "./components/NeonCursorTrail";
import PerformanceControl from "./components/PerformanceControl";
import ExperienceSelector from "./components/ExperienceSelector";

type ExperienceType = 'executive' | 'neural' | null;

function App() {
  const [selectedExperience, setSelectedExperience] = useState<ExperienceType>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if user has previously selected an experience
    const savedExperience = localStorage.getItem('selectedExperience') as ExperienceType;
    if (savedExperience) {
      setSelectedExperience(savedExperience);
    }
    setIsLoading(false);
  }, []);

  useEffect(() => {
    // Apply theme class to document body
    if (selectedExperience === 'executive') {
      document.body.classList.add('executive-theme');
      document.body.classList.remove('neural-theme');
    } else if (selectedExperience === 'neural') {
      document.body.classList.add('neural-theme');
      document.body.classList.remove('executive-theme');
    }
  }, [selectedExperience]);

  const handleExperienceSelect = (experience: 'executive' | 'neural') => {
    setSelectedExperience(experience);
    localStorage.setItem('selectedExperience', experience);
  };

  const handleExperienceChange = (newExperience: 'executive' | 'neural') => {
    setSelectedExperience(newExperience);
    localStorage.setItem('selectedExperience', newExperience);
  };

  // Show loading or experience selector
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-900 to-black flex items-center justify-center">
        <div className="text-white text-xl">Loading NewSharpe Inc...</div>
      </div>
    );
  }

  if (!selectedExperience) {
    return <ExperienceSelector onSelectExperience={handleExperienceSelect} />;
  }

  // Render based on selected experience
  const isNeuralMode = selectedExperience === 'neural';

  return (
    <>
      {/* Only show neural effects in Neural Lab mode */}
      {isNeuralMode && <NeonCursorTrail />}
      
      {/* Performance control only in Neural Lab mode */}
      {isNeuralMode && <PerformanceControl />}
      
      {/* Experience Toggle Button */}
      <div className="fixed top-6 right-6 z-50">
        <button
          onClick={() => handleExperienceChange(isNeuralMode ? 'executive' : 'neural')}
          className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 shadow-lg ${
            isNeuralMode 
              ? 'bg-slate-700 text-white hover:bg-slate-600 border border-slate-500' 
              : 'bg-cyan-600 text-white hover:bg-cyan-500 border border-cyan-400'
          }`}
        >
          Switch to {isNeuralMode ? 'Executive Suite' : 'Neural Lab'}
        </button>
      </div>

      <Header />
      <main className={isNeuralMode ? "bg-cyber-black" : "bg-slate-950"}>
        <HeroSection />
        <ServicesSection />
        {/* Interactive Demo only shows in Neural Lab mode */}
        {isNeuralMode && <InteractiveDemoSection />}
        <ProcessSection />
        <AudienceSection />
        <TestimonialsSection />
        <ValuePropSection />
        <FAQSection />
        <ContactSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}

export default App;
