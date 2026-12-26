import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { CLUB_STATS, GYM_IMAGES } from '../data/clubData';
import {
  AnimatedCounter,
  ClipReveal,
  ImageWithFallback,
  KineticMarquee,
  MaskedHeading,
  VAULT_EASE,
} from './MotionPrimitives';

export function IntroSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div id="about" className="bg-[#080808]">
      <KineticMarquee
        items={[
          'Strength Training',
          'Athletic Conditioning',
          'Precision Coaching',
          'Recovery Suites',
          'IronVault Standard',
        ]}
      />

      <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-32">
        {/* Asymmetrical 2-column editorial split */}
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Typography + editorial ethos */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="mb-4 text-xs font-medium tracking-[0.16em] text-[#C6FF00] uppercase">
                01. About IronVault
              </p>
              <MaskedHeading
                lines={['More Than a Gym.', 'A Movement.']}
                className="font-display text-[clamp(2.65rem,5.2vw,4.75rem)] font-extrabold leading-[0.94] tracking-[0.01em] text-white uppercase text-balance"
                as="h2"
              />

              <motion.p
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.7, delay: 0.16, ease: VAULT_EASE }}
                className="mt-7 max-w-md text-base leading-relaxed text-[#A0A0A0]"
              >
                At IronVault Fitness, we believe strength is built through
                discipline, dedication, and consistency. Experience a training
                environment designed to push your limits.
              </motion.p>

              <motion.p
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.7, delay: 0.24, ease: VAULT_EASE }}
                className="mt-4 max-w-md text-sm leading-relaxed text-[#A0A0A0]"
              >
                Raw concrete acoustics, calibrated steel plates, and quiet
                coaching authority replace flashing gimmicks—creating a room
                where focused work compounds week after week.
              </motion.p>
            </div>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: 0.3, ease: VAULT_EASE }}
              className="mt-10 flex items-center justify-between border-t border-white/12 pt-6"
            >
              <div>
                <p className="font-display text-lg font-bold tracking-[0.06em] text-white uppercase">
                  Architectural Performance Space
                </p>
                <p className="mt-1 text-xs text-[#A0A0A0]">
                  13,000+ sq ft concept blueprint · Illustrative demo
                </p>
              </div>
              <a
                href="#facilities"
                aria-label="Explore facilities"
                className="flex h-11 w-11 shrink-0 items-center justify-center border border-white/20 text-white transition-colors hover:border-[#C6FF00] hover:bg-[#C6FF00] hover:text-[#080808]"
              >
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </motion.div>
          </div>

          {/* Right column: Overlapping asymmetrical photography composition */}
          <div className="relative lg:col-span-7">
            <ClipReveal direction="up" className="relative h-full">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#151515] lg:aspect-auto lg:h-full lg:min-h-[500px]">
                <ImageWithFallback
                  src={GYM_IMAGES.strengthFloor}
                  alt="IronVault private performance gym floor with matte black squat racks and linear warm lighting"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/60 via-transparent to-transparent"
                />
              </div>
            </ClipReveal>

            {/* Secondary floating editorial crop overlapping bottom-left */}
            <ClipReveal
              direction="left"
              delay={0.2}
              className="relative z-10 -mt-12 ml-4 w-56 border border-white/15 bg-[#111111] p-2 sm:-mt-20 sm:ml-6 sm:w-64 lg:absolute lg:-bottom-10 lg:-left-10 lg:mt-0 lg:ml-0"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#151515]">
                <ImageWithFallback
                  src={GYM_IMAGES.chalkBarbell}
                  alt="Chalk-dusted hands gripping a knurled Olympic barbell"
                  className="h-full w-full object-cover object-[35%_50%]"
                />
              </div>
              <div className="flex items-center justify-between px-1.5 pb-1 pt-2.5 text-[11px] tracking-[0.08em] text-[#A0A0A0] uppercase">
                <span>Calibrated Iron</span>
                <span className="font-mono-tabular text-[#C6FF00]">20 KG</span>
              </div>
            </ClipReveal>
          </div>
        </div>

        {/* Full-width 4-column KPI stats row below the split */}
        <div className="mt-20 grid grid-cols-2 divide-y divide-white/10 border-y border-white/12 sm:grid-cols-4 sm:divide-x sm:divide-y-0 lg:mt-28">
          {CLUB_STATS.map((stat, idx) => (
            <motion.div
              key={stat.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, delay: idx * 0.08, ease: VAULT_EASE }}
              className={`py-8 sm:py-10 ${
                idx > 0 ? 'sm:pl-8' : ''
              } ${idx < CLUB_STATS.length - 1 ? 'sm:pr-6' : ''} ${
                idx % 2 === 1 ? 'pl-5 sm:pl-8' : 'pr-5 sm:pr-6'
              }`}
            >
              <p className="font-display text-4xl font-extrabold tracking-tight text-white tabular-nums sm:text-5xl lg:text-6xl">
                <AnimatedCounter
                  value={stat.value}
                  suffix={stat.suffix}
                  isRatio={stat.isRatio}
                />
              </p>
              <p className="mt-2 text-sm font-semibold tracking-[0.06em] text-[#C6FF00] uppercase">
                {stat.label}
              </p>
              <p className="mt-1 text-xs text-[#A0A0A0]">{stat.sublabel}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
