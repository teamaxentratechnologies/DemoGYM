import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { GYM_IMAGES } from '../data/clubData';
import {
  ImageWithFallback,
  MagneticButton,
  MaskedHeading,
  VAULT_EASE,
} from './MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

export function CtaSection({ onStartJourney }: { onStartJourney: () => void }) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion || !sectionRef.current || !bgRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bgRef.current,
        { scale: 1.0 },
        {
          scale: 1.12,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [shouldReduceMotion]);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[72vh] w-full items-center overflow-hidden border-t border-white/10 bg-[#080808] py-24 sm:py-32"
    >
      <div
        ref={bgRef}
        className="pointer-events-none absolute inset-0 will-change-transform"
      >
        <ImageWithFallback
          src={GYM_IMAGES.chalkBarbell}
          alt="Athlete chalking hands over an Olympic barbell inside IronVault Fitness"
          className="h-full w-full object-cover object-center"
        />
      </div>

      {/* Measured contrast scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/95 via-[#080808]/68 to-[#080808]/80"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 text-center sm:px-8 lg:px-12">
        <p className="mb-4 text-xs font-medium tracking-[0.2em] text-[#C6FF00] uppercase">
          Take the First Step
        </p>

        <MaskedHeading
          lines={['Your Strongest Version', 'Starts Here.']}
          className="font-display mx-auto max-w-4xl text-[clamp(3rem,7.5vw,6.5rem)] font-extrabold leading-[0.92] tracking-[0.01em] text-white uppercase text-balance"
          as="h2"
        />

        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.2, ease: VAULT_EASE }}
          className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-[#E0E0E0] sm:text-lg"
        >
          Stop waiting for the perfect moment. Start building yourself today.
        </motion.p>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.3, ease: VAULT_EASE }}
          className="mt-10"
        >
          <MagneticButton
            onClick={onStartJourney}
            className="group inline-flex min-h-[56px] items-center gap-3 bg-[#C6FF00] px-9 py-4 text-sm font-bold tracking-[0.14em] text-[#080808] uppercase transition-colors hover:bg-[#D8FF4A]"
          >
            <span>Start Your Journey</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  );
}
