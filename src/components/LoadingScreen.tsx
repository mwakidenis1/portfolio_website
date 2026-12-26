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

const RING_COLORS = {
  ring1: 'hsl(217 91% 60%)', // Electric Blue
  ring2: 'hsl(180 95% 58%)', // Cyan
  ring3: 'hsl(285 95% 72%)', // Vibrant Purple
};

const STATUS_COLORS = {
  light: 'hsl(217 78% 45%)',
  dark: 'hsl(180 95% 72%)',
};

export default function LoadingScreen({ isLoading }: { isLoading: boolean }) {
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [mounted, setMounted] = useState(false);
  const [show, setShow] = useState(true);
  const [elapsed, setElapsed] = useState(0);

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

    // Live elapsed clock while loading
    const startedAt = performance.now();
    const clockTimer = window.setInterval(() => {
      setElapsed(Math.floor((performance.now() - startedAt) / 1000));
    }, 1000);

    // When isLoading changes to false (App.tsx content ready), hide the loader
    if (!isLoading) {
      setShow(false);
    }

    return () => {
      window.clearInterval(clockTimer);
      window.removeEventListener('resize', handleResize);
    };
  }, [isLoading, mounted]);

  if (!mounted || !show) return null;

  const clockText = `00:${String(elapsed).padStart(2, '0')}`;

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

        {/* Three theme-matching rings (focal orbit) - vibrant in light and dark */}
        <motion.div
          className="fixed inset-0 flex items-center justify-center pointer-events-none"
          style={{ pointerEvents: 'none' }}
        >
          {/* Ring 1 - Electric Blue */}
          <motion.div
            className="absolute w-80 h-80 rounded-full border-2"
            style={{
              borderColor: RING_COLORS.ring1,
              boxShadow: `0 0 18px ${RING_COLORS.ring1}66, 0 0 60px ${RING_COLORS.ring1}33`,
            }}
            animate={{ rotate: [0, 360] }}
            transition={{
              duration: 40,
              repeat: Infinity,
              ease: 'linear',
            }}
          />

          {/* Ring 2 - Cyan */}
          <motion.div
            className="absolute w-64 h-64 rounded-full border-2"
            style={{
              borderColor: RING_COLORS.ring2,
              boxShadow: `0 0 18px ${RING_COLORS.ring2}66, 0 0 60px ${RING_COLORS.ring2}33`,
            }}
            animate={{ rotate: [0, -360] }}
            transition={{
              duration: 30,
              repeat: Infinity,
              ease: 'linear',
              delay: 5,
            }}
          />

          {/* Ring 3 - Vibrant Purple */}
          <motion.div
            className="absolute w-48 h-48 rounded-full border-2"
            style={{
              borderColor: RING_COLORS.ring3,
              boxShadow: `0 0 18px ${RING_COLORS.ring3}77, 0 0 60px ${RING_COLORS.ring3}44`,
            }}
            animate={{ rotate: [0, 360] }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: 'linear',
              delay: 10,
            }}
          />

          {/* Pulsing aura so rings read clearly in both light and dark */}
          <motion.div
            className="absolute w-80 h-80 rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle, transparent 58%, hsl(217 91% 60% / 0.25) 100%)' }}
            animate={{ scale: [1, 1.04, 1], opacity: [0.85, 0.45, 0.85] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>

        {/* Moving colorful widgets - drift and rotate */}
        {mounted &&
          Array.from({ length: 20 }, (_, i) => ({
            id: i,
            type: Math.random() > 0.5 ? 'circle' : 'blob',
            x: Math.random() * dimensions.width,
            y: Math.random() * dimensions.height,
            size: Math.random() * 50 + 20,
            color: getRandomAccentColor(),
            duration: Math.random() * 12 + 8,
            delay: Math.random() * 6,
            rotateSpeed: (Math.random() - 0.5) * 25,
          })).map((w) => (
            <motion.div
              key={`widget-${w.id}`}
              className="absolute rounded-full opacity-70"
              style={{
                width: w.size,
                height: w.size,
                background: w.color,
                left: w.x - w.size / 2,
                top: w.y - w.size / 2,
              }}
              initial={{ opacity: 0, x: (Math.random() - 0.5) * 300, rotate: 0 }}
              animate={{
                opacity: 0.8,
                x: (Math.random() - 0.5) * 150,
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

        {/* Staggering rotating accents with icons */}
        {mounted &&
          Array.from({ length: 15 }, (_, i) => ({
            id: i,
            x: Math.random() * dimensions.width,
            y: Math.random() * dimensions.height,
            size: Math.random() * 35 + 15,
            color: getRandomAccentColor(),
            duration: Math.random() * 10 + 6,
            delay: i * 0.15,
            icon: Math.random() > 0.7 ? ['💻', '⚙️', '🧠', '🚀', '📦', '🌐', '⚡', '🎯'][Math.floor(Math.random() * 8)] : undefined,
          })).map((a) => (
            <motion.div
              key={`accent-${a.id}`}
              className="absolute rounded-full opacity-60 flex items-center justify-center text-xs select-none"
              style={{
                width: a.size,
                height: a.size,
                background: a.color,
                left: a.x - a.size / 2,
                top: a.y - a.size / 2,
              }}
              initial={{ opacity: 0, y: a.size, rotate: 0, scale: 0 }}
              animate={{
                opacity: 0.6,
                y: 0,
                rotate: 360,
                scale: 1,
              }}
              transition={{
                type: 'spring',
                duration: a.duration,
                delay: a.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              {a.icon && <span aria-hidden="true">{a.icon}</span>}
            </motion.div>
          ))}

        {/* Rotating focal point */}
        <motion.div
          className="fixed inset-0 flex items-center justify-center pointer-events-none"
          style={{ pointerEvents: 'none' }}
        >
          <motion.div
            className="w-36 h-36 rounded-full border-4"
            style={{
              borderColor: 'hsl(190 100% 62% / 0.75)',
              boxShadow: '0 0 22px hsl(190 100% 62% / 0.55), 0 0 70px hsl(217 91% 60% / 0.35)',
            }}
            animate={{ rotate: [0, 360] }}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        </motion.div>

        {/* Floating decorative polygons */}
        {mounted &&
          Array.from({ length: 8 }, (_, i) => ({
            id: i,
            type: 'polygon',
            x: Math.random() * dimensions.width,
            y: Math.random() * dimensions.height,
            points: 5,
            size: Math.random() * 40 + 25,
            color: getRandomAccentColor(),
            duration: Math.random() * 15 + 10,
            delay: i * 0.5,
            rotate: Math.random() * 360,
          })).map((s) => {
            const size = s.size;
            const color = s.color;
            const duration = s.duration;
            const delay = s.delay;
            const rotate = s.rotate;

            return (
              <motion.polygon
                key={`polygon-${s.id}`}
                points={`0,${size / 2} ${size / 2},0 ${size},${size / 2} ${size / 2},${size} 0,${size / 2}`}
                style={{ fill: color, pointerEvents: 'none' }}
                initial={{ opacity: 0, rotate: 0, x: 40 }}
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

        {/* Neon green / orange / blue growing icons */}
        {mounted &&
          Array.from({ length: 9 }, (_, i) => ({
            id: i,
            icon: ['🟢', '🟠', '🔵', '💚', '🧡', '💙', '⚡', '🌿', '🛠️'][i % 9],
            color: NEON_COLORS[i % NEON_COLORS.length],
            delay: i * 0.25,
          })).map((n) => (
            <motion.div
              key={`neon-${n.id}`}
              className="absolute w-12 h-12 rounded-xl flex items-center justify-center text-lg select-none"
              style={{
                background: `${n.color}22`,
                border: `1px solid ${n.color}cc`,
                color: n.color,
                boxShadow: `0 0 18px ${n.color}66`,
                left: '50%',
                top: '50%',
              }}
              initial={{ opacity: 0, scale: 0.6, rotate: -20 }}
              animate={{
                opacity: [0, 0.95, 0.95, 0],
                scale: [0.6, 1, 1.12, 0.6],
                rotate: [-20, 20, -20],
              }}
              transition={{
                duration: 3.2,
                delay: n.delay,
                repeat: Infinity,
                ease: 'easeInOut',
                times: [0, 0.18, 0.62, 1],
              }}
            >
              <span aria-hidden="true">{n.icon}</span>
            </motion.div>
          ))}

        {/* Center loading content - stacked, non-overlapping */}
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center px-5 sm:px-6 pointer-events-auto"
        >
          <div className="w-full max-w-xs sm:max-w-sm flex flex-col items-center text-center">
            {/* Main title */}
            <motion.h2
              className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-wider text-white leading-none"
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Portfolio
            </motion.h2>

            {/* Status word with blinking cursor */}
            <motion.p
              className="mt-4 text-sm sm:text-base font-semibold whitespace-nowrap"
              style={{ color: STATUS_COLORS.dark }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <span className="animate-loading-blink">
                {STATUS_WORDS[Math.floor(Math.random() * STATUS_WORDS.length)]}
              </span>
              <span className="animate-loading-blink inline-block ms-1">_</span>
            </motion.p>

            {/* Status message */}
            <motion.p
              className="mt-2 text-sm sm:text-base text-gray-300 font-medium leading-snug break-words"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              {LOADING_MESSAGES[Math.floor(Math.random() * LOADING_MESSAGES.length)]}
            </motion.p>

            {/* Live clock */}
            <motion.div
              className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-mono tracking-wide text-gray-200"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span>Loading</span>
              <span className="text-white/70">•</span>
              <span>{clockText}</span>
            </motion.div>

            {/* Progress bar */}
            <div
              className="mt-3 h-1 w-40 sm:w-48 overflow-hidden rounded-full bg-white/10"
              role="progressbar"
              aria-label="Loading progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.min(100, 20 + elapsed * 4)}
            >
              <div
                className="h-full w-1/2 loading-progress-bar rounded-full"
                style={{ transformOrigin: 'left center' }}
              />
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}