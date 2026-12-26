import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/clubData';
import { MagneticButton, VAULT_EASE } from './MotionPrimitives';

export function Navbar({ onJoinClick }: { onJoinClick: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHash, setActiveHash] = useState('#home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);

      const scrollPos = window.scrollY + 180;
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const id = NAV_LINKS[i].href.replace('#', '');
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveHash(NAV_LINKS[i].href);
          break;
        }
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleLinkClick = (href: string) => {
    setMenuOpen(false);
    setActiveHash(href);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-white/10 bg-[#080808]/92 py-3.5 backdrop-blur-md'
            : 'border-b border-transparent bg-gradient-to-b from-[#080808]/80 to-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
          {/* Zone 1: Single-line clean brand wordmark */}
          <a
            href="#home"
            onClick={() => handleLinkClick('#home')}
            className="font-display text-2xl font-extrabold tracking-[0.14em] text-white whitespace-nowrap shrink-0 transition-colors hover:text-[#C6FF00]"
          >
            IRONVAULT
          </a>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-6 lg:flex xl:gap-8"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeHash === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => handleLinkClick(link.href)}
                  className={`group relative py-1 text-[13px] font-medium tracking-[0.06em] whitespace-nowrap shrink-0 transition-colors ${
                    isActive ? 'text-white' : 'text-[#A0A0A0] hover:text-white'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute inset-x-0 bottom-0 h-[1.5px] bg-[#C6FF00] transition-transform duration-300 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action + mobile hamburger */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden lg:block">
              <MagneticButton
                onClick={onJoinClick}
                className="group inline-flex items-center gap-2 bg-[#C6FF00] px-5 py-2.5 text-xs font-bold tracking-[0.08em] text-[#080808] uppercase whitespace-nowrap shrink-0 transition-colors hover:bg-[#D8FF4A]"
              >
                <span>Join the Club</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </MagneticButton>
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              className="inline-flex h-11 w-11 items-center justify-center border border-white/15 bg-[#151515]/80 text-white transition-colors hover:border-[#C6FF00] hover:text-[#C6FF00] lg:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen animated navigation drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.42, ease: VAULT_EASE }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#080808] px-6 pb-10 pt-24 lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            <nav className="flex flex-col divide-y divide-white/10 border-y border-white/10">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + idx * 0.04, duration: 0.38, ease: VAULT_EASE }}
                  onClick={() => handleLinkClick(link.href)}
                  className="font-display flex items-center justify-between py-4 text-3xl font-bold tracking-[0.06em] text-white uppercase transition-colors hover:text-[#C6FF00]"
                >
                  <span>{link.label}</span>
                  <span className="font-mono-tabular text-xs font-normal tracking-widest text-[#A0A0A0]">
                    0{idx + 1}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="space-y-4">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onJoinClick();
                }}
                className="flex w-full items-center justify-center gap-2 bg-[#C6FF00] px-6 py-4 text-sm font-bold tracking-[0.1em] text-[#080808] uppercase transition-colors hover:bg-[#D8FF4A]"
              >
                <span>Join the Club</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <p className="text-center text-xs text-[#A0A0A0]">
                IronVault Fitness · Demo by Axentra Technologies
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
