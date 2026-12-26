import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Instagram, Linkedin, Mail, Plus, Minus } from 'lucide-react';
import { TRAINERS } from '../data/clubData';
import { ImageWithFallback, MaskedHeading, VAULT_EASE } from './MotionPrimitives';

export function TrainersSection({
  onSocialNotice,
}: {
  onSocialNotice: (msg: string) => void;
}) {
  const [expandedId, setExpandedId] = useState<string | null>(TRAINERS[0].id);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="trainers"
      className="border-t border-white/10 bg-[#0D0D0D] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-xs font-medium tracking-[0.16em] text-[#C6FF00] uppercase">
              04. Coaching Roster
            </p>
            <MaskedHeading
              lines={['Train With the Best.']}
              className="font-display text-5xl font-extrabold tracking-[0.01em] text-white uppercase leading-[0.94] sm:text-6xl lg:text-7xl"
            />
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#A0A0A0]">
            Meet our illustrative coaching leadership team. Every track is led
            by certified specialists committed to safe biomechanics and durable
            results.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TRAINERS.map((trainer, idx) => {
            const isExpanded = expandedId === trainer.id;
            return (
              <motion.article
                key={trainer.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.65, delay: idx * 0.08, ease: VAULT_EASE }}
                className="group flex flex-col justify-between overflow-hidden border border-white/10 bg-[#151515] transition-colors hover:border-white/25"
              >
                {/* Portrait or Architectural Studio Monograph Card */}
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#111111]">
                  {trainer.image ? (
                    <>
                      <ImageWithFallback
                        src={trainer.image}
                        alt={`${trainer.name} — ${trainer.role} at IronVault Fitness`}
                        className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#151515] via-transparent to-transparent"
                      />
                    </>
                  ) : (
                    <div className="vault-grid-pattern relative flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#1C1C1C] via-[#131313] to-[#0A0A0A] p-6">
                      <div className="flex items-center justify-between text-xs text-[#A0A0A0]">
                        <span className="font-mono-tabular text-[#C6FF00]">
                          0{idx + 1}
                        </span>
                        <span>Coach Profile</span>
                      </div>

                      <div className="my-auto text-center">
                        <span className="font-display block text-[7rem] font-extrabold leading-none tracking-[-0.04em] text-white/90 transition-all duration-500 group-hover:scale-105 group-hover:text-[#C6FF00]">
                          {trainer.initials}
                        </span>
                        <span className="mt-3 block h-[1px] w-12 mx-auto bg-[#C6FF00]/60 transition-all duration-300 group-hover:w-20" />
                      </div>

                      <div className="flex items-center justify-between border-t border-white/10 pt-4 text-[11px] tracking-[0.1em] text-[#A0A0A0] uppercase">
                        <span>{trainer.experience}</span>
                        <span className="text-white/70">IronVault</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Details */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-display text-2xl font-extrabold tracking-[0.02em] text-white uppercase">
                          {trainer.name}
                        </h3>
                        <p className="mt-0.5 text-xs font-medium tracking-[0.08em] text-[#C6FF00] uppercase">
                          {trainer.role}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedId(isExpanded ? null : trainer.id)
                        }
                        aria-expanded={isExpanded}
                        aria-label={
                          isExpanded
                            ? `Collapse details for ${trainer.name}`
                            : `Expand details for ${trainer.name}`
                        }
                        className="flex h-9 w-9 shrink-0 items-center justify-center border border-white/15 text-white transition-colors hover:border-[#C6FF00] hover:text-[#C6FF00]"
                      >
                        {isExpanded ? (
                          <Minus className="h-3.5 w-3.5" />
                        ) : (
                          <Plus className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>

                    <p className="mt-2.5 text-xs text-[#A0A0A0]">
                      {trainer.experience} · {trainer.specialization}
                    </p>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: VAULT_EASE }}
                          className="overflow-hidden"
                        >
                          <p className="mt-4 border-t border-white/10 pt-4 text-xs leading-relaxed text-[#CCCCCC]">
                            {trainer.bio}
                          </p>
                          <p className="mt-3 text-[11px] text-[#A0A0A0]">
                            {trainer.credentials.join(' · ')}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Social links */}
                  <div className="mt-6 flex items-center gap-2 border-t border-white/10 pt-4">
                    <button
                      type="button"
                      onClick={() =>
                        onSocialNotice(
                          `Demo profile: Instagram link for ${trainer.name}`
                        )
                      }
                      aria-label={`${trainer.name} Instagram demo link`}
                      className="flex h-9 w-9 items-center justify-center border border-white/12 text-[#A0A0A0] transition-colors hover:border-[#C6FF00] hover:text-[#C6FF00]"
                    >
                      <Instagram className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onSocialNotice(
                          `Demo profile: LinkedIn link for ${trainer.name}`
                        )
                      }
                      aria-label={`${trainer.name} LinkedIn demo link`}
                      className="flex h-9 w-9 items-center justify-center border border-white/12 text-[#A0A0A0] transition-colors hover:border-[#C6FF00] hover:text-[#C6FF00]"
                    >
                      <Linkedin className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onSocialNotice(
                          `Demo contact: Coaching enquiry opens below for ${trainer.name}`
                        )
                      }
                      aria-label={`Contact ${trainer.name}`}
                      className="flex h-9 w-9 items-center justify-center border border-white/12 text-[#A0A0A0] transition-colors hover:border-[#C6FF00] hover:text-[#C6FF00]"
                    >
                      <Mail className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
