import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check, X } from 'lucide-react';
import { PROGRAMS, type ProgramItem } from '../data/clubData';
import { ImageWithFallback, MaskedHeading, VAULT_EASE } from './MotionPrimitives';

export function ProgramsSection({
  onSelectProgramForEnquiry,
}: {
  onSelectProgramForEnquiry: (programTitle: string) => void;
}) {
  const [activeProgram, setActiveProgram] = useState<ProgramItem | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProgram(null);
    };
    if (activeProgram) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeProgram]);

  return (
    <section
      id="programs"
      className="border-t border-white/10 bg-[#0D0D0D] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-xs font-medium tracking-[0.16em] text-[#C6FF00] uppercase">
              02. Training Disciplines
            </p>
            <MaskedHeading
              lines={['Find Your Strength.']}
              className="font-display text-5xl font-extrabold tracking-[0.01em] text-white uppercase leading-[0.94] sm:text-6xl lg:text-7xl"
            />
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#A0A0A0]">
            Six structured training tracks engineered for measurable force,
            lean composition, and cardiovascular durability. Select any track to
            review its blueprint.
          </p>
        </div>

        {/* Asymmetrical Editorial Bento Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
          {PROGRAMS.map((program, idx) => (
            <motion.article
              key={program.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.68,
                delay: (idx % 2) * 0.1,
                ease: VAULT_EASE,
              }}
              className={`group relative overflow-hidden border border-white/10 bg-[#151515] ${program.colSpan}`}
            >
              <button
                type="button"
                onClick={() => setActiveProgram(program)}
                className="relative flex h-full min-h-[340px] w-full flex-col justify-between text-left sm:min-h-[390px]"
              >
                {/* Background image with smooth zoom on hover */}
                <div className="absolute inset-0 overflow-hidden bg-[#151515]">
                  <ImageWithFallback
                    src={program.image}
                    alt={`${program.title} training at IronVault Fitness`}
                    style={{ objectPosition: program.objectPosition }}
                    className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${
                      program.imageFilter ?? ''
                    }`}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#080808]/95 via-[#080808]/60 to-[#080808]/25 transition-opacity duration-300 group-hover:from-[#080808]/98"
                  />
                </div>

                {/* Top quiet unboxed metadata */}
                <div className="relative z-10 flex w-full items-center justify-between p-6 sm:p-8">
                  <span className="font-mono-tabular text-xs font-medium tracking-[0.14em] text-[#C6FF00]">
                    {program.index}
                  </span>
                  <div className="flex items-center gap-2 text-xs text-white/80">
                    <span>{program.duration}</span>
                    <span aria-hidden="true" className="text-white/40">
                      ·
                    </span>
                    <span>{program.level}</span>
                  </div>
                </div>

                {/* Bottom content block */}
                <div className="relative z-10 w-full p-6 sm:p-8">
                  <h3 className="font-display text-3xl font-extrabold tracking-[0.02em] text-white uppercase leading-[0.95] transition-colors group-hover:text-[#C6FF00] sm:text-4xl">
                    {program.title}
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-[#D0D0D0]">
                    {program.shortDescription}
                  </p>
                  <div className="mt-6 flex items-center justify-between border-t border-white/15 pt-4">
                    <span className="text-xs font-semibold tracking-[0.12em] text-white uppercase transition-colors group-hover:text-[#C6FF00]">
                      Explore Program
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center border border-white/20 text-white transition-all duration-300 group-hover:border-[#C6FF00] group-hover:bg-[#C6FF00] group-hover:text-[#080808]">
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </div>
              </button>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Interactive Program Detail Modal */}
      <AnimatePresence>
        {activeProgram && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-[#080808]/85 p-4 backdrop-blur-sm sm:p-6"
            onClick={() => setActiveProgram(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="program-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.34, ease: VAULT_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid w-full max-w-4xl grid-cols-1 overflow-hidden border border-white/15 bg-[#121212] md:grid-cols-12"
            >
              <button
                type="button"
                onClick={() => setActiveProgram(null)}
                aria-label="Close program details"
                className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center border border-white/20 bg-[#080808]/80 text-white transition-colors hover:border-[#C6FF00] hover:text-[#C6FF00]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative aspect-[16/10] bg-[#151515] md:col-span-5 md:aspect-auto md:min-h-[420px]">
                <ImageWithFallback
                  src={activeProgram.image}
                  alt={activeProgram.title}
                  style={{ objectPosition: activeProgram.objectPosition }}
                  className={`h-full w-full object-cover ${activeProgram.imageFilter ?? ''}`}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-[#121212]/40"
                />
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-7 md:p-10">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#A0A0A0]">
                    <span className="font-mono-tabular text-[#C6FF00]">
                      Track {activeProgram.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{activeProgram.duration}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeProgram.level}</span>
                  </div>

                  <h3
                    id="program-modal-title"
                    className="font-display mt-3 text-4xl font-extrabold tracking-[0.02em] text-white uppercase sm:text-5xl"
                  >
                    {activeProgram.title}
                  </h3>

                  <p className="mt-4 text-sm leading-relaxed text-[#CCCCCC]">
                    {activeProgram.fullDescription}
                  </p>

                  <div className="mt-6 space-y-3 border-t border-white/10 pt-5">
                    <p className="text-xs font-semibold tracking-[0.12em] text-[#A0A0A0] uppercase">
                      Program Focus
                    </p>
                    {activeProgram.highlights.map((item) => (
                      <div key={item} className="flex items-start gap-3 text-sm text-white/90">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C6FF00]" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      const title = activeProgram.title;
                      setActiveProgram(null);
                      onSelectProgramForEnquiry(title);
                    }}
                    className="inline-flex min-h-[48px] items-center gap-2.5 bg-[#C6FF00] px-6 py-3 text-xs font-bold tracking-[0.1em] text-[#080808] uppercase transition-colors hover:bg-[#D8FF4A]"
                  >
                    <span>Enquire About This Track</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveProgram(null)}
                    className="inline-flex min-h-[48px] items-center border border-white/20 px-5 py-3 text-xs font-medium tracking-[0.08em] text-white uppercase transition-colors hover:border-white"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
