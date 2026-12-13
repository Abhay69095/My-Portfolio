import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Award } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

export default function Certifications() {
  const { certifications } = usePortfolio();
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section
      id="certifications"
      className="py-24 md:py-36 relative bg-[var(--bg)]"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 mb-16 border-b border-[var(--border)] gap-4">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="text-xs font-mono-custom tracking-[0.2em] text-[#A34B32] font-semibold">
                06 / CREDENTIALS
              </span>
              <span className="w-8 h-[1px] bg-[var(--border)]" />
              <span className="text-xs font-mono-custom tracking-wider text-[var(--muted)] uppercase">
                AWARDS & CERTIFICATES
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight font-sans-custom uppercase text-[var(--text)]">
              CERTIFICATIONS
            </h2>
          </div>

          <div className="text-xs font-mono-custom text-[var(--muted)] flex items-center gap-2">
            <Award className="w-3.5 h-3.5 text-[#A34B32]" />
            <span>VERIFIED INDUSTRY & ACADEMIC RECOGNITION</span>
          </div>
        </div>

        {/* Certificate Rows */}
        <div className="divide-y divide-[var(--border)] border-t border-[var(--border)]">
          {certifications.map((cert, idx) => (
            <motion.div
              key={cert.number}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className={`py-8 md:py-10 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-center transition-colors cursor-pointer group ${
                hoveredIdx === idx ? 'bg-[var(--bg-secondary)]/50' : ''
              }`}
            >
              {/* Number (Cols 1-2) */}
              <div className="md:col-span-2 text-xs font-mono-custom font-semibold text-[#A34B32]">
                [{cert.number}]
              </div>

              {/* Certificate Title & Type (Cols 3-7) */}
              <div className="md:col-span-5">
                <h3 className="text-lg md:text-xl font-bold font-sans-custom uppercase tracking-tight text-[var(--text)] group-hover:text-[#A34B32] transition-colors">
                  {cert.title}
                </h3>
                <span className="text-xs font-mono-custom text-[var(--muted)] mt-1 inline-block">
                  {cert.credentialType}
                </span>
              </div>

              {/* Issuer (Cols 8-10) */}
              <div className="md:col-span-3 text-xs md:text-sm font-mono-custom text-[var(--muted)]">
                {cert.issuer}
              </div>

              {/* Year & Arrow (Cols 11-12) */}
              <div className="md:col-span-2 flex items-center justify-between md:justify-end gap-4 text-xs font-mono-custom text-[var(--text)]">
                <span>{cert.year}</span>
                <ArrowUpRight className="w-4 h-4 text-[#A34B32] transform transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
