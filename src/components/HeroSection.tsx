import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { GYM_IMAGES } from '../data/clubData';
import { ImageWithFallback, MagneticButton, VAULT_EASE } from './MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

export function HeroSection({
  ready,
  onExploreMemberships,
  onDiscoverGym,
}: {
  ready: boolean;
  onExploreMemberships: () => void;
  onDiscoverGym: () => void;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion || !sectionRef.current || !bgRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(bgRef.current, {
        yPercent: 14,
        scale: 1.09,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [shouldReduceMotion]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-[#080808] pt-24"
    >
      {/* Full-bleed parallax hero photography */}
      <div
        ref={bgRef}
        className="pointer-events-none absolute inset-0 will-change-transform"
      >
        <motion.div
          initial={shouldReduceMotion ? false : { scale: 1.12, opacity: 0.7 }}
          animate={ready ? { scale: 1.02, opacity: 1 } : undefined}
          transition={{ duration: 1.4, ease: VAULT_EASE }}
          className="h-full w-full"
        >
          <ImageWithFallback
            src={GYM_IMAGES.heroAthlete}
            alt="Athlete lifting a heavy matte black barbell in IronVault Fitness dark concrete gym"
            loading="eager"
            className="h-full w-full object-cover object-[72%_28%] sm:object-[68%_30%]"
          />
        </motion.div>
      </div>

      {/* Measured contrast scrims */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#080808]/95 via-[#080808]/68 to-[#080808]/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/25 to-[#080808]/45"
      />

      {/* Main editorial hero content */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pb-16 sm:px-8 sm:pb-20 lg:px-12 lg:pb-24">
        <div className="max-w-3xl">
          {/* Quiet unboxed kicker metadata */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.65, delay: 0.08, ease: VAULT_EASE }}
            className="mb-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium tracking-[0.14em] text-[#A0A0A0] uppercase"
          >
            <span className="text-[#C6FF00]">Build Your Limits</span>
            <span aria-hidden="true">·</span>
            <span>Founding Intake Open</span>
            <span aria-hidden="true">·</span>
            <span>Demo Showcase</span>
          </motion.div>

          {/* Dominant display headline */}
          <h1 className="font-display text-[clamp(3.6rem,10.5vw,8.75rem)] font-extrabold leading-[0.9] tracking-[0.01em] text-white uppercase text-balance">
            <span className="block overflow-hidden pb-1">
              <motion.span
                className="block"
                initial={shouldReduceMotion ? false : { y: '108%' }}
                animate={ready ? { y: '0%' } : undefined}
                transition={{ duration: 0.85, delay: 0.14, ease: VAULT_EASE }}
              >
                Your Body.
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-1">
              <motion.span
                className="block text-[#C6FF00]"
                initial={shouldReduceMotion ? false : { y: '108%' }}
                animate={ready ? { y: '0%' } : undefined}
                transition={{ duration: 0.85, delay: 0.24, ease: VAULT_EASE }}
              >
                Your Rules.
              </motion.span>
            </span>
          </h1>

          {/* Supporting copy */}
          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.72, delay: 0.36, ease: VAULT_EASE }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#E0E0E0] sm:text-lg"
          >
            Train harder. Move stronger. Become unstoppable. Private calibrated
            strength floors, elite coaching, and recovery suites engineered for
            relentless consistency.
          </motion.p>

          {/* CTA cluster */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.72, delay: 0.46, ease: VAULT_EASE }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              onClick={onExploreMemberships}
              className="group inline-flex min-h-[52px] items-center gap-3 bg-[#C6FF00] px-7 py-3.5 text-xs font-bold tracking-[0.12em] text-[#080808] uppercase whitespace-nowrap transition-colors hover:bg-[#D8FF4A] sm:text-sm"
            >
              <span>Explore Memberships</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </MagneticButton>

            <MagneticButton
              onClick={onDiscoverGym}
              className="inline-flex min-h-[52px] items-center gap-2 border border-white/25 bg-[#080808]/45 px-7 py-3.5 text-xs font-semibold tracking-[0.12em] text-white uppercase whitespace-nowrap backdrop-blur-sm transition-colors hover:border-white hover:bg-white/10 sm:text-sm"
            >
              <span>Discover the Gym</span>
            </MagneticButton>
          </motion.div>
        </div>

        {/* Bottom editorial strip + animated scroll indicator */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={ready ? { opacity: 1 } : undefined}
          transition={{ duration: 0.7, delay: 0.65 }}
          className="mt-14 flex items-end justify-between border-t border-white/12 pt-5 text-xs text-[#A0A0A0]"
        >
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="text-white/90">Break Your Records</span>
            <span aria-hidden="true">/</span>
            <span>Bengaluru Concept Club</span>
            <span aria-hidden="true" className="hidden sm:inline">/</span>
            <span className="hidden sm:inline">By Axentra Technologies</span>
          </div>

          <a
            href="#about"
            aria-label="Scroll to IronVault introduction"
            className="group flex items-center gap-2.5 text-[11px] font-medium tracking-[0.16em] text-white/80 uppercase transition-colors hover:text-[#C6FF00]"
          >
            <span className="hidden sm:inline">Scroll</span>
            <motion.span
              animate={shouldReduceMotion ? undefined : { y: [0, 5, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="flex h-8 w-8 items-center justify-center border border-white/20 group-hover:border-[#C6FF00]"
            >
              <ArrowDown className="h-3.5 w-3.5" />
            </motion.span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
