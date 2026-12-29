'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

const ACCENT_COLORS = [
  'hsl(217 91% 60%)',
  'hsl(180 80% 60%)',
  'hsl(260 80% 50%)',
  'hsl(340 70% 55%)',
  'hsl(45 90% 58%)',
  'hsl(300 80% 55%)',
  'hsl(140 60% 50%)',
];

const NEON_COLORS = [
  'hsl(145 95% 55%)',
  'hsl(24 100% 58%)',
  'hsl(217 100% 65%)',
];

const STATUS_WORDS = ['Loading', 'Initializing', 'Setting up', 'Ready'] as const;
type StatusWord = (typeof STATUS_WORDS)[number];

const LOADING_MESSAGES = [
  'Glad you stopped by... 👋',
  'Ready ✨',
  'Locking in the layout... 📐',
  'Almost there... ✨',
];

const HERO_ROLES = [
  'Designing',
  'UI/UX',
  'Cloud Computing',
  'Web Development',
];

const ROLE_COLORS: Record<string, string> = {
  Designing: '#059669',
  'UI/UX': '#DB2777',
  'Cloud Computing': '#0284C7',
  'Web Development': '#059669',
};

const DEFAULT_ROLE_COLOR = '#059669';

const STATUS_COLORS = {
  light: 'hsl(217 78% 45%)',
  dark: 'hsl(180 95% 72%)',
};

const ROLE_CHAR_MS = 95;
const MESSAGE_CHAR_MS = 65;
const ROLE_HOLD_MS = 900;
const MESSAGE_HOLD_MS = 1600;
const STEP_LEAD_MS = 220;

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  color: string;
}

interface ParticleBgOptions {
  colors: string[];
  densityArea: number;
  baseCount: number;
  maxCount: number;
  radiusMin: number;
  radiusMax: number;
  speed: number;
  linkDistance: number;
  linkColor: string;
  linkWidth: number;
  repulseDistance: number;
  repulseForce: number;
  pushCount: number;
  interactive: boolean;
  respectReducedMotion: boolean;
}

interface ParticleConfig {
  id: number;
  xPct: number;
  yPct: number;
  size: number;
  color: string;
  duration: number;
  delay: number;
  driftX: number;
  rotate: number;
}

interface NeonBadgeConfig {
  id: number;
  icon: string;
  color: string;
  delay: number;
  offsetX: number;
  offsetY: number;
}

interface LoadingScreenProps {
  isLoading: boolean;
  name?: string;
  avatarUrl?: string;
  waveAssetUrl?: string;
  roles?: string[];
  roleColors?: Record<string, string>;
  storageKey?: string;
  progressDurationMs?: number;
}

interface SequenceStep {
  kind: 'role' | 'message';
  roleIndex: number;
  text: string;
  durationMs: number;
}

const DEFAULT_OPTIONS: ParticleBgOptions = {
  colors: ['#2EB67D', '#ECB22E', '#E01E5B', '#36C5F0'],
  densityArea: 800,
  baseCount: 140,
  maxCount: 220,
  radiusMin: 2.5,
  radiusMax: 6.5,
  speed: 1.4,
  linkDistance: 150,
  linkColor: 'rgba(128, 128, 128, 0.35)',
  linkWidth: 1,
  repulseDistance: 90,
  repulseForce: 4.5,
  pushCount: 4,
  interactive: true,
  respectReducedMotion: true,
};

function getStatusIndexForProgress(progress: number): number {
  if (progress >= 100) return 3;
  if (progress >= 65) return 2;
  if (progress >= 30) return 1;
  return 0;
}

function estimateStepDurationMs(kind: 'role' | 'message', text: string): number {
  const charCount = Array.from(text).length;
  const pace = kind === 'role' ? ROLE_CHAR_MS : MESSAGE_CHAR_MS;
  const hold = kind === 'role' ? ROLE_HOLD_MS : MESSAGE_HOLD_MS;
  return STEP_LEAD_MS + charCount * pace + hold;
}

