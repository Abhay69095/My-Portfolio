import { motion } from 'motion/react';
import { usePortfolio } from '../context/PortfolioContext';

export default function Journey() {
  const { timeline } = usePortfolio();

  return (
    <section
      id="journey"
      className="py-24 md:py-36 relative bg-[var(--bg)]"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 mb-16 border-b border-[var(--border)] gap-4">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="text-xs font-mono-custom tracking-[0.2em] text-[#A34B32] font-semibold">
                05 / JOURNEY
              </span>
              <span className="w-8 h-[1px] bg-[var(--border)]" />
              <span className="text-xs font-mono-custom tracking-wider text-[var(--muted)] uppercase">
                ACADEMIC & TECHNICAL MILESTONES
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight font-sans-custom uppercase text-[var(--text)]">
              THE JOURNEY
            </h2>
          </div>

          <div className="text-xs font-mono-custom text-[var(--muted)]">
            AUTHENTIC TIMELINE · NO FABRICATED TITLES
          </div>
        </div>

        {/* Editorial Vertical Timeline */}
        <div className="max-w-4xl mx-auto">
          {timeline.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="grid grid-cols-[28px_1fr] md:grid-cols-[190px_32px_1fr] items-start group"
            >
              {/* Desktop Year Column (Right-aligned with guaranteed spacing) */}
              <div className="hidden md:block text-right pr-6 pt-0.5 select-none">
                <span className="text-xs md:text-sm font-mono-custom font-bold text-[#A34B32] tracking-wider whitespace-nowrap">
                  {item.year}
                </span>
              </div>

              {/* Timeline Axis Track (Continuous vertical line + precisely centered square marker) */}
              <div className="relative flex justify-center h-full min-h-[110px]">
                {/* Vertical Line Segment */}
                <div
                  className={`absolute w-[1px] bg-[var(--border)] left-1/2 -translate-x-1/2 ${
                    idx === 0
                      ? 'top-1.5 bottom-0'
                      : idx === timeline.length - 1
                      ? 'top-0 h-2.5'
                      : 'top-0 bottom-0'
                  }`}
                />

                {/* Square Marker - Perfectly Centered on the Axis */}
                <div
                  aria-hidden="true"
                  className="relative z-10 w-3 h-3 mt-1.5 bg-[var(--bg)] border-2 border-[var(--text)] group-hover:border-[#A34B32] group-hover:bg-[#A34B32] transition-colors shrink-0"
                />
              </div>

              {/* Milestone Details Column */}
              <div className="pl-4 md:pl-6 pb-12 md:pb-16">
                {/* Mobile Year & Type Badge */}
                <div className="flex items-center gap-2 mb-1.5 md:hidden">
                  <span className="text-xs font-mono-custom font-bold text-[#A34B32] tracking-wider whitespace-nowrap">
                    {item.year}
                  </span>
                  <span className="text-[10px] text-[var(--muted)]">/</span>
                  <span className="text-[10px] font-mono-custom tracking-widest text-[var(--muted)] uppercase">
                    {item.type}
                  </span>
                </div>

                {/* Desktop Type Category */}
                <div className="hidden md:block text-[11px] font-mono-custom tracking-widest text-[var(--muted)] uppercase mb-1">
                  {item.type}
                </div>

                {/* Title */}
                <h3 className="text-lg md:text-xl font-bold font-sans-custom uppercase tracking-tight text-[var(--text)]">
                  {item.title}
                </h3>

                {/* Institution */}
                <div className="text-xs md:text-sm font-mono-custom text-[var(--muted)] mt-1">
                  {item.institution}
                </div>

                {/* Description */}
                <p className="mt-3 text-sm text-[var(--muted)] leading-relaxed max-w-2xl font-sans-custom">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
