import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { MEMBERSHIP_TIERS } from '../data/clubData';
import { MagneticButton, MaskedHeading, VAULT_EASE } from './MotionPrimitives';

export function MembershipSection({
  onChoosePlan,
}: {
  onChoosePlan: (planName: string) => void;
}) {
  const [billing, setBilling] = useState<'monthly' | 'annual'>('monthly');
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="membership"
      className="border-t border-white/10 bg-[#0D0D0D] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header + billing segmented toggle */}
        <div className="mb-14 flex flex-col justify-between gap-8 border-b border-white/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-xs font-medium tracking-[0.16em] text-[#C6FF00] uppercase">
              06. Membership Access
            </p>
            <MaskedHeading
              lines={['Choose Your Commitment.']}
              className="font-display text-5xl font-extrabold tracking-[0.01em] text-white uppercase leading-[0.94] sm:text-6xl lg:text-7xl"
            />
          </div>

          <div className="flex flex-col items-start gap-2 md:items-end">
            <div
              className="inline-flex border border-white/15 bg-[#151515] p-1"
              role="group"
              aria-label="Billing frequency toggle"
            >
              <button
                type="button"
                onClick={() => setBilling('monthly')}
                className={`px-5 py-2 text-xs font-semibold tracking-[0.1em] uppercase transition-colors ${
                  billing === 'monthly'
                    ? 'bg-[#C6FF00] text-[#080808]'
                    : 'text-[#A0A0A0] hover:text-white'
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setBilling('annual')}
                className={`px-5 py-2 text-xs font-semibold tracking-[0.1em] uppercase transition-colors ${
                  billing === 'annual'
                    ? 'bg-[#C6FF00] text-[#080808]'
                    : 'text-[#A0A0A0] hover:text-white'
                }`}
              >
                Annual (Save 15%)
              </button>
            </div>
            <p className="text-xs text-[#A0A0A0]">
              Illustrative demo pricing · Taxes not included
            </p>
          </div>
        </div>

        {/* 3 Membership Cards */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch">
          {MEMBERSHIP_TIERS.map((tier, idx) => {
            const displayPrice =
              billing === 'monthly' ? tier.monthlyPrice : tier.annualMonthlyPrice;
            const isPro = Boolean(tier.recommended);

            return (
              <motion.div
                key={tier.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: idx * 0.1, ease: VAULT_EASE }}
                className={`relative flex flex-col justify-between border p-8 transition-all duration-300 sm:p-10 ${
                  isPro
                    ? 'border-[#C6FF00] bg-[#171717] shadow-[0_24px_60px_-24px_rgba(198,255,0,0.2)] lg:-mt-4 lg:mb-0 lg:py-12'
                    : 'border-white/12 bg-[#121212] hover:border-white/30'
                }`}
              >
                {isPro && (
                  <div className="absolute inset-x-0 top-0 h-[3px] bg-[#C6FF00]" />
                )}

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3
                      className={`font-display text-3xl font-extrabold tracking-[0.06em] uppercase ${
                        isPro ? 'text-[#C6FF00]' : 'text-white'
                      }`}
                    >
                      {tier.name}
                    </h3>
                    {isPro && (
                      <span className="text-[11px] font-bold tracking-[0.14em] text-[#C6FF00] uppercase">
                        Recommended
                      </span>
                    )}
                  </div>

                  <p className="mt-3 min-h-[40px] text-sm leading-relaxed text-[#A0A0A0]">
                    {tier.subtitle}
                  </p>

                  <div className="mt-8 flex items-baseline gap-2 border-y border-white/10 py-6">
                    <span className="font-display text-5xl font-extrabold tracking-tight text-white tabular-nums sm:text-6xl">
                      ₹{displayPrice.toLocaleString('en-IN')}
                    </span>
                    <span className="text-sm text-[#A0A0A0]">/month</span>
                  </div>

                  <ul className="mt-8 space-y-4">
                    {tier.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-3 text-sm text-white/90"
                      >
                        <Check
                          className={`h-4 w-4 shrink-0 ${
                            isPro ? 'text-[#C6FF00]' : 'text-white/60'
                          }`}
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-10 pt-2">
                  <MagneticButton
                    onClick={() => onChoosePlan(tier.name)}
                    strength={0.14}
                    className={`group flex min-h-[52px] w-full items-center justify-center gap-2.5 px-6 py-3.5 text-xs font-bold tracking-[0.12em] uppercase transition-colors ${
                      isPro
                        ? 'bg-[#C6FF00] text-[#080808] hover:bg-[#D8FF4A]'
                        : 'border border-white/25 bg-transparent text-white hover:border-[#C6FF00] hover:bg-[#C6FF00] hover:text-[#080808]'
                    }`}
                  >
                    <span>{tier.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </MagneticButton>
                </div>
              </motion.div>
            );
          })}
        </div>

        <p className="mt-8 text-center text-xs text-[#A0A0A0]">
          Note: All membership tiers and ₹ rates shown above are illustrative
          demo prices created by Axentra Technologies for demonstration
          purposes.
        </p>
      </div>
    </section>
  );
}
