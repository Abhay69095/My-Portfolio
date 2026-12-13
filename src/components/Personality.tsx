import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const WORDS = ['BUILD', 'LEARN', 'BREAK', 'FIX', 'SHIP'];

export default function Personality() {
  const [currentIdx, setCurrentIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % WORDS.length);
    }, 2400);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="pt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      {/* Label (Cols 1-4) */}
      <div className="lg:col-span-4">
        <span className="text-xs font-mono-custom tracking-[0.2em] text-[#A34B32] uppercase font-semibold">
          WHEN I'M NOT CODING
        </span>
        <h4 className="text-lg md:text-xl font-bold font-sans-custom uppercase tracking-tight text-[var(--text)] mt-1">
          CONTINUOUS MOMENTUM
        </h4>
        <p className="text-xs text-[var(--muted)] font-mono-custom mt-2">
          EXPLORING NEW ARCHITECTURAL PATTERNS · OPEN-SOURCE CODE · KNOWLEDGE SHARING
        </p>
      </div>

      {/* Rotating Word Banner (Cols 5-12) */}
      <div className="lg:col-span-8 p-6 md:p-8 bg-[var(--bg-secondary)] border border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <div className="text-[10px] font-mono-custom text-[var(--muted)] tracking-widest uppercase mb-1">
            CREATIVE ITERATION CYCLE
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm font-mono-custom text-[var(--text)]">CYCLE:</span>
            <div className="h-9 overflow-hidden flex items-center">
              <AnimatePresence mode="wait">
                <motion.span
                  key={WORDS[currentIdx]}
                  initial={{ y: 24, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -24, opacity: 0 }}
                  transition={{ duration: 0.35, ease: 'easeInOut' }}
                  className="text-xl md:text-2xl font-bold font-mono-custom text-[#A34B32] tracking-wider"
                >
                  {WORDS[currentIdx]}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Word Sequence Track */}
        <div className="flex items-center gap-2 text-xs font-mono-custom text-[var(--muted)]">
          {WORDS.map((w, i) => (
            <span
              key={w}
              className={`transition-colors ${
                i === currentIdx
                  ? 'text-[var(--text)] font-bold'
                  : 'text-[var(--muted)]/50'
              }`}
            >
              {w}
              {i < WORDS.length - 1 && <span className="mx-1.5">→</span>}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