function ParticleBg({
  containerRef,
  options,
}: {
  containerRef: React.RefObject<HTMLDivElement | null>;
  options: ParticleBgOptions;
}) {
  const rafRef = useRef<number | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const runningRef = useRef(false);
  const pointerRef = useRef({
    x: null as number | null,
    y: null as number | null,
    active: false,
  });
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null);
  const widthRef = useRef(0);
  const heightRef = useRef(0);
  const dprRef = useRef(1);

  const targetCount = useCallback(() => {
    const area = Math.max(1, widthRef.current * heightRef.current);
    const scaled = Math.round((area / (options.densityArea * 400)) * options.baseCount);
    return Math.min(options.maxCount, Math.max(16, scaled));
  }, [options]);

  const makeParticle = useCallback(
    (x?: number, y?: number): Particle => {
      const { colors, radiusMin, radiusMax, speed } = options;
      const angle = Math.random() * Math.PI * 2;
      const mag = (0.35 + Math.random() * 0.85) * speed;
      return {
        x: x ?? Math.random() * widthRef.current,
        y: y ?? Math.random() * heightRef.current,
        vx: Math.cos(angle) * mag,
        vy: Math.sin(angle) * mag,
        r: radiusMin + Math.random() * (radiusMax - radiusMin),
        color: colors[Math.floor(Math.random() * colors.length)] ?? '#2EB67D',
      };
    },
    [options],
  );

  const resize = useCallback(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    const ctx = ctxRef.current;
    if (!container || !canvas || !ctx) return;
    const rect = container.getBoundingClientRect();
    widthRef.current = Math.max(1, rect.width);
    heightRef.current = Math.max(1, rect.height);
    dprRef.current = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(widthRef.current * dprRef.current);
    canvas.height = Math.round(heightRef.current * dprRef.current);
    ctx.setTransform(dprRef.current, 0, 0, dprRef.current, 0, 0);
    const desired = targetCount();
    const particles = particlesRef.current;
    if (particles.length === 0) {
      for (let i = 0; i < desired; i++) particles.push(makeParticle());
    } else if (particles.length < desired) {
      while (particles.length < desired) particles.push(makeParticle());
    } else if (particles.length > desired) {
      particles.length = desired;
    }
  }, [containerRef, makeParticle, targetCount]);

  const step = useCallback(() => {
    const { repulseDistance, repulseForce, speed } = options;
    const maxSpeed = Math.max(1.5, speed * 2.2);
    for (const p of particlesRef.current) {
      if (options.interactive && pointerRef.current.active) {
        const dx = p.x - (pointerRef.current.x ?? 0);
        const dy = p.y - (pointerRef.current.y ?? 0);
        const dist = Math.hypot(dx, dy);
        if (dist > 0 && dist < repulseDistance) {
          const factor = (1 - dist / repulseDistance) * repulseForce * 0.12;
          p.vx += (dx / dist) * factor;
          p.vy += (dy / dist) * factor;
        }
      }
      p.vx *= 0.99;
      p.vy *= 0.99;
      const mag = Math.hypot(p.vx, p.vy);
      if (mag > maxSpeed) {
        p.vx = (p.vx / mag) * maxSpeed;
        p.vy = (p.vy / mag) * maxSpeed;
      }
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < -p.r) p.x = widthRef.current + p.r;
      if (p.x > widthRef.current + p.r) p.x = -p.r;
      if (p.y < -p.r) p.y = heightRef.current + p.r;
      if (p.y > heightRef.current + p.r) p.y = -p.r;
    }
  }, [options]);

  const drawFrame = useCallback(
    (shouldStep = true) => {
      if (shouldStep) step();
      const ctx = ctxRef.current;
      if (!ctx) return;
      const { linkDistance, linkColor, linkWidth } = options;
      const maxDistSq = linkDistance * linkDistance;
      ctx.clearRect(0, 0, widthRef.current, heightRef.current);
      ctx.strokeStyle = linkColor;
      ctx.lineWidth = linkWidth;
      const particles = particlesRef.current;
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        if (!a) continue;
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          if (!b) continue;
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dSq = dx * dx + dy * dy;
          if (dSq <= maxDistSq) {
            const alpha = (1 - Math.sqrt(dSq) / linkDistance) * 0.65;
            ctx.globalAlpha = alpha;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 1;
      for (const p of particles) {
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    },
    [options, step],
  );

  const start = useCallback(() => {
    if (runningRef.current) {
      drawFrame(false);
      return;
    }
    runningRef.current = true;
    const tick = () => {
      if (!runningRef.current) return;
      drawFrame(true);
      rafRef.current = window.requestAnimationFrame(tick);
    };
    rafRef.current = window.requestAnimationFrame(tick);
  }, [drawFrame]);

  const stop = useCallback(() => {
    runningRef.current = false;
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const onPointerMove = useCallback((e: PointerEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    pointerRef.current.x = e.clientX - rect.left;
    pointerRef.current.y = e.clientY - rect.top;
    pointerRef.current.active = true;
  }, []);

  const onPointerLeave = useCallback(() => {
    pointerRef.current.active = false;
  }, []);

  const onClick = useCallback(
    (e: MouseEvent) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      for (let i = 0; i < options.pushCount; i++) {
        if (particlesRef.current.length >= options.maxCount) {
          particlesRef.current.shift();
        }
        particlesRef.current.push(
          makeParticle(x + (Math.random() - 0.5) * 24, y + (Math.random() - 0.5) * 24),
        );
      }
    },
    [options, makeParticle],
  );

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    if (getComputedStyle(container).position === 'static') {
      container.style.position = 'relative';
    }

    const canvas = document.createElement('canvas');
    canvas.className = 'particle-bg-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    Object.assign(canvas.style, {
      position: 'absolute',
      inset: '0',
      width: '100%',
      height: '100%',
      pointerEvents: 'none',
      zIndex: '0',
    });
    container.prepend(canvas);
    canvasRef.current = canvas;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctxRef.current = ctx;

    resize();
    start();

    const ResizeObserverCtor =
      typeof ResizeObserver !== 'undefined' ? ResizeObserver : undefined;
    const resizeObserver = ResizeObserverCtor ? new ResizeObserverCtor(resize) : null;
    if (resizeObserver) resizeObserver.observe(container);

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMotionChange = () => {
      if (motionQuery.matches) {
        stop();
        drawFrame(false);
      } else {
        start();
      }
    };
    motionQuery.addEventListener('change', onMotionChange);

    if (options.interactive) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('pointerleave', onPointerLeave);
      container.addEventListener('click', onClick);
    }

    return () => {
      stop();
      resizeObserver?.disconnect();
      motionQuery.removeEventListener('change', onMotionChange);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
      container.removeEventListener('click', onClick);
      canvas.remove();
      canvasRef.current = null;
      ctxRef.current = null;
      particlesRef.current = [];
      runningRef.current = false;
      rafRef.current = null;
    };
  }, [
    containerRef,
    options,
    resize,
    start,
    stop,
    onPointerMove,
    onPointerLeave,
    onClick,
    drawFrame,
  ]);

  return null;
}

