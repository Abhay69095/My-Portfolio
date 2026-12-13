import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle } from 'lucide-react';
import { SkillItem } from '../data/portfolioData';
import { usePortfolio } from '../context/PortfolioContext';

export default function Skills() {
  const { skills } = usePortfolio();
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);
  const [activeTooltip, setActiveTooltip] = useState<{
    skill: SkillItem;
    x: number;
    y: number;
  } | null>(null);

  const handleMouseEnterSkill = (
    e: React.MouseEvent<HTMLButtonElement>,
    skill: SkillItem
  ) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setActiveTooltip({
      skill,
      x: rect.left + rect.width / 2,
      y: rect.top - 12,
    });
  };

  const handleMouseLeaveSkill = () => {
    setActiveTooltip(null);
  };

  return (
    <section
      id="skills"
      className="py-24 md:py-36 relative bg-[var(--bg)]"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 mb-16 border-b border-[var(--border)] gap-4">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="text-xs font-mono-custom tracking-[0.2em] text-[#A34B32] font-semibold">
                04 / SKILLS
              </span>
              <span className="w-8 h-[1px] bg-[var(--border)]" />
              <span className="text-xs font-mono-custom tracking-wider text-[var(--muted)] uppercase">
                TECHNICAL CAPABILITIES
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight font-sans-custom uppercase text-[var(--text)]">
              TOOLS & TECHNOLOGIES
            </h2>
          </div>

          <div className="text-xs font-mono-custom text-[var(--muted)] flex items-center gap-2">
            <HelpCircle className="w-3.5 h-3.5 text-[#A34B32]" />
            <span>HOVER A TECHNOLOGY FOR ARCHITECTURAL CONTEXT</span>
          </div>
        </div>

        {/* Editorial Categories List */}
        <div className="space-y-10 md:space-y-12">
          {skills.map((category) => {
            const isCategoryDimmed =
              hoveredCategory !== null && hoveredCategory !== category.name;

            return (
              <motion.div
                key={category.number}
                onMouseEnter={() => setHoveredCategory(category.name)}
                onMouseLeave={() => setHoveredCategory(null)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6 }}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 pb-10 border-b border-[var(--border)] transition-opacity duration-300 ${
                  isCategoryDimmed ? 'opacity-40' : 'opacity-100'
                }`}
              >
                {/* Category Number & Title (Cols 1-4) */}
                <div className="lg:col-span-4 flex items-baseline gap-4">
                  <span className="text-xs font-mono-custom font-semibold text-[#A34B32]">
                    {category.number}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold font-sans-custom uppercase tracking-tight text-[var(--text)]">
                    {category.name}
                  </h3>
                </div>

                {/* Skills Interactive Cloud (Cols 5-12) */}
                <div className="lg:col-span-8 flex flex-wrap items-center gap-3">
                  {category.skills.map((skill) => (
                    <button
                      key={skill.name}
                      onMouseEnter={(e) => handleMouseEnterSkill(e, skill)}
                      onMouseLeave={handleMouseLeaveSkill}
                      onClick={(e) => handleMouseEnterSkill(e, skill)}
                      data-cursor="INFO"
                      className="px-4 py-2 border border-[var(--border)] bg-[var(--card-bg)] hover:border-[#A34B32] hover:text-[#A34B32] text-xs md:text-sm font-mono-custom tracking-wider text-[var(--text)] transition-all cursor-pointer relative"
                    >
                      {skill.name}
                    </button>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Floating Animated Tooltip */}
      <AnimatePresence>
        {activeTooltip && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 5, scale: 0.95 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            style={{
              position: 'fixed',
              left: `${activeTooltip.x}px`,
              top: `${activeTooltip.y}px`,
              transform: 'translate(-50%, -100%)',
              pointerEvents: 'none',
              zIndex: 60,
            }}
            className="w-72 sm:w-80 p-3.5 bg-[#151515] text-[#FAFAF7] border border-neutral-700 shadow-xl"
          >
            <div className="flex items-center justify-between pb-1.5 mb-1.5 border-b border-neutral-800">
              <span className="text-xs font-mono-custom font-bold text-[#A34B32] uppercase">
                {activeTooltip.skill.name}
              </span>
              <span className="text-[10px] font-mono-custom text-neutral-400">
                DEFINITION
              </span>
            </div>
            <p className="text-xs text-neutral-300 font-sans-custom leading-relaxed">
              {activeTooltip.skill.tooltip}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
