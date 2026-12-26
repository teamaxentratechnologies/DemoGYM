import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useMotionValue,
  useInView,
  useReducedMotion,
} from 'framer-motion';
import { Dumbbell } from 'lucide-react';

export const VAULT_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function Preloader({ onComplete }: { onComplete: () => void }) {
  const shouldReduceMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (shouldReduceMotion) {
      onComplete();
      return;
    }

    const start = performance.now();
    const duration = 950;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      // Fast start, smooth settle
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(onComplete, 180);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete, shouldReduceMotion]);

  if (shouldReduceMotion) return null;

  return (
    <motion.div
      initial={{ y: 0 }}
      exit={{ y: '-100%', transition: { duration: 0.72, ease: VAULT_EASE } }}
      className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-[#080808] px-6"
      role="status"
      aria-label="Loading IronVault Fitness"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: VAULT_EASE }}
        className="flex flex-col items-center"
      >
        {/* Minimalist geometric barbell monogram mark */}
        <svg
          width="54"
          height="32"
          viewBox="0 0 54 32"
          fill="none"
          aria-hidden="true"
          className="mb-6"
        >
          <motion.rect
            x="2"
            y="6"
            width="6"
            height="20"
            fill="#C6FF00"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 0.45, ease: VAULT_EASE }}
            style={{ transformOrigin: 'center' }}
          />
          <motion.rect
            x="10"
            y="10"
            width="4"
            height="12"
            fill="#FFFFFF"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 0.45, delay: 0.08, ease: VAULT_EASE }}
            style={{ transformOrigin: 'center' }}
          />
          <motion.rect
            x="14"
            y="14.5"
            width="26"
            height="3"
            fill="#FFFFFF"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.5, delay: 0.12, ease: VAULT_EASE }}
            style={{ transformOrigin: 'center' }}
          />
          <motion.rect
            x="40"
            y="10"
            width="4"
            height="12"
            fill="#FFFFFF"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 0.45, delay: 0.08, ease: VAULT_EASE }}
            style={{ transformOrigin: 'center' }}
          />
          <motion.rect
            x="46"
            y="6"
            width="6"
            height="20"
            fill="#C6FF00"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 0.45, ease: VAULT_EASE }}
            style={{ transformOrigin: 'center' }}
          />
        </svg>

        <div className="overflow-hidden">
          <motion.span
            initial={{ y: '100%' }}
            animate={{ y: '0%' }}
            transition={{ duration: 0.55, delay: 0.1, ease: VAULT_EASE }}
            className="font-display block text-4xl font-extrabold tracking-[0.14em] text-white sm:text-5xl"
          >
            IRONVAULT
          </motion.span>
        </div>

        <div className="mt-8 w-56 sm:w-72">
          <div className="h-[2px] w-full overflow-hidden bg-white/10">
            <motion.div
              className="h-full bg-[#C6FF00]"
              style={{
                scaleX: progress / 100,
                transformOrigin: 'left',
              }}
            />
          </div>
          <div className="mt-3 flex items-center justify-between text-[11px] font-medium tracking-[0.16em] text-[#A0A0A0]">
            <span>FITNESS CLUB</span>
            <span className="font-mono-tabular text-white">{progress}%</span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX, transformOrigin: '0% 50%' }}
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[100] h-[2px] bg-[#C6FF00]"
    />
  );
}

export function CustomCursor() {
  const shouldReduceMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [visible, setVisible] = useState(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const ringX = useSpring(rawX, { stiffness: 320, damping: 28, mass: 0.4 });
  const ringY = useSpring(rawY, { stiffness: 320, damping: 28, mass: 0.4 });

  useEffect(() => {
    if (shouldReduceMotion) return;
    const media = window.matchMedia('(pointer: fine)');
    if (!media.matches) return;

    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    const onMove = (e: PointerEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);
      const target = e.target as HTMLElement | null;
      const interactive = target?.closest(
        'a, button, input, select, textarea, [data-cursor="hover"]'
      );
      setHovered(Boolean(interactive));
    };

    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => setVisible(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [rawX, rawY, shouldReduceMotion]);

  if (!enabled || shouldReduceMotion) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[110] hidden md:block">
      <motion.div
        className="fixed left-0 top-0 -ml-1 -mt-1 h-2 w-2 rounded-full bg-[#C6FF00]"
        style={{
          x: rawX,
          y: rawY,
          opacity: visible ? 1 : 0,
        }}
      />
      <motion.div
        className="fixed left-0 top-0 -ml-5 -mt-5 h-10 w-10 rounded-full border border-[#C6FF00]/70"
        style={{
          x: ringX,
          y: ringY,
          opacity: visible ? 1 : 0,
        }}
        animate={{
          scale: pressed ? 0.78 : hovered ? 1.55 : 1,
          borderColor: hovered ? 'rgba(198,255,0,0.95)' : 'rgba(198,255,0,0.45)',
          backgroundColor: hovered ? 'rgba(198,255,0,0.08)' : 'rgba(198,255,0,0)',
        }}
        transition={{ duration: 0.16, ease: VAULT_EASE }}
      />
    </div>
  );
}

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  type?: 'button' | 'submit' | 'reset';
  strength?: number;
  ariaLabel?: string;
  disabled?: boolean;
}

