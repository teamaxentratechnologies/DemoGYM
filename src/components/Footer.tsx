import { ArrowUp, Instagram, Linkedin, Youtube } from 'lucide-react';
import { CONTACT_INFO, NAV_LINKS, PROGRAMS } from '../data/clubData';
import { MagneticButton } from './MotionPrimitives';

export function Footer({
  onSocialNotice,
}: {
  onSocialNotice: (msg: string) => void;
}) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/10 bg-[#080808] text-white">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              className="font-display text-3xl font-extrabold tracking-[0.14em] text-white uppercase transition-colors hover:text-[#C6FF00]"
            >
              IRONVAULT FITNESS
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#A0A0A0]">
              Build Your Limits. Break Your Records. A premium luxury fitness
              club website demonstration crafted by{' '}
              <span className="text-white">Axentra Technologies</span>.
            </p>
            <div className="mt-6 flex items-center gap-2.5">
              {[
                { name: 'Instagram', Icon: Instagram },
                { name: 'LinkedIn', Icon: Linkedin },
                { name: 'YouTube', Icon: Youtube },
              ].map(({ name, Icon }) => (
                <button
                  key={name}
                  type="button"
                  onClick={() =>
                    onSocialNotice(`Demo social link: IronVault ${name}`)
                  }
                  aria-label={`IronVault ${name} demo link`}
                  className="flex h-10 w-10 items-center justify-center border border-white/15 text-[#A0A0A0] transition-colors hover:border-[#C6FF00] hover:text-[#C6FF00]"
                >
                  <Icon className="h-4 w-4" />
                </button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="font-display text-sm font-bold tracking-[0.16em] text-white uppercase">
              Navigation
            </h4>
            <ul className="mt-5 space-y-2.5 text-sm text-[#A0A0A0]">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-[#C6FF00]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div className="lg:col-span-3">
            <h4 className="font-display text-sm font-bold tracking-[0.16em] text-white uppercase">
              Programs
            </h4>
            <ul className="mt-5 space-y-2.5 text-sm text-[#A0A0A0]">
              {PROGRAMS.map((program) => (
                <li key={program.id}>
                  <a
                    href="#programs"
                    className="transition-colors hover:text-[#C6FF00]"
                  >
                    {program.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + Back to top */}
          <div className="flex flex-col justify-between lg:col-span-3">
            <div>
              <h4 className="font-display text-sm font-bold tracking-[0.16em] text-white uppercase">
                Contact (Demo)
              </h4>
              <div className="mt-5 space-y-2 text-sm text-[#A0A0A0]">
                <p>{CONTACT_INFO.addressLine1}</p>
                <p>{CONTACT_INFO.addressLine2}</p>
                <p className="font-mono-tabular pt-1 text-white/90">
                  {CONTACT_INFO.phone}
                </p>
                <p className="text-white/90">{CONTACT_INFO.email}</p>
              </div>
            </div>

            <div className="mt-8 lg:mt-0 lg:self-end">
              <MagneticButton
                onClick={scrollToTop}
                ariaLabel="Back to top"
                className="group inline-flex items-center gap-2.5 border border-white/20 bg-[#151515] px-5 py-3 text-xs font-semibold tracking-[0.12em] text-white uppercase transition-colors hover:border-[#C6FF00] hover:bg-[#C6FF00] hover:text-[#080808]"
              >
                <span>Back to Top</span>
                <ArrowUp className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
              </MagneticButton>
            </div>
          </div>
        </div>

        {/* Bottom quiet copyright bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-8 text-xs text-[#A0A0A0] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} IronVault Fitness (Demo Concept).
            Designed &amp; developed by Axentra Technologies.
          </p>
          <p>Illustrative content, demo pricing &amp; fictional member reviews.</p>
        </div>
      </div>
    </footer>
  );
}
