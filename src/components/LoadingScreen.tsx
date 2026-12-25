'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState, useMemo } from 'react';

const ACCENT_COLORS = [
  'hsl(217 91% 60%)',      // Electric Blue
  'hsl(180 80% 60%)',      // Cyan Accent
  'hsl(260 80% 50%)',      // Purple Accent
  'hsl(340 70% 55%)',      // Pink Accent
  'hsl(45 90% 58%)',       // Amber Accent
];

const getRandomAccentColor = () => {
  return ACCENT_COLORS[Math.floor(Math.random() * ACCENT_COLORS.length)];
};

const getRandomColor = () => {
  const hues = [217, 180, 260, 340, 45, 300, 140];
  const hue = hues[Math.floor(Math.random() * hues.length)];
  const saturation = '80%';
  const lightness = '55%';
  return `hsl(${hue} ${saturation} ${lightness})`;
};

export default function LoadingScreen({ isLoading }: { isLoading: boolean }) {
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [mounted, setMounted] = useState(false);
  const [show, setShow] = useState(true);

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
  }, [isLoading, mounted]);

  if (!mounted || !show) return null;

  // Loading messages to display during initial load
  const loadingMessages = [
    "Initializing developer portfolio...",
    "Loading projects and skills data...",
    "Setting up theme and animations...",
    "Preparing responsive layout...",
  ];

  const getRandomMessage = () => {
    return loadingMessages[Math.floor(Math.random() * loadingMessages.length)];
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        initial={{ opacity: 1, scale: 1 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 1.5 }}
        className="fixed inset-0 z-[9999] bg-black overflow-hidden pointer-events-none"
      >
        {/* Dark backdrop with subtle gradient */}
        <motion.div
          className="fixed inset-0"
          animate={{ opacity: [1, 0.95] }}
          transition={{ duration: 0.3 }}
        >
          <motion.div
            className="fixed inset-0 bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950"
          />
        </motion.div>

        {/* Focal spinning orbit */}
        <motion.div
          className="fixed inset-0 flex items-center justify-center pointer-events-none"
          style={{ pointerEvents: 'none' }}
        >
          <motion.div
            className="w-64 h-64 rounded-full border-2 border-[hsl(var(--primary) / 0.3)]"
            animate={{
              rotate: [0, 360],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
          <motion.div
            className="w-48 h-48 rounded-full border-4 border-[hsl(var(--primary) / 0.2)]"
            animate={{
              rotate: [0, 360],
              scale: [1, 1.15, 1],
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        </motion.div>

        {/* Moving colorful widgets - drift and rotate */}
        {mounted &&
          Array.from({ length: 18 }, (_, i) => ({
            id: i,
            type: Math.random() > 0.5 ? 'circle' : 'blob',
            x: Math.random() * dimensions.width,
            y: Math.random() * dimensions.height,
            size: Math.random() * 45 + 15,
            color: getRandomAccentColor(),
            duration: Math.random() * 10 + 6,
            delay: Math.random() * 5,
            rotateSpeed: (Math.random() - 0.5) * 20,
          })).map((w) => (
            <motion.div
              key={w.id}
              className="absolute rounded-full opacity-70"
              style={{
                width: w.size,
                height: w.size,
                background: w.color,
                left: w.x - w.size / 2,
                top: w.y - w.size / 2,
              }}
              initial={{ opacity: 0, x: (Math.random() - 0.5) * 200, rotate: 0 }}
              animate={{ 
                opacity: 0.8,
                x: (Math.random() - 0.5) * 100,
                rotate: w.rotateSpeed,
              }}
              transition={{
                type: 'spring',
                duration: w.duration,
                delay: w.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}

        {/* Staggering rotating accents */}
        {mounted &&
          Array.from({ length: 12 }, (_, i) => ({
            id: i,
            x: Math.random() * dimensions.width,
            y: Math.random() * dimensions.height,
            size: Math.random() * 30 + 10,
            color: getRandomAccentColor(),
            duration: Math.random() * 8 + 5,
            delay: i * 0.2,
          })).map((a) => (
            <motion.div
              key={a.id}
              className="absolute rounded-balloon opacity-60"
              style={{
                width: a.size,
                height: a.size / 2,
                background: a.color,
                left: a.x - a.size / 2,
                top: a.y - a.size / 4,
              }}
              initial={{ opacity: 0, y: a.size, rotate: 0 }}
              animate={{ 
                opacity: 0.6,
                y: 0,
                rotate: 360,
              }}
              transition={{
                type: 'spring',
                duration: a.duration,
                delay: a.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}

        {/* Rotating focal point */}
        <motion.div
          className="fixed inset-0 flex items-center justify-center pointer-events-none"
          style={{ pointerEvents: 'none' }}
        >
          <motion.div
            className="w-32 h-32 rounded-full border-4 border-[hsl(var(--primary) / 0.4)]"
            animate={{
              rotate: [0, 360],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        </motion.div>

        {/* Floating decorative polygons */}
        {mounted &&
          Array.from({ length: 6 }, (_, i) => ({
            id: i,
            type: 'polygon',
            x: Math.random() * dimensions.width,
            y: Math.random() * dimensions.height,
            points: 5,
            size: Math.random() * 35 + 20,
            color: getRandomAccentColor(),
            duration: Math.random() * 12 + 8,
            delay: i * 0.4,
            rotate: Math.random() * 360,
          })).map((s) => {
            const size = s.size;
            const color = s.color;
            const duration = s.duration;
            const delay = s.delay;
            const rotate = s.rotate;

            return (
              <motion.polygon
                key={s.id}
                points={`0,${size / 2} ${size / 2},0 ${size},${size / 2} ${size / 2},${size} 0,${size / 2}`}
                className="fill-current"
                style={{ fill: color }}
                style={{ pointerEvents: 'none' }}
                initial={{ opacity: 0, rotate: 0, x: 30 }}
                animate={{ 
                  opacity: 0.7,
                  rotate: rotate,
                  x: 0,
                }}
                transition={{
                  type: 'spring',
                  duration: duration,
                  delay: delay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            );
          })}

        {/* Subtle pulse indicator at bottom */}
        <motion.p
          className="fixed bottom-6 left-1/2 -translate-x-1/2 text-white text-xs opacity-60"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 0.6, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          {getRandomMessage()}
        </motion.p>

        {/* Main loading title */}
        <motion.p
          className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white text-2xl md:text-3xl font-bold text-center opacity-90"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          Portfolio
        </motion.p>

        {/* Subtitle fading in */}
        <motion.p
          className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-gray-300 text-md md:text-lg font-medium text-center opacity-70"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 0.8, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          {getRandomMessage()}
        </motion.p>
      </motion.div>
    </AnimatePresence>
  );
}