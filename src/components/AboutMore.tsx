import { motion } from 'motion/react';
import { Compass, Sparkles, Terminal, Code } from 'lucide-react';
import Personality from './Personality';

export default function AboutMore() {
  const facets = [
    {
      icon: Terminal,
      title: 'Full-Stack Development',
      desc: 'Building responsive React clients and robust Node/Express/Flask backends with end-to-end type safety.',
    },
    {
      icon: Compass,
      title: 'Enterprise Architecture',
      desc: 'Exploring SAP ABAP Cloud, RAP (RESTful Application Programming), Core Data Services, and Clean Core guidelines.',
    },
    {
      icon: Code,
      title: 'UI/UX Craftsmanship',
      desc: 'Obsessing over spacing math, typography hierarchy, spring physics, and subtle editorial interactions.',
    },
    {
      icon: Sparkles,
      title: 'Practical Product Focus',
      desc: 'Solving genuine human friction — whether local farm produce distribution or student skill exchange.',
    },
  ];

  return (
    <section
      id="philosophy"
      className="py-24 md:py-36 relative bg-[var(--bg)]"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 mb-16 border-b border-[var(--border)] gap-4">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="text-xs font-mono-custom tracking-[0.2em] text-[#A34B32] font-semibold">
                07 / PERSPECTIVE
              </span>
              <span className="w-8 h-[1px] bg-[var(--border)]" />
              <span className="text-xs font-mono-custom tracking-wider text-[var(--muted)] uppercase">
                VALUES & MINDSET
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight font-sans-custom uppercase text-[var(--text)]">
              MORE THAN CODE.
            </h2>
          </div>

          <div className="text-xs font-mono-custom text-[var(--muted)]">
            THE INTERSECTION OF TECH & REALITY
          </div>
        </div>

        {/* Lead Quote */}
        <div className="max-w-4xl mb-16">
          <p className="text-xl sm:text-2xl md:text-3xl font-medium font-sans-custom text-[var(--text)] leading-snug">
            "I enjoy exploring the space between{' '}
            <span className="font-serif-custom italic text-[#A34B32] font-normal">
              technology
            </span>
            , design and real-world problems."
          </p>
          <p className="mt-4 text-sm sm:text-base text-[var(--muted)] leading-relaxed max-w-2xl font-sans-custom">
            Software engineering is most rewarding when it serves human intent cleanly.
            Rather than chasing buzzwords for their own sake, I focus on building dependable
            systems — from clean transactional enterprise RAP workflows to approachable consumer web apps.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-16">
          {facets.map((facet, idx) => {
            const Icon = facet.icon;
            return (
              <motion.div
                key={facet.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-6 bg-[var(--card-bg)] border border-[var(--border)] flex flex-col justify-between"
              >
                <div>
                  <Icon className="w-5 h-5 text-[#A34B32] mb-6" />
                  <h3 className="text-base font-bold font-sans-custom uppercase tracking-tight text-[var(--text)] mb-2">
                    {facet.title}
                  </h3>
                  <p className="text-xs text-[var(--muted)] leading-relaxed">
                    {facet.desc}
                  </p>
                </div>
                <div className="mt-8 pt-4 border-t border-[var(--border)] text-[10px] font-mono-custom text-[var(--muted)]">
                  [PILLAR 0{idx + 1}]
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Personality Section: Rotating Ticker */}
        <Personality />
      </div>
    </section>
  );
}
