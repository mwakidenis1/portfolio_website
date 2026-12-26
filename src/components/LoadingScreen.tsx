'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState, useMemo } from 'react';

const ACCENT_COLORS = [
  'hsl(217 91% 60%)',      // Electric Blue
  'hsl(180 80% 60%)',      // Cyan Accent
  'hsl(260 80% 50%)',      // Purple Accent
  'hsl(340 70% 55%)',      // Pink Accent
  'hsl(45 90% 58%)',       // Amber Accent
  'hsl(300 80% 55%)',      // Rose Accent
  'hsl(140 60% 50%)',      // Green Accent
];

const NEON_COLORS = [
  'hsl(145 95% 55%)',      // Neon Green
  'hsl(24 100% 58%)',      // Neon Orange
  'hsl(217 100% 65%)',     // Neon Blue
];

const getRandomAccentColor = () => {
  return ACCENT_COLORS[Math.floor(Math.random() * ACCENT_COLORS.length)];
};

const getRandomNeonColor = () => {
  return NEON_COLORS[Math.floor(Math.random() * NEON_COLORS.length)];
};

const STATUS_WORDS = ['Loading', 'Initializing', 'Setting up', 'Ready'];

const LOADING_MESSAGES = [
  "Initializing developer portfolio...",
  "Loading projects and skills data...",
  "Setting up theme and animations...",
  "Preparing responsive layout...",
];

const LOADING_CS_TIPS = [
  { q: "Why is AND so strict?", a: "One false breaks everything." },
  { q: "And how does NOT work?", a: "It just flips the truth." },
  { q: "But when does OR win?", a: "When any option is true." },
];

const STATUS_COLORS = {
  light: 'hsl(217 78% 45%)',
  dark: 'hsl(180 95% 72%)',
};

export default function LoadingScreen({ isLoading }: { isLoading: boolean }) {
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [mounted, setMounted] = useState(false);
  const [show, setShow] = useState(true);
  const [progress, setProgress] = useState(0);
  const [tipIndex, setTipIndex] = useState(0);

  // Detect if this is initial load or hard reload (not a navigation)
  const isInitialLoad = useMemo(() => {
    if (typeof window === 'undefined') return true;
    const stored = localStorage.getItem('portfolio_loaded');
    // If never loaded before, this is initial load
    if (stored === null) {
      // Mark as loaded after a very short delay to avoid flicker on every nav
      const markTimer = setTimeout(() => {
        localStorage.setItem('portfolio_loaded', '1');
      }, 200);
      return true;
    }
    return false;
  }, []);

  // Only mark initial load once
  useEffect(() => {
    if (isInitialLoad && typeof window !== 'undefined') {
      localStorage.setItem('portfolio_loaded', '1');
    }
  }, [isInitialLoad]);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    setMounted(true);

    const handleResize = () => {
      setDimensions({ width: window.innerWidth, height: window.innerHeight });
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    // When isLoading changes to false (App.tsx content ready), hide the loader
    if (!isLoading) {
      setShow(false);
    }

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [isLoading, mounted]);

  // Ramp progress toward 92% while loading, then snap to 100% when content is ready
  useEffect(() => {
    if (!mounted || !isLoading) {
      if (mounted) setProgress(100);
      return;
    }

    setProgress((current) => {
      const target = 92;
      if (current >= target) return current;
      return Math.min(target, current + 1.6 + (100 - current) * 0.008);
    });

    const interval = window.setInterval(() => {
      setProgress((current) => {
        if (!isLoading) return 100;
        const target = 92;
        if (current >= target) return current;
        return Math.min(target, current + 1.6 + (100 - current) * 0.008);
      });
    }, 500);

    return () => window.clearInterval(interval);
  }, [isLoading, mounted]);

  // Quick ramp to 100% once loading completes, then fade out
  useEffect(() => {
    if (!mounted || isLoading) return;
    setProgress(100);
  }, [isLoading, mounted]);
