import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { FACILITIES } from '../data/clubData';
import { ImageWithFallback, MaskedHeading, VAULT_EASE } from './MotionPrimitives';

export function FacilitiesSection() {
  const [activeId, setActiveId] = useState(FACILITIES[0].id);
  const shouldReduceMotion = useReducedMotion();
  const activeFacility = FACILITIES.find((f) => f.id === activeId) ?? FACILITIES[0];

  return (
    <section
      id="facilities"
      className="border-t border-white/10 bg-[#080808] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-xs font-medium tracking-[0.16em] text-[#C6FF00] uppercase">
              03. Spaces & Architecture
            </p>
            <MaskedHeading
              lines={['Built for Performance.']}
              className="font-display text-5xl font-extrabold tracking-[0.01em] text-white uppercase leading-[0.94] sm:text-6xl lg:text-7xl"
            />
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#A0A0A0]">
            Explore every zone inside the IronVault blueprint—designed for clean
            sightlines, acoustics, and uninterrupted training flow.
          </p>
        </div>

        {/* Interactive Split Architectural Showcase */}
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: Interactive numbered facility list */}
          <div className="flex flex-col divide-y divide-white/10 border-y border-white/10 lg:col-span-5">
            {FACILITIES.map((facility) => {
              const isActive = facility.id === activeId;
              return (
                <button
                  key={facility.id}
                  type="button"
                  onClick={() => setActiveId(facility.id)}
                  onMouseEnter={() => {
                    if (window.matchMedia('(pointer: fine)').matches) {
                      setActiveId(facility.id);
                    }
                  }}
                  aria-pressed={isActive}
                  className={`group flex w-full items-center justify-between gap-4 py-5 text-left transition-colors sm:py-6 ${
                    isActive ? 'text-white' : 'text-[#A0A0A0] hover:text-white'
                  }`}
                >
                  <div className="flex items-baseline gap-4">
                    <span
                      className={`font-mono-tabular text-xs font-medium transition-colors ${
                        isActive ? 'text-[#C6FF00]' : 'text-[#A0A0A0]/70 group-hover:text-white'
                      }`}
                    >
                      {facility.index}
                    </span>
                    <div>
                      <span className="font-display block text-2xl font-bold tracking-[0.02em] uppercase sm:text-3xl">
                        {facility.name}
                      </span>
                      <span
                        className={`mt-1 block text-xs transition-colors ${
                          isActive ? 'text-[#C6FF00]' : 'text-[#A0A0A0]/75'
                        }`}
                      >
                        {facility.area} · {facility.specs[0]}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight
                    className={`h-5 w-5 shrink-0 transition-all duration-300 ${
                      isActive
                        ? 'translate-x-0 text-[#C6FF00]'
                        : '-translate-x-1 opacity-40 group-hover:translate-x-0 group-hover:opacity-100'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right: Animated editorial preview frame */}
          <div className="flex flex-col lg:col-span-7">
            <div className="relative aspect-[16/10] w-full flex-1 overflow-hidden border border-white/10 bg-[#151515] lg:aspect-auto lg:min-h-[480px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeFacility.id}
                  initial={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0.25, scale: 1.05 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0.2, scale: 0.99 }}
                  transition={{ duration: 0.5, ease: VAULT_EASE }}
                  className="absolute inset-0"
                >
                  <ImageWithFallback
                    src={activeFacility.image}
                    alt={`${activeFacility.name} at IronVault Fitness`}
                    style={{ objectPosition: activeFacility.objectPosition }}
                    className={`h-full w-full object-cover ${activeFacility.filter ?? ''}`}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#080808]/92 via-[#080808]/25 to-transparent"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Editorial caption over scrim */}
              <div className="absolute inset-x-0 bottom-0 z-10 p-6 sm:p-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeFacility.id}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.3, ease: VAULT_EASE }}
                  >
                    <div className="mb-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#C6FF00]">
                      <span className="font-mono-tabular">Zone {activeFacility.index}</span>
                      <span aria-hidden="true" className="text-white/40">
                        ·
                      </span>
                      <span className="text-white/85">{activeFacility.area}</span>
                    </div>
                    <h3 className="font-display text-3xl font-extrabold tracking-[0.02em] text-white uppercase sm:text-4xl">
                      {activeFacility.tagline}
                    </h3>
                    <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#D0D0D0]">
                      {activeFacility.description}
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-white/15 pt-3.5 text-xs font-medium tracking-[0.06em] text-white/90">
                      {activeFacility.specs.map((spec, idx) => (
                        <span key={spec} className="flex items-center gap-3">
                          {idx > 0 && (
                            <span aria-hidden="true" className="text-[#C6FF00]">
                              /
                            </span>
                          )}
                          <span>{spec}</span>
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
