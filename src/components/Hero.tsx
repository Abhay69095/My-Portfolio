import React, { useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { ArrowDown, Layers } from 'lucide-react';
import { PORTRAIT_ASSET, BLUEPRINT_ASSET } from '../data/portfolioData';
import { usePortfolio } from '../context/PortfolioContext';

export default function Hero() {
  const { profile } = usePortfolio();
  const [imageLoaded, setImageLoaded] = useState(false);
  const [visualMode, setVisualMode] = useState<'portrait' | 'blueprint'>('portrait');
  const [imageFit] = useState<'fit' | 'fill'>('fit');

  // Parallax motion values
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 30, stiffness: 200 };
  const smoothX = useSpring(x, springConfig);
  const smoothY = useSpring(y, springConfig);

  // Parallax layers
  const gridX = useTransform(smoothX, [-0.5, 0.5], [-6, 6]);
  const gridY = useTransform(smoothY, [-0.5, 0.5], [-6, 6]);
  const imageX = useTransform(smoothX, [-0.5, 0.5], [-12, 12]);
  const imageY = useTransform(smoothY, [-0.5, 0.5], [-12, 12]);
  const badgeX = useTransform(smoothX, [-0.5, 0.5], [16, -16]);
  const badgeY = useTransform(smoothY, [-0.5, 0.5], [16, -16]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const normalizedX = (e.clientX - rect.left) / rect.width - 0.5;
    const normalizedY = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(normalizedX);
    y.set(normalizedY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <section
      id="hero"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-[92vh] pt-32 pb-16 md:pt-40 md:pb-24 flex flex-col justify-between overflow-hidden"
    >
      {/* Background Architectural Grid Accent */}
      <motion.div
        style={{ x: gridX, y: gridY }}
        className="absolute inset-0 architectural-grid opacity-60 pointer-events-none"
      />

      <div className="max-w-[1400px] w-full mx-auto px-6 md:px-12 relative z-10 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Editorial Headline & Bio (Cols 1-7) */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {/* Eyebrow Label */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="flex items-center gap-3 mb-6"
            >
              <span className="w-8 h-[1px] bg-[#A34B32]" />
              <span className="text-[11px] md:text-xs font-mono-custom tracking-[0.25em] text-[#A34B32] uppercase font-medium">
                {profile.eyebrow}
              </span>
            </motion.div>

            {/* Massive Architectural Display Heading */}
            <div className="overflow-hidden">
              <motion.h1
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="text-[clamp(44px,7.5vw,118px)] font-bold tracking-[-0.045em] leading-[0.92] font-sans-custom uppercase text-[var(--text)]"
              >
                BUILDING{' '}
                <span className="font-serif-custom italic font-normal tracking-normal text-[#A34B32] lowercase">
                  digital
                </span>
                <br />
                EXPERIENCES
                <br />
                THAT WORK.
              </motion.h1>
            </div>

            {/* Supporting Prose */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="mt-8 md:mt-10 text-base md:text-lg lg:text-xl text-[var(--muted)] leading-relaxed max-w-2xl font-sans-custom"
            >
              {profile.bio}
            </motion.p>

            {/* Dual CTA Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.55 }}
              className="mt-8 md:mt-10 flex flex-wrap items-center gap-6 pt-2"
            >
              <a
                href="#work"
                data-cursor="EXPLORE"
                className="group inline-flex items-center gap-3 px-6 py-3 bg-[var(--text)] text-[var(--bg)] font-mono-custom text-xs tracking-widest font-semibold hover:bg-[#A34B32] transition-colors"
              >
                <span>EXPLORE WORK</span>
                <span className="transform transition-transform group-hover:translate-x-1">→</span>
              </a>

              <a
                href="#contact"
                data-cursor="TALK"
                className="inline-flex items-center gap-2 py-3 text-xs font-mono-custom tracking-widest text-[var(--text)] border-b border-[var(--text)] hover:text-[#A34B32] hover:border-[#A34B32] transition-colors"
              >
                <span>GET IN TOUCH</span>
                <span>↗</span>
              </a>
            </motion.div>
          </div>

          {/* Right Column: Architectural Visual Viewport (Cols 8-12) */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0">
            <motion.div
              style={{ x: imageX, y: imageY }}
              className="relative w-full max-w-lg mx-auto bg-transparent flex flex-col"
            >
              {/* Viewport Canvas Frame — Borderless, transparent background matching website */}
              <div className="relative w-full h-auto min-h-[260px] overflow-hidden flex items-center justify-center bg-transparent">
                <img
                  key={`${visualMode}-${imageFit}`}
                  src={(visualMode === 'portrait' ? (profile.portrait?.trim() || PORTRAIT_ASSET) : BLUEPRINT_ASSET) || PORTRAIT_ASSET}
                  alt={
                    visualMode === 'portrait'
                      ? `${profile.name} — Professional portrait`
                      : 'Architectural technical blueprint and code composition'
                  }
                  referrerPolicy="no-referrer"
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  onLoad={() => setImageLoaded(true)}
                  className={`w-full h-auto max-h-[85vh] sm:max-h-[720px] object-contain transition-all duration-500 block ${
                    imageLoaded ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </div>

              {/* Technical Studio Subtitle — Seamless and borderless */}
              <div className="pt-4 pb-2 px-1 bg-transparent flex items-center justify-between text-xs font-mono-custom">
                <div>
                  <div className="text-[10px] text-[#A34B32] uppercase tracking-wider font-semibold">
                    {visualMode === 'portrait' ? `${profile.name} // ${profile.degree || 'BSc IT'}` : 'System Architecture'}
                  </div>
                  <div className="text-xs font-mono-custom font-semibold text-[var(--text)] flex items-center gap-2 mt-0.5">
                    <span>REACT</span>
                    <span className="text-[var(--border)]">/</span>
                    <span>TYPESCRIPT</span>
                    <span className="text-[var(--border)]">/</span>
                    <span className="text-[#A34B32]">SAP RAP</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setVisualMode(visualMode === 'portrait' ? 'blueprint' : 'portrait');
                    }}
                    title="Toggle portrait / blueprint mode"
                    className="p-1.5 text-[var(--muted)] hover:text-[#A34B32] transition-colors"
                  >
                    <Layers className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>

      {/* Bottom Scroll Anchor */}
      <div className="max-w-[1400px] w-full mx-auto px-6 md:px-12 mt-12 pt-6 flex items-center justify-between text-xs font-mono-custom text-[var(--muted)]">
        <a
          href="#about"
          data-cursor="DOWN"
          className="inline-flex items-center gap-2 hover:text-[var(--text)] transition-colors group"
        >
          <span>SCROLL TO EXPLORE</span>
          <motion.div
            animate={{ y: [0, 4, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
          >
            <ArrowDown className="w-3.5 h-3.5 text-[#A34B32]" />
          </motion.div>
        </a>

        <div className="hidden sm:flex items-center gap-6">
          <span>SAP S/4HANA & CLOUD</span>
          <span className="text-[var(--border)]">✦</span>
          <span>FULL STACK SYSTEMS</span>
        </div>
      </div>
    </section>
  );
}
