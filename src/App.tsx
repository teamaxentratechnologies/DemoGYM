/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import {
  CustomCursor,
  Preloader,
  ScrollProgressBar,
  ToastBanner,
} from './components/MotionPrimitives';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { IntroSection } from './components/IntroSection';
import { ProgramsSection } from './components/ProgramsSection';
import { FacilitiesSection } from './components/FacilitiesSection';
import { TrainersSection } from './components/TrainersSection';
import { TransformationsSection } from './components/TransformationsSection';
import { MembershipSection } from './components/MembershipSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { CtaSection } from './components/CtaSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [selectedMembership, setSelectedMembership] = useState('PRO');
  const [prefillMessage, setPrefillMessage] = useState('');
  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 2800);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleChoosePlan = useCallback(
    (planName: string) => {
      setSelectedMembership(planName);
      setPrefillMessage(
        `Interested in the ${planName} membership plan. Please share walkthrough details.`
      );
      scrollToSection('contact');
      showToast(`${planName} plan selected in the enquiry form below`);
    },
    [scrollToSection, showToast]
  );

  const handleSelectProgramForEnquiry = useCallback(
    (programTitle: string) => {
      setPrefillMessage(
        `I would like to learn more about the ${programTitle} track.`
      );
      scrollToSection('contact');
      showToast(`Enquiry pre-filled for ${programTitle}`);
    },
    [scrollToSection, showToast]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#080808] text-white">
        <AnimatePresence>
          {!preloaderDone && (
            <Preloader onComplete={() => setPreloaderDone(true)} />
          )}
        </AnimatePresence>

        <ScrollProgressBar />
        <CustomCursor />

        <Navbar onJoinClick={() => scrollToSection('membership')} />

        <main>
          <HeroSection
            ready={preloaderDone}
            onExploreMemberships={() => scrollToSection('membership')}
            onDiscoverGym={() => scrollToSection('about')}
          />
          <IntroSection />
          <ProgramsSection
            onSelectProgramForEnquiry={handleSelectProgramForEnquiry}
          />
          <FacilitiesSection />
          <TrainersSection onSocialNotice={showToast} />
          <TransformationsSection />
          <MembershipSection onChoosePlan={handleChoosePlan} />
          <TestimonialsSection />
          <CtaSection onStartJourney={() => scrollToSection('contact')} />
          <ContactSection
            selectedMembership={selectedMembership}
            prefillMessage={prefillMessage}
          />
        </main>

        <Footer onSocialNotice={showToast} />
        <ToastBanner message={toast} />
      </div>
    </MotionConfig>
  );
}
