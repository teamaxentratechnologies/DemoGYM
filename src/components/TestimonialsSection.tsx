import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/clubData';
import { MaskedHeading, VAULT_EASE } from './MotionPrimitives';

export function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const goTo = (nextIndex: number, dir: number) => {
    setDirection(dir);
    setCurrent((nextIndex + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  useEffect(() => {
    if (paused || shouldReduceMotion) return;
    const id = window.setInterval(() => {
      setDirection(1);
      setCurrent((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6500);
    return () => window.clearInterval(id);
  }, [paused, shouldReduceMotion]);

  const active = TESTIMONIALS[current];

  return (
    <section
      id="testimonials"
      className="border-t border-white/10 bg-[#080808] py-20 sm:py-28 lg:py-32"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-xs font-medium tracking-[0.16em] text-[#C6FF00] uppercase">
              07. Member Voices
            </p>
            <MaskedHeading
              lines={['Trusted by Committed Athletes.']}
              className="font-display text-5xl font-extrabold tracking-[0.01em] text-white uppercase leading-[0.94] sm:text-6xl"
            />
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono-tabular mr-2 text-xs text-[#A0A0A0]">
              0{current + 1} / 0{TESTIMONIALS.length}
            </span>
            <button
              type="button"
              onClick={() => goTo(current - 1, -1)}
              aria-label="Previous testimonial"
              className="flex h-11 w-11 items-center justify-center border border-white/20 text-white transition-colors hover:border-[#C6FF00] hover:bg-[#C6FF00] hover:text-[#080808]"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => goTo(current + 1, 1)}
              aria-label="Next testimonial"
              className="flex h-11 w-11 items-center justify-center border border-white/20 text-white transition-colors hover:border-[#C6FF00] hover:bg-[#C6FF00] hover:text-[#080808]"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Animated Slider Card */}
        <div className="relative min-h-[280px] overflow-hidden border border-white/10 bg-[#121212] p-8 sm:min-h-[300px] sm:p-12 lg:p-16">
          <Quote
            aria-hidden="true"
            className="mb-6 h-8 w-8 text-[#C6FF00]/80"
            strokeWidth={1.5}
          />

          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={active.id}
              custom={direction}
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, x: direction > 0 ? 40 : -40 }
              }
              animate={{ opacity: 1, x: 0 }}
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, x: direction > 0 ? -40 : 40 }
              }
              transition={{ duration: 0.42, ease: VAULT_EASE }}
              className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end"
            >
              <blockquote className="font-display text-2xl font-bold leading-[1.15] tracking-[0.01em] text-white sm:text-3xl lg:col-span-9 lg:text-4xl">
                “{active.quote}”
              </blockquote>

              <div className="flex items-center gap-4 lg:col-span-3 lg:justify-end">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#C6FF00]/40 bg-[#1A1A1A] font-display text-lg font-extrabold text-[#C6FF00]">
                  {active.initials}
                </div>
                <div className="min-w-0">
                  <p className="truncate font-semibold text-white">
                    {active.name}
                  </p>
                  <p className="truncate text-xs text-[#C6FF00]">
                    {active.plan}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#A0A0A0]">
                    {active.role}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Progress indicator dots */}
          <div className="mt-10 flex items-center gap-2 border-t border-white/10 pt-6">
            {TESTIMONIALS.map((t, idx) => (
              <button
                key={t.id}
                type="button"
                onClick={() => goTo(idx, idx > current ? 1 : -1)}
                aria-label={`View demo review from ${t.name}`}
                className={`h-[3px] transition-all duration-300 ${
                  idx === current
                    ? 'w-12 bg-[#C6FF00]'
                    : 'w-6 bg-white/20 hover:bg-white/45'
                }`}
              />
            ))}
            <span className="ml-auto text-[11px] text-[#A0A0A0]">
              Fictional demo reviews
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
