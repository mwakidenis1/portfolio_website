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

const HEADLINE = 'Loading developer portfolio';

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
];

const STATUS_COLORS = {
  light: 'hsl(217 78% 45%)',
  dark: 'hsl(180 95% 72%)',
};

const TYPING_INTERVAL_MS = 40;

export default function LoadingScreen({ isLoading }: { isLoading: boolean }) {
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [mounted, setMounted] = useState(false);
  const [show, setShow] = useState(true);
  const [progress, setProgress] = useState(0);
  const [typed, setTyped] = useState({ headline: 0, status: 0, message: 0 });
  const [cardHalf, setCardHalf] = useState<1 | 2>(1);
  const [cardVisible, setCardVisible] = useState(true);
  const [cardText, setCardText] = useState({ half: 1, part: 'q', index: 0, length: 0 });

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

  // Progress ramps toward 92% while loading, then snaps to 100% when done
  useEffect(() => {
    if (!mounted) return;

    if (!isLoading) {
      setProgress(100);
      return;
    }

    setProgress((current) => {
      const target = 92;
      if (current >= target) return current;
      return Math.min(target, current + 1.2 + (100 - current) * 0.006);
    });

    const interval = window.setInterval(() => {
      setProgress((current) => {
        if (!isLoading) return 100;
        const target = 92;
        if (current >= target) return current;
        return Math.min(target, current + 1.2 + (100 - current) * 0.006);
      });
    }, 400);

    return () => window.clearInterval(interval);
  }, [isLoading, mounted]);

  // Reduced motion: show full text instantly, no typing timers
  const reduceMotion = useMemo(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    []
  );

  // Headline, status word and message type out character by character
  useEffect(() => {
    if (!mounted || !isLoading) return;

    if (reduceMotion) {
      setTyped({
        headline: HEADLINE.length,
        status: STATUS_WORDS[0].length,
        message: LOADING_MESSAGES[0].length,
      });
      return;
    }

    const headTimer = window.setInterval(() => {
      setTyped((prev) => ({
        ...prev,
        headline: Math.min(HEADLINE.length, prev.headline + 1),
      }));
    }, 45);

    const statusWord = STATUS_WORDS[0];
    const statusTimer = window.setInterval(() => {
      setTyped((prev) => ({
        ...prev,
        status: Math.min(statusWord.length, prev.status + 1),
      }));
    }, 70);

    const message = LOADING_MESSAGES[0];
    const messageTimer = window.setInterval(() => {
      setTyped((prev) => ({
        ...prev,
        message: Math.min(message.length, prev.message + 1),
      }));
    }, 30);

    return () => {
      window.clearInterval(headTimer);
      window.clearInterval(statusTimer);
      window.clearInterval(messageTimer);
    };
  }, [isLoading, mounted, reduceMotion]);

  // Logic Q&A card is driven by progress: Q1+A1 in 0%-49%, then a clear and Q2+A2 for 50%-100%
  useEffect(() => {
    if (!mounted || !isLoading) return;

    if (reduceMotion) {
      setCardHalf(2);
      setCardVisible(true);
      setCardText({ half: 2, part: 'q', index: 0, length: LOADING_CS_TIPS[1].q.length });
      return;
    }

    setCardHalf(progress >= 50 ? 2 : 1);
    setCardVisible(true);
    setCardText((prev) => {
      const half = progress >= 50 ? 2 : 1;
      if (prev.half === half) return prev;
      return { half, part: 'q', index: 0, length: 0 };
    });
  }, [isLoading, mounted, reduceMotion, progress]);

  // Advance the visible Q&A character by character inside the active half
  useEffect(() => {
    if (!mounted || !isLoading) return;
    if (reduceMotion) return;

    const stepTimer = window.setInterval(() => {
      setCardText((prev) => {
        const half = cardHalf;
        const tip = LOADING_CS_TIPS[half - 1];

        if (prev.half !== half) {
          return { half, part: 'q', index: 0, length: 1 };
        }
        if (prev.part === 'q') {
          if (prev.index < tip.q.length) {
            return { half, part: 'q', index: prev.index + 1, length: prev.index + 1 };
          }
          return { half, part: 'a', index: 1, length: 1 };
        }
        if (prev.index < tip.a.length) {
          return { half, part: 'a', index: prev.index + 1, length: prev.index + 1 };
        }
        return prev;
      });
    }, TYPING_INTERVAL_MS);

    return () => window.clearInterval(stepTimer);
  }, [isLoading, mounted, reduceMotion, cardHalf]);

  const headlineText = HEADLINE.slice(0, reduceMotion ? HEADLINE.length : typed.headline);
  const statusWord = STATUS_WORDS[0];
  const statusText = statusWord.slice(0, reduceMotion ? statusWord.length : typed.status);
  const message = LOADING_MESSAGES[0];
  const messageText = message.slice(0, reduceMotion ? message.length : typed.message);

  const activeTip = LOADING_CS_TIPS[cardHalf - 1];
  const activeText = cardText.part === 'q' ? activeTip.q : activeTip.a;
  const typedLength = Math.min(cardText.length, activeText.length);
  const typedCardText = activeText.slice(0, typedLength);
  const cardDone = typedLength >= activeText.length;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        initial={{ opacity: 1, scale: 1 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 1.5 }}
        className="fixed inset-0 z-[9999] bg-black overflow-hidden pointer-events-none"
      >
        {/* Pure black backdrop with a faint inner glow */}
        <div className="fixed inset-0 bg-black" aria-hidden="true" />
        <motion.div
          className="fixed inset-0 z-10"
          animate={{ opacity: [1, 0.9] }}
          transition={{ duration: 0.4 }}
          aria-hidden="true"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.12),transparent_60%)]" />
        </motion.div>

        {/* Neon accents stay in the background, away from the center text */}
        {mounted &&
          Array.from({ length: 24 }, (_, i) => ({
            id: i,
            x: Math.random() * dimensions.width,
            y: Math.random() * dimensions.height,
            size: Math.random() * 46 + 14,
            color: getRandomAccentColor(),
            duration: Math.random() * 12 + 8,
            delay: Math.random() * 6,
            rotateSpeed: (Math.random() - 0.5) * 20,
          })).map((w) => (
            <motion.div
              key={`widget-${w.id}`}
              className="absolute rounded-full opacity-60 pointer-events-none"
              style={{
                width: w.size,
                height: w.size,
                background: w.color,
                left: w.x - w.size / 2,
                top: w.y - w.size / 2,
              }}
              initial={{ opacity: 0, x: (Math.random() - 0.5) * 300, rotate: 0 }}
              animate={{
                opacity: 0.75,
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

        {/* Neon green / orange / blue growing icons at the edges */}
        {mounted &&
          Array.from({ length: 9 }, (_, i) => ({
            id: i,
            icon: ['🟢', '🟠', '🔵', '💚', '🧡', '💙', '⚡', '🌿', '🛠️'][i % 9],
            color: getRandomNeonColor(),
            delay: i * 0.25,
          })).map((n) => (
            <motion.div
              key={`neon-${n.id}`}
              className="absolute w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center text-base sm:text-lg select-none pointer-events-none"
              style={{
                background: `${n.color}1a`,
                border: `1px solid ${n.color}99`,
                color: n.color,
                boxShadow: `0 0 16px ${n.color}55`,
                zIndex: 20,
              }}
              initial={{ opacity: 0, scale: 0.6, rotate: -20 }}
              animate={{
                opacity: [0, 0.9, 0.9, 0],
                scale: [0.6, 1, 1.1, 0.6],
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
          className="fixed inset-0 z-30 flex items-center justify-center px-5 sm:px-6 pointer-events-auto"
        >
          <div className="w-full max-w-xs sm:max-w-sm flex flex-col items-center text-center">
            {/* Typed headline */}
            <motion.h2
              className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-tight"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              {headlineText}
              <span className="animate-loading-blink inline-block align-bottom ms-1">_</span>
            </motion.h2>

            {/* Blinking status word + cursor */}
            <motion.p
              className="mt-3 text-base sm:text-lg font-semibold whitespace-nowrap"
              style={{ color: STATUS_COLORS.dark }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.15 }}
            >
              <span className="animate-loading-blink">
                {statusText}
                <span className="animate-loading-blink ms-1">_</span>
              </span>
            </motion.p>

            {/* Status message */}
            <motion.p
              className="mt-2 text-sm sm:text-base text-gray-400 font-medium leading-snug break-words min-h-[2.5rem]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              {messageText}
              {!reduceMotion && (
                <span className="animate-loading-blink inline-block ms-px">_</span>
              )}
            </motion.p>

            {/* Logic Q&A card: clears once, then only Question 2 */}
            <motion.div
              className="mt-4 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 backdrop-blur-sm"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: cardVisible ? 1 : 0, y: cardVisible ? 0 : 10 }}
              transition={{ duration: 0.35 }}
              aria-live="polite"
            >
              <motion.p
                key={`${cardHalf}-q-${cardText.length}`}
                className="text-lg sm:text-xl font-semibold leading-snug text-white"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.2 }}
              >
                {typedCardText}
                {!cardDone && !reduceMotion && (
                  <span className="animate-loading-blink">_</span>
                )}
              </motion.p>
              {cardText.part === 'a' && (
                <motion.p
                  key={`${cardHalf}-a-${cardText.length}`}
                  className="mt-1 text-base sm:text-lg font-normal leading-relaxed text-gray-300"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.2 }}
                >
                  {typedCardText}
                  {!cardDone && !reduceMotion && (
                    <span className="animate-loading-blink">_</span>
                  )}
                </motion.p>
              )}
            </motion.div>

            {/* Percentage counter and shimmer bar */}
            <motion.div
              className="mt-4 w-full"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.45 }}
            >
              <div className="flex items-center justify-center text-lg sm:text-xl font-mono font-bold text-white">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                <span className="ms-2">{progress}%</span>
              </div>
              <div
                className="mt-2 h-1 w-full max-w-xs overflow-hidden rounded-full bg-white/10"
                role="progressbar"
                aria-label="Loading progress"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(progress)}
              >
                <div
                  className="h-full loading-progress-bar rounded-full"
                  style={{
                    width: `${progress}%`,
                    transition: 'width 400ms linear',
                  }}
                />
              </div>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}