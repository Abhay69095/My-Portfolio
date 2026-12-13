import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

export default function Introduction() {
  const { profile } = usePortfolio();
  return (
    <section
      id="about"
      className="py-24 md:py-36 relative bg-[var(--bg)]"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Section Index Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-between pb-8 mb-12 md:mb-16 border-b border-[var(--border)]"
        >
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono-custom tracking-[0.2em] text-[#A34B32] font-semibold">
              01 / ABOUT
            </span>
            <span className="w-12 h-[1px] bg-[var(--border)]" />
            <span className="text-xs font-mono-custom tracking-wider text-[var(--muted)] uppercase hidden sm:inline">
              PHILOSOPHY & FOUNDATION
            </span>
          </div>

          <div className="text-xs font-mono-custom text-[var(--muted)]">
            {profile.location.toUpperCase()}
          </div>
        </motion.div>

        {/* Asymmetrical Editorial Composition: 70% Statement / 30% Supporting Context */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Main Statement (Cols 1-8) */}
          <div className="lg:col-span-8">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="text-2xl sm:text-3xl md:text-5xl lg:text-[3.25rem] font-medium leading-[1.12] tracking-[-0.03em] font-sans-custom text-[var(--text)]"
            >
              "I build digital products where{' '}
              <span className="font-serif-custom italic text-[#A34B32] font-normal">
                clean design
              </span>
              , practical engineering and real-world usability meet."
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-8 md:mt-12 text-base md:text-lg text-[var(--muted)] leading-relaxed max-w-2xl"
            >
              <p>
                I'm {profile.name}, a {profile.degree} graduate and developer exploring modern
                web development and SAP ABAP on S/4HANA. I enjoy turning ideas into functional, polished
                products — from full-stack applications to enterprise-focused solutions.
              </p>
            </motion.div>
          </div>

          {/* Supporting Column (Cols 9-12): Quick Facts & Education */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="lg:col-span-4 flex flex-col gap-8 lg:border-l lg:border-[var(--border)] lg:pl-10"
          >
            <div>
              <div className="text-[11px] font-mono-custom tracking-[0.2em] text-[#A34B32] uppercase mb-2">
                ACADEMIC CREDENTIALS
              </div>
              <div className="text-sm font-semibold font-sans-custom text-[var(--text)]">
                {profile.degree}
              </div>
              <div className="text-xs text-[var(--muted)] mt-1">
                {profile.college}
              </div>
              <div className="text-xs font-mono-custom text-[var(--muted)] mt-1">
                YEAR OF {profile.graduationYear}
              </div>
            </div>

            <div className="border-t border-[var(--border)] pt-6">
              <div className="text-[11px] font-mono-custom tracking-[0.2em] text-[#A34B32] uppercase mb-2">
                CORE DISCIPLINES
              </div>
              <ul className="text-xs font-mono-custom text-[var(--muted)] space-y-1.5">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#A34B32]" />
                  <span>Full-Stack Web Architectures</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#A34B32]" />
                  <span>SAP ABAP Cloud & RAP Framework</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#A34B32]" />
                  <span>Core Data Services (CDS) Views</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#A34B32]" />
                  <span>UI/UX & Editorial Micro-Interactions</span>
                </li>
              </ul>
            </div>

            <div className="border-t border-[var(--border)] pt-6">
              <a
                href="#journey"
                data-cursor="TIMELINE"
                className="inline-flex items-center gap-2 text-xs font-mono-custom tracking-wider font-semibold text-[var(--text)] hover:text-[#A34B32] transition-colors"
              >
                <span>VIEW COMPLETE JOURNEY</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