export function MagneticButton({
  children,
  className = '',
  onClick,
  href,
  type = 'button',
  strength = 0.2,
  ariaLabel,
  disabled,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 20, mass: 0.25 });
  const springY = useSpring(y, { stiffness: 300, damping: 20, mass: 0.25 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || disabled || e.pointerType !== 'mouse' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  const inner = href ? (
    <a href={href} aria-label={ariaLabel} onClick={onClick} className={className}>
      {children}
    </a>
  ) : (
    <button
      type={type}
      aria-label={ariaLabel}
      onClick={onClick}
      disabled={disabled}
      className={className}
    >
      {children}
    </button>
  );

  return (
    <motion.div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={shouldReduceMotion ? undefined : { x: springX, y: springY }}
      className="inline-block"
    >
      {inner}
    </motion.div>
  );
}

export function MaskedHeading({
  lines,
  className = '',
  as: Tag = 'h2',
  delay = 0,
}: {
  lines: string[];
  className?: string;
  as?: 'h1' | 'h2' | 'h3';
  delay?: number;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <Tag className={className}>
      {lines.map((line, i) => (
        <span key={line + i} className="block overflow-hidden pb-[0.04em]">
          <motion.span
            className="block"
            initial={shouldReduceMotion ? false : { y: '105%', opacity: 0 }}
            whileInView={{ y: '0%', opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.72,
              delay: delay + i * 0.09,
              ease: VAULT_EASE,
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

export function ClipReveal({
  children,
  className = '',
  delay = 0,
  direction = 'up',
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'left' | 'right';
}) {
  const shouldReduceMotion = useReducedMotion();

  const initialClip =
    direction === 'left'
      ? 'inset(0% 100% 0% 0%)'
      : direction === 'right'
        ? 'inset(0% 0% 0% 100%)'
        : 'inset(14% 0% 0% 0%)';

  return (
    <motion.div
      className={className}
      initial={
        shouldReduceMotion
          ? false
          : { clipPath: initialClip, opacity: 0.3, scale: 1.03 }
      }
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.85, delay, ease: VAULT_EASE }}
    >
      {children}
    </motion.div>
  );
}

export function AnimatedCounter({
  value,
  suffix = '',
  isRatio = false,
}: {
  value: number;
  suffix?: string;
  isRatio?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const shouldReduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(shouldReduceMotion ? value : 0);

  useEffect(() => {
    if (!isInView) return;
    if (shouldReduceMotion) {
      setDisplay(value);
      return;
    }

    let rafId = 0;
    const duration = 1200;
    const start = performance.now();

    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(eased * value));
      if (t < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, value, shouldReduceMotion]);

  return (
    <span ref={ref} className="tabular-nums">
      {isRatio ? display : display.toLocaleString('en-IN')}
      {suffix}
    </span>
  );
}

export function KineticMarquee({ items }: { items: string[] }) {
  const repeated = [...items, ...items, ...items, ...items];
  return (
    <div
      className="overflow-hidden border-y border-white/10 bg-[#0D0D0D] py-4 select-none"
      aria-hidden="true"
    >
      <div className="animate-vault-marquee flex w-max items-center gap-10 whitespace-nowrap">
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-10">
            <span className="font-display text-xl font-bold tracking-[0.14em] text-white/85 uppercase sm:text-2xl">
              {item}
            </span>
            <span className="h-1.5 w-1.5 rotate-45 bg-[#C6FF00]" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function ImageWithFallback({
  src,
  alt,
  className = '',
  style,
  loading = 'lazy',
}: {
  src: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  loading?: 'lazy' | 'eager';
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#1C1C1C] via-[#121212] to-[#080808] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Dumbbell className="mb-3 h-7 w-7 text-[#C6FF00]/70" strokeWidth={1.5} />
        <span className="font-display text-lg font-bold tracking-wider text-white/80 uppercase">
          IronVault Visual
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      style={style}
      className={className}
    />
  );
}

export function ToastBanner({ message }: { message: string | null }) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.22, ease: VAULT_EASE }}
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 z-[130] -translate-x-1/2 border border-[#C6FF00]/35 bg-[#151515]/95 px-5 py-3 text-sm font-medium text-white shadow-2xl backdrop-blur-md"
        >
          {message}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