export default function LoadingScreen({
  isLoading,
  name = 'Mwaki Denis',
  avatarUrl,
  waveAssetUrl,
  roles = HERO_ROLES,
  roleColors = ROLE_COLORS,
  storageKey = 'portfolio_loaded',
  progressDurationMs = 24000,
}: LoadingScreenProps) {
  const [mounted, setMounted] = useState(false);
  const [show, setShow] = useState(true);
  const [progress, setProgress] = useState(0);
  const [statusIndex, setStatusIndex] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);
  const [typedRole, setTypedRole] = useState('');
  const [typedMessage, setTypedMessage] = useState('');
  const [typingComplete, setTypingComplete] = useState(false);
  const [dataReady, setDataReady] = useState(!isLoading);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const progressRef = useRef(0);
  const finishedRef = useRef(false);
  const dataReadyRef = useRef(!isLoading);
  const typingCompleteRef = useRef(false);
  const stepIndexRef = useRef(0);

  const rolesKey = roles.join('|');
  const activeRoles = useMemo(
    () => (roles.length > 0 ? roles : HERO_ROLES),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [rolesKey],
  );

  const steps = useMemo<SequenceStep[]>(() => {
    const count = Math.max(activeRoles.length, LOADING_MESSAGES.length);
    const list: SequenceStep[] = [];
    for (let i = 0; i < count; i++) {
      const rIdx = Math.min(i, activeRoles.length - 1);
      const roleText = activeRoles[rIdx] ?? 'Web Development';
      const msgText = LOADING_MESSAGES[i % LOADING_MESSAGES.length] ?? '';
      list.push({
        kind: 'role',
        roleIndex: rIdx,
        text: roleText,
        durationMs: estimateStepDurationMs('role', roleText),
      });
      list.push({
        kind: 'message',
        roleIndex: rIdx,
        text: msgText,
        durationMs: estimateStepDurationMs('message', msgText),
      });
    }
    return list;
  }, [activeRoles]);

  const cumulativeStepBounds = useMemo(() => {
    const totalMs = steps.reduce((sum, s) => sum + s.durationMs, 0);
    const effectiveTotalMs = Math.max(progressDurationMs, totalMs);
    const scale = totalMs > 0 ? effectiveTotalMs / totalMs : 1;

    let elapsed = 0;
    const bounds = steps.map((s) => {
      const startMs = elapsed;
      elapsed += s.durationMs * scale;
      return { startMs, endMs: elapsed };
    });

    return { totalMs: effectiveTotalMs, bounds };
  }, [steps, progressDurationMs]);

  const boundsRef = useRef(cumulativeStepBounds);
  boundsRef.current = cumulativeStepBounds;

  const stepsLenRef = useRef(steps.length);
  stepsLenRef.current = steps.length;

  const particleOptions = useMemo<ParticleBgOptions>(() => DEFAULT_OPTIONS, []);

  const widgets = useMemo<ParticleConfig[]>(
    () =>
      Array.from({ length: 20 }, (_, i) => ({
        id: i,
        xPct: (i * 17 + 7) % 96,
        yPct: (i * 29 + 11) % 92,
        size: 20 + ((i * 13) % 45),
        color: ACCENT_COLORS[i % ACCENT_COLORS.length] ?? ACCENT_COLORS[0],
        duration: 8 + (i % 7) * 1.5,
        delay: (i % 6) * 0.6,
        driftX: (i % 2 === 0 ? 1 : -1) * (35 + (i % 5) * 18),
        rotate: (i % 2 === 0 ? 1 : -1) * (12 + (i % 4) * 6),
      })),
    [],
  );

  const accents = useMemo<ParticleConfig[]>(
    () =>
      Array.from({ length: 12 }, (_, i) => ({
        id: i,
        xPct: (i * 23 + 13) % 94,
        yPct: (i * 31 + 19) % 90,
        size: 18 + ((i * 7) % 24),
        color: ACCENT_COLORS[(i + 2) % ACCENT_COLORS.length] ?? ACCENT_COLORS[0],
        duration: 7 + (i % 5) * 1.4,
        delay: i * 0.2,
        driftX: (i % 2 === 0 ? 1 : -1) * 24,
        rotate: 360,
      })),
    [],
  );

  const neonBadges = useMemo<NeonBadgeConfig[]>(() => {
    const icons = ['🟢', '🟠', '🔵', '💚', '🧡', '💙', '⚡', '🌿', '🛠️'];
    return icons.map((icon, i) => {
      const angle = (i / icons.length) * Math.PI * 2;
      return {
        id: i,
        icon,
        color: NEON_COLORS[i % NEON_COLORS.length] ?? NEON_COLORS[0],
        delay: i * 0.25,
        offsetX: Math.cos(angle) * 150,
        offsetY: Math.sin(angle) * 120,
      };
    });
  }, []);

  useEffect(() => {
    dataReadyRef.current = dataReady;
  }, [dataReady]);

  useEffect(() => {
    typingCompleteRef.current = typingComplete;
  }, [typingComplete]);

  useEffect(() => {
    stepIndexRef.current = stepIndex;
  }, [stepIndex]);

  useEffect(() => {
    if (isLoading) {
      finishedRef.current = false;
      progressRef.current = 0;
      dataReadyRef.current = false;
      typingCompleteRef.current = false;
      stepIndexRef.current = 0;
      setProgress(0);
      setStatusIndex(0);
      setDataReady(false);
      setTypingComplete(false);
      setStepIndex(0);
      setTypedRole('');
      setTypedMessage('');
      setShow(true);
    } else {
      dataReadyRef.current = true;
      setDataReady(true);
    }
  }, [isLoading]);

  useEffect(() => {
    setMounted(true);
    try {
      window.localStorage.setItem(storageKey, '1');
    } catch {
      // Ignore storage errors
    }
  }, [storageKey]);

  // Monotonic alternating typewriter: completes every role and message before finishing
  useEffect(() => {
    if (!mounted || !show || typingComplete) return;

    const current = steps[stepIndex];
    if (!current) {
      setTypingComplete(true);
      return;
    }

    const chars = Array.from(current.text);
    let cancelled = false;
    let timerId: number | undefined;
    let charIdx = 0;

    if (current.kind === 'role') {
      setTypedRole('');
    } else {
      setTypedMessage('');
    }

    const typeNextChar = () => {
      if (cancelled) return;
      charIdx += 1;
      const slice = chars.slice(0, charIdx).join('');

      if (current.kind === 'role') {
        setTypedRole(slice);
      } else {
        setTypedMessage(slice);
      }

      if (charIdx < chars.length) {
        timerId = window.setTimeout(
          typeNextChar,
          current.kind === 'role' ? ROLE_CHAR_MS : MESSAGE_CHAR_MS,
        );
        return;
      }

      const holdMs = current.kind === 'role' ? ROLE_HOLD_MS : MESSAGE_HOLD_MS;
      timerId = window.setTimeout(() => {
        if (cancelled) return;
        if (stepIndex + 1 < steps.length) {
          setStepIndex((prev) => prev + 1);
        } else {
          setTypingComplete(true);
        }
      }, holdMs);
    };

    timerId = window.setTimeout(typeNextChar, STEP_LEAD_MS);

    return () => {
      cancelled = true;
      if (timerId !== undefined) window.clearTimeout(timerId);
    };
  }, [mounted, show, typingComplete, stepIndex, steps]);

  // Single continuous progress loop: climbs smoothly across all steps, sweeps to 100% only when ready + typed
  useEffect(() => {
    if (!mounted || !show) return;

    let rafId = 0;
    let hideTimer: number | undefined;
    let cancelled = false;
    const loopStart = performance.now();
    let lastNow = loopStart;

    const tick = (now: number) => {
      if (cancelled) return;
      const dtMs = Math.min(100, Math.max(0, now - lastNow));
      lastNow = now;

      const canFinish = dataReadyRef.current && typingCompleteRef.current;
      const { totalMs, bounds } = boundsRef.current;
      const totalSteps = Math.max(1, stepsLenRef.current);
      const idx = Math.min(stepIndexRef.current, totalSteps - 1);
      const bound = bounds[idx];

      const stepRatio = bound
        ? bound.endMs / Math.max(1, totalMs)
        : (idx + 1) / totalSteps;
      const timeRatio = Math.min(1, (now - loopStart) / Math.max(4000, totalMs));

      const current = progressRef.current;

      if (canFinish) {
        const remaining = 100 - current;
        const next = Math.min(100, current + Math.max(remaining * 0.14, (dtMs / 600) * 100));
        progressRef.current = next;
        const display = next >= 99.4 ? 100 : Math.floor(next);
        setProgress(display);

        if (next >= 99.4 && !finishedRef.current) {
          finishedRef.current = true;
          progressRef.current = 100;
          setProgress(100);
          hideTimer = window.setTimeout(() => {
            if (!cancelled) setShow(false);
          }, 600);
          return;
        }
      } else {
        const targetCeiling = Math.min(
          99,
          Math.max(15, Math.round(Math.max(stepRatio, timeRatio) * 99)),
        );
        if (current < targetCeiling) {
          const span = Math.max(6000, totalMs);
          const stepRate = ((targetCeiling - current) / 1400) * dtMs;
          const baseRate = (99 / span) * dtMs * 1.6;
          const next = Math.min(targetCeiling, current + Math.max(stepRate, baseRate));
          progressRef.current = next;
          setProgress(Math.floor(next));
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      if (hideTimer !== undefined) window.clearTimeout(hideTimer);
    };
  }, [mounted, show]);

  useEffect(() => {
    const nextIndex = getStatusIndexForProgress(progress);
    setStatusIndex((prev) => (nextIndex > prev ? nextIndex : prev));
  }, [progress]);

  if (!mounted) return null;

  const currentStep = steps[Math.min(stepIndex, steps.length - 1)];
  const activeRole = activeRoles[currentStep?.roleIndex ?? 0] ?? 'Web Development';
  const activeRoleColor = roleColors[activeRole] ?? ROLE_COLORS[activeRole] ?? DEFAULT_ROLE_COLOR;
  const activeStatus: StatusWord = STATUS_WORDS[statusIndex] ?? 'Loading';
  const avatarRingColor = activeRoleColor;
  const isFinalStretch = progress >= 90 && progress < 100;

  return (
    <AnimatePresence mode="wait">
      {show && (
        <motion.div
          key="portfolio-loading-screen"
          initial={{ opacity: 1, scale: 1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          className="fixed inset-0 z-[9999] bg-black overflow-hidden pointer-events-none"
          aria-busy={!dataReady || !typingComplete}
          aria-live="polite"
        >
          <div className="fixed inset-0 bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950" />
          <div ref={containerRef} className="fixed inset-0 z-0" />
          <ParticleBg containerRef={containerRef} options={particleOptions} />

          {widgets.map((w) => (
            <motion.div
              key={`widget-${w.id}`}
              className="absolute rounded-full blur-[1px]"
              style={{
                width: w.size,
                height: w.size,
                background: w.color,
                left: `${w.xPct}%`,
                top: `${w.yPct}%`,
                zIndex: 10,
              }}
              initial={{ opacity: 0, x: 0, rotate: 0 }}
              animate={{
                opacity: [0.25, 0.7, 0.25],
                x: [0, w.driftX, 0],
                rotate: [0, w.rotate, 0],
              }}
              transition={{
                duration: w.duration,
                delay: w.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}

          {accents.map((a) => (
            <motion.div
              key={`accent-${a.id}`}
              className="absolute rounded-full border border-white/15"
              style={{
                width: a.size,
                height: a.size,
                background: `${a.color}33`,
                left: `${a.xPct}%`,
                top: `${a.yPct}%`,
                zIndex: 10,
              }}
              initial={{ opacity: 0, scale: 0.7, rotate: 0 }}
              animate={{
                opacity: [0.2, 0.6, 0.2],
                scale: [0.85, 1.1, 0.85],
                rotate: a.rotate,
              }}
              transition={{
                duration: a.duration,
                delay: a.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}

          {neonBadges.map((n) => (
            <motion.div
              key={`neon-${n.id}`}
              className="fixed left-1/2 top-1/2 h-11 w-11 rounded-xl flex items-center justify-center text-lg select-none"
              style={{
                background: `${n.color}22`,
                border: `1px solid ${n.color}cc`,
                color: n.color,
                boxShadow: `0 0 18px ${n.color}66`,
                zIndex: 20,
              }}
              initial={{ opacity: 0, x: 0, y: 0, scale: 0.6 }}
              animate={{
                opacity: [0, 0.9, 0.9, 0],
                x: [0, n.offsetX, n.offsetX * 0.85, 0],
                y: [0, n.offsetY, n.offsetY * 0.85, 0],
                scale: [0.6, 1.05, 1, 0.6],
              }}
              transition={{
                duration: 3.6,
                delay: n.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <span aria-hidden="true">{n.icon}</span>
            </motion.div>
          ))}

          <div className="fixed inset-0 z-50 flex items-center justify-center px-5 sm:px-6 pointer-events-auto">
            <div className="w-full max-w-sm sm:max-w-lg flex flex-col items-center text-center">
              <motion.p
                className="text-2xl sm:text-3xl font-semibold text-white flex items-center justify-center gap-2"
                initial={{ opacity: 0, y: -16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <span>Hi</span>
                {waveAssetUrl ? (
                  <img
                    src={waveAssetUrl}
                    alt=""
                    width={36}
                    height={36}
                    className="inline-block h-8 w-8 object-contain"
                  />
                ) : (
                  <span aria-hidden="true">👋</span>
                )}
                <span>, I&apos;m</span>
                <span className="bg-gradient-to-r from-sky-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent font-bold">
                  {name}
                </span>
              </motion.p>

              {avatarUrl && (
                <motion.div
                  className="mt-4 h-24 w-24 rounded-full p-0.5 transition-all duration-300"
                  style={{
                    background: `linear-gradient(135deg, ${STATUS_COLORS.dark}, ${avatarRingColor})`,
                    boxShadow: `0 0 24px ${avatarRingColor}55`,
                  }}
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.15 }}
                >
                  <img
                    src={avatarUrl}
                    alt={name}
                    className="h-full w-full rounded-full object-cover bg-gray-900"
                  />
                </motion.div>
              )}

              <div className="mt-4 min-h-[2rem] text-lg sm:text-xl text-gray-200 font-medium">
                <span>I am into </span>
                <span
                  className="inline-flex items-center font-semibold transition-colors duration-200"
                  style={{ color: activeRoleColor }}
                >
                  {typedRole}
                  {!typingComplete && currentStep?.kind === 'role' && (
                    <span
                      className="ml-0.5 inline-block h-[1.1em] w-[2px] animate-pulse bg-current"
                      aria-hidden="true"
                    />
                  )}
                </span>
              </div>

              <p
                className="mt-4 text-sm sm:text-base font-semibold tracking-wide uppercase"
                style={{ color: STATUS_COLORS.dark }}
              >
                {activeStatus}
                <span className="animate-pulse ms-1">_</span>
              </p>

              <p
                className="mt-1 min-h-[2rem] text-lg sm:text-xl text-gray-200 tracking-wide"
                style={{ fontFamily: 'var(--font-handwriting), "Patrick Hand", cursive' }}
              >
                <span>{typedMessage}</span>
                {!typingComplete && currentStep?.kind === 'message' && (
                  <span
                    className="ml-0.5 inline-block h-[0.95em] w-[2px] translate-y-[2px] animate-pulse bg-cyan-300"
                    aria-hidden="true"
                  />
                )}
              </p>

              <div className="mt-5 w-full max-w-xs">
                <div className="flex items-center justify-center gap-2 text-sm sm:text-base font-mono font-semibold text-emerald-300 tabular-nums">
                  <span className="relative flex h-2 w-2" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  <span>{progress}%</span>
                  {isFinalStretch && (
                    <span className="text-xs font-sans font-medium text-emerald-200/80">
                      Almost there
                    </span>
                  )}
                </div>
                <div
                  className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-emerald-950/70 ring-1 ring-emerald-500/20"
                  role="progressbar"
                  aria-label="Loading progress"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={progress}
                >
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-green-500 to-emerald-400 transition-[width] duration-150 ease-out"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
