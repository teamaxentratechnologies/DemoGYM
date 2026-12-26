import { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MoveHorizontal } from 'lucide-react';
import { TRANSFORMATIONS } from '../data/clubData';
import { ImageWithFallback, MaskedHeading, VAULT_EASE } from './MotionPrimitives';

export function TransformationsSection() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [position, setPosition] = useState(52);
  const [dragging, setDragging] = useState(false);
  const sliderRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const activeCase = TRANSFORMATIONS[selectedIdx];

  const updatePosition = (clientX: number) => {
    if (!sliderRef.current) return;
    const rect = sliderRef.current.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(4, Math.min(96, raw)));
  };

  return (
    <section
      id="transformations"
      className="border-t border-white/10 bg-[#080808] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-xs font-medium tracking-[0.16em] text-[#C6FF00] uppercase">
              05. Progression Showcase
            </p>
            <MaskedHeading
              lines={['The Results Speak.']}
              className="font-display text-5xl font-extrabold tracking-[0.01em] text-white uppercase leading-[0.94] sm:text-6xl lg:text-7xl"
            />
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#A0A0A0]">
            Drag the comparison slider to preview how baseline conditioning
            contrasts against peak training phase intensity. Illustrative demo
            showcase only.
          </p>
        </div>

        {/* Case Switcher Tabs */}
        <div className="mb-8 flex flex-wrap items-center gap-2">
          {TRANSFORMATIONS.map((item, idx) => {
            const active = idx === selectedIdx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSelectedIdx(idx);
                  setPosition(52);
                }}
                className={`px-4 py-2.5 text-xs font-semibold tracking-[0.08em] uppercase whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-[#C6FF00] text-[#080808]'
                    : 'border border-white/15 bg-[#151515] text-[#A0A0A0] hover:border-white/40 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Comparison Slider + Editorial Breakdown */}
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div
              ref={sliderRef}
              onPointerDown={(e) => {
                setDragging(true);
                updatePosition(e.clientX);
                (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
              }}
              onPointerMove={(e) => {
                if (!dragging) return;
                updatePosition(e.clientX);
              }}
              onPointerUp={() => setDragging(false)}
              onPointerCancel={() => setDragging(false)}
              className="relative aspect-[16/10] w-full select-none overflow-hidden border border-white/15 bg-[#151515] touch-none"
              data-cursor="hover"
            >
              {/* AFTER Layer (full width peak high-contrast graded) */}
              <ImageWithFallback
                src={activeCase.image}
                alt={`${activeCase.focus} — peak phase illustrative showcase`}
                style={{ objectPosition: activeCase.objectPosition }}
                className="pointer-events-none h-full w-full object-cover contrast-[1.14] saturate-[1.08]"
              />

              {/* Subtle lime grade wash on right side edge */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-transparent to-[#C6FF00]/10"
              />

              {/* BEFORE Layer (clipped muted baseline monochrome) */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
              >
                <ImageWithFallback
                  src={activeCase.image}
                  alt={`${activeCase.focus} — baseline phase illustrative showcase`}
                  style={{ objectPosition: activeCase.objectPosition }}
                  className="h-full w-full object-cover grayscale brightness-[0.68] contrast-[0.88] blur-[0.6px]"
                />
              </div>

              {/* Clean edge labels */}
              <div className="pointer-events-none absolute left-4 top-4 z-10 border border-white/20 bg-[#080808]/75 px-3 py-1.5 text-[11px] font-semibold tracking-[0.12em] text-white uppercase backdrop-blur-sm">
                Baseline Phase
              </div>
              <div className="pointer-events-none absolute right-4 top-4 z-10 border border-[#C6FF00]/45 bg-[#080808]/80 px-3 py-1.5 text-[11px] font-semibold tracking-[0.12em] text-[#C6FF00] uppercase backdrop-blur-sm">
                Peak Phase
              </div>

              {/* Divider handle */}
              <div
                className="pointer-events-none absolute inset-y-0 z-20 w-[2px] bg-[#C6FF00]"
                style={{ left: `${position}%` }}
              >
                <div className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#080808] bg-[#C6FF00] text-[#080808] shadow-xl">
                  <MoveHorizontal className="h-5 w-5" />
                </div>
              </div>

              {/* Accessible invisible keyboard slider */}
              <input
                type="range"
                min={4}
                max={96}
                value={Math.round(position)}
                onChange={(e) => setPosition(Number(e.target.value))}
                aria-label="Comparison slider between baseline phase and peak phase"
                className="absolute inset-0 z-30 h-full w-full opacity-0"
              />
            </div>

            <div className="mt-3 flex items-center justify-between text-xs text-[#A0A0A0]">
              <span>{activeCase.note}</span>
              <span className="font-mono-tabular text-white/80">
                {Math.round(position)}% / {100 - Math.round(position)}%
              </span>
            </div>
          </div>

          {/* Right: Editorial Program Structure Summary */}
          <motion.div
            key={activeCase.id}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.38, ease: VAULT_EASE }}
            className="flex flex-col justify-between border border-white/10 bg-[#151515] p-6 sm:p-8 lg:col-span-4"
          >
            <div>
              <p className="text-xs font-medium tracking-[0.14em] text-[#C6FF00] uppercase">
                {activeCase.timeframe}
              </p>
              <h3 className="font-display mt-2 text-3xl font-extrabold tracking-[0.02em] text-white uppercase sm:text-4xl">
                {activeCase.focus}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#CCCCCC]">
                {activeCase.summary}
              </p>

              <div className="mt-8 divide-y divide-white/10 border-y border-white/10">
                {activeCase.highlights.map((h) => (
                  <div
                    key={h.label}
                    className="flex items-center justify-between py-4 text-sm"
                  >
                    <span className="text-[#A0A0A0]">{h.label}</span>
                    <span className="font-semibold text-white">{h.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-8 text-xs leading-relaxed text-[#A0A0A0]">
              Demo note: This interactive slider demonstrates website
              transformation-card UI capability using tonal lighting comparison.
              Real client sites replace this with verified consented member
              photography.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
