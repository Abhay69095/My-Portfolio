import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface LoaderProps {
  onComplete: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {
  const [phase, setPhase] = useState<'name' | 'subtitle' | 'exit'>('name');

  useEffect(() => {
    // Phase 1 -> 2: show subtitle
    const timer1 = setTimeout(() => {
      setPhase('subtitle');
    }, 450);

    // Phase 2 -> exit: trigger exit animation
    const timer2 = setTimeout(() => {
      setPhase('exit');
    }, 1150);

    // Complete callback
    const timer3 = setTimeout(() => {
      onComplete();
    }, 1500);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {phase !== 'exit' && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#151515] text-[#FAFAF7]"
        >
          {/* Subtle architectural crosshairs in corners */}
          <div className="absolute top-8 left-8 text-[11px] font-mono-custom text-neutral-500 tracking-wider">
            + 068F4
          </div>
          <div className="absolute top-8 right-8 text-[11px] font-mono-custom text-neutral-500 tracking-wider">
            FOLIO // 2026
          </div>
          <div className="absolute bottom-8 left-8 text-[11px] font-mono-custom text-neutral-500 tracking-wider">
            19.70° N, 72.76° E
          </div>
          <div className="absolute bottom-8 right-8 text-[11px] font-mono-custom text-neutral-500 tracking-wider">
            INDEX [01]
          </div>

          <div className="relative text-center px-6">
            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-[0.25em] font-sans-custom uppercase text-[#FAFAF7]"
              >
                ABHAY SONONE
              </motion.h1>
            </div>

            <div className="h-6 mt-3 overflow-hidden">
              <motion.p
                initial={{ y: 25, opacity: 0 }}
                animate={
                  phase === 'subtitle'
                    ? { y: 0, opacity: 1 }
                    : { y: 25, opacity: 0 }
                }
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="text-xs sm:text-sm font-mono-custom tracking-[0.2em] text-[#C9C4BA] uppercase"
              >
                WEB DEVELOPER / SAP ABAP
              </motion.p>
            </div>

            {/* Architectural progress rule */}
            <div className="w-32 h-[1px] bg-neutral-800 mx-auto mt-6 overflow-hidden">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ duration: 1.1, ease: 'easeInOut' }}
                className="w-full h-full bg-[#A34B32]"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
