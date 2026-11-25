import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { EXECUTIVE_IDENTITY } from '../data/profile';

interface IntroContextValue {
  introRevealed: boolean;
}

const IntroContext = createContext<IntroContextValue>({ introRevealed: true });

export function useIntroRevealed(): boolean {
  return useContext(IntroContext).introRevealed;
}

interface IntroProviderProps {
  children: ReactNode;
}

const EASE_CURTAIN: [number, number, number, number] = [0.76, 0, 0.24, 1];
const EASE_EDITORIAL: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function IntroProvider({ children }: IntroProviderProps) {
  const prefersReducedMotion = useReducedMotion();
  const [phase, setPhase] = useState<'showing' | 'exiting' | 'done'>('showing');

  const introRevealed = phase !== 'showing';

  useEffect(() => {
    const holdMs = prefersReducedMotion ? 1100 : 2350;
    const exitMs = prefersReducedMotion ? 450 : 900;

    const exitTimer = window.setTimeout(() => {
      setPhase((current) => (current === 'showing' ? 'exiting' : current));
    }, holdMs);

    const doneTimer = window.setTimeout(() => {
      setPhase('done');
    }, holdMs + exitMs);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (phase === 'showing') {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [phase]);

  useEffect(() => {
    if (phase !== 'showing') return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' || event.key === 'Enter' || event.key === ' ') {
        setPhase('exiting');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [phase]);

  const handleDismiss = () => {
    if (phase === 'showing') {
      setPhase('exiting');
    }
  };

  return (
    <IntroContext.Provider value={{ introRevealed }}>
      {children}

      <AnimatePresence
        onExitComplete={() => {
          setPhase('done');
        }}
      >
        {phase === 'showing' && (
          <motion.div
            key="executive-intro-curtain"
            role="presentation"
            aria-label="Opening Prince Dr. Adetoyi Ezekiel Olabode Executive Portfolio"
            initial={{ y: '0%', opacity: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0, transition: { duration: 0.4, ease: 'easeOut' } }
                : {
                    y: '-100%',
                    transition: { duration: 0.85, ease: EASE_CURTAIN },
                  }
            }
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#0D1B2A] px-6 text-[#F7F4EE] select-none"
          >
            {/* Subtle atmospheric vignette */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 50% 45%, rgba(30, 58, 88, 0.34) 0%, rgba(13, 27, 42, 0.96) 72%)',
              }}
            />

            {/* Delicate champagne corner framing marks */}
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.25 } }}
              transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
              className="pointer-events-none absolute inset-6 sm:inset-10"
            >
              <span className="absolute top-0 left-0 h-5 w-5 border-t border-l border-[#B59254]/45" />
              <span className="absolute top-0 right-0 h-5 w-5 border-t border-r border-[#B59254]/45" />
              <span className="absolute bottom-0 left-0 h-5 w-5 border-b border-l border-[#B59254]/45" />
              <span className="absolute right-0 bottom-0 h-5 w-5 border-r border-b border-[#B59254]/45" />
            </motion.div>

            {/* Centered Full-Name Editorial Masthead Reveal */}
            <motion.div
              exit={
                prefersReducedMotion
                  ? { opacity: 0, transition: { duration: 0.2 } }
                  : {
                      opacity: 0,
                      y: -28,
                      transition: { duration: 0.38, ease: EASE_EDITORIAL },
                    }
              }
              className="relative z-10 flex max-w-4xl flex-col items-center text-center"
            >
              {/* Top Kicker */}
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.12, ease: EASE_EDITORIAL }}
                className="font-mono text-[10px] font-medium tracking-[0.28em] text-[#D2B47C] sm:text-[11px]"
              >
                OFFICIAL EXECUTIVE DIGITAL IDENTITY
              </motion.p>

              {/* Expanding Champagne Hairline */}
              <motion.div
                aria-hidden="true"
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.22, ease: EASE_EDITORIAL }}
                className="my-6 h-px w-20 origin-center bg-[#B59254]/80 sm:my-7 sm:w-28"
              />

              {/* Line 1: Honourific */}
              <div className="overflow-hidden pb-1">
                <motion.p
                  initial={prefersReducedMotion ? { opacity: 0 } : { y: '110%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.75, delay: 0.32, ease: EASE_EDITORIAL }}
                  className="font-serif text-xl italic font-normal tracking-[0.06em] text-[#D2B47C] sm:text-3xl"
                >
                  Prince Dr.
                </motion.p>
              </div>

              {/* Line 2: Full Name */}
              <div className="mt-1 overflow-hidden pb-2">
                <motion.h1
                  initial={prefersReducedMotion ? { opacity: 0 } : { y: '108%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.88, delay: 0.48, ease: EASE_EDITORIAL }}
                  className="font-serif text-[36px] leading-[1.08] font-medium tracking-[0.015em] text-[#F7F4EE] sm:text-6xl lg:text-[68px]"
                >
                  Adetoyi Ezekiel Olabode
                </motion.h1>
              </div>

              {/* Subtle Designation Line */}
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.92, ease: EASE_EDITORIAL }}
                className="mt-6 max-w-2xl text-[11px] font-medium tracking-[0.2em] text-[#F7F4EE]/65 sm:text-xs"
              >
                {EXECUTIVE_IDENTITY.designationLine}
              </motion.p>

              {/* Fine Progress Hairline */}
              <div
                aria-hidden="true"
                className="mt-10 h-px w-44 overflow-hidden bg-[#F7F4EE]/15 sm:w-56"
              >
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{
                    duration: prefersReducedMotion ? 0.9 : 2.05,
                    delay: 0.2,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="h-full w-full origin-left bg-[#D2B47C]"
                />
              </div>
            </motion.div>

            {/* Subtle Skip / Enter Control */}
            <motion.button
              type="button"
              onClick={handleDismiss}
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              whileHover={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.85 }}
              className="absolute right-8 bottom-8 z-10 cursor-pointer border-b border-[#D2B47C]/40 pb-0.5 font-mono text-[10px] tracking-[0.2em] text-[#F7F4EE]/75 transition-colors hover:border-[#D2B47C] hover:text-[#D2B47C] sm:right-12 sm:bottom-10"
            >
              ENTER SITE
            </motion.button>

            {/* Bottom Champagne Curtain Edge */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-0 bottom-0 left-0 h-[2px] bg-[#B59254]/80"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </IntroContext.Provider>
  );
}
