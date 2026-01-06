// Performance optimization utilities
import { useEffect, useRef, useState } from 'react';

// Hook to detect if element is in viewport
export const useIntersectionObserver = (options = {}) => {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    const observer = new IntersectionObserver(([entry]) => {
      setIsIntersecting(entry.isIntersecting);
    }, {
      threshold: 0.1,
      rootMargin: '50px',
      ...options
    });

    observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  return [ref, isIntersecting];
};

// Hook to detect user's device performance preference
export const usePerformanceMode = () => {
  const [performanceMode, setPerformanceMode] = useState('medium');

  useEffect(() => {
    // Check localStorage first
    const savedMode = localStorage.getItem('performanceMode');
    if (savedMode) {
      setPerformanceMode(savedMode);
      return;
    }

    // Auto-detect based on device capabilities
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const deviceMemory = (navigator as any).deviceMemory || 4;
    const connection = (navigator as any).connection;
    const isSlowConnection = connection && (connection.effectiveType === 'slow-2g' || connection.effectiveType === '2g');
    
    if (prefersReducedMotion || deviceMemory < 4 || isSlowConnection) {
      setPerformanceMode('low');
    } else if (deviceMemory >= 8) {
      setPerformanceMode('high');
    } else {
      setPerformanceMode('medium');
    }
  }, []);

  return performanceMode;
};

// Hook to throttle animations based on performance
export const useAnimationThrottle = (callback, delay = 16) => {
  const lastRun = useRef(Date.now());

  return (...args) => {
    if (Date.now() - lastRun.current >= delay) {
      callback(...args);
      lastRun.current = Date.now();
    }
  };
};

// Performance settings based on device capability
export const getPerformanceSettings = (mode) => {
  const settings = {
    low: {
      particles: 8,
      meteors: 2,
      sparkles: 3,
      animationDuration: 4,
      enableComplexEffects: false,
      enableCanvasAnimations: false,
      enableMatrixRain: false,
      enableScanLines: false
    },
    medium: {
      particles: 15,
      meteors: 5,
      sparkles: 8,
      animationDuration: 3,
      enableComplexEffects: true,
      enableCanvasAnimations: false,
      enableMatrixRain: true,
      enableScanLines: true
    },
    high: {
      particles: 25,
      meteors: 10,
      sparkles: 15,
      animationDuration: 2,
      enableComplexEffects: true,
      enableCanvasAnimations: true,
      enableMatrixRain: true,
      enableScanLines: true
    }
  };

  return settings[mode] || settings.medium;
};
