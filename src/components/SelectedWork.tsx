import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Project } from '../data/portfolioData';
import { usePortfolio } from '../context/PortfolioContext';
import ProjectModal from './ProjectModal';

type CategoryFilter = 'ALL' | 'WEB' | 'FULL STACK' | 'SAP' | 'IOT';

const FILTERS: { label: string; value: CategoryFilter }[] = [
  { label: 'ALL', value: 'ALL' },
  { label: 'WEB', value: 'WEB' },
  { label: 'FULL STACK', value: 'FULL STACK' },
  { label: 'SAP', value: 'SAP' },
  { label: 'IOT', value: 'IOT' },
];

interface SelectedWorkProps {
  onViewAllProjects?: () => void;
}

export default function SelectedWork({ onViewAllProjects }: SelectedWorkProps) {
  const { projects } = usePortfolio();
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('ALL');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = activeFilter === 'ALL'
    ? projects
    : projects.filter((p) => p.category === activeFilter);

  const visibleProjects = filteredProjects.slice(0, 4);

  return (
    <section
      id="work"
      className="py-24 md:py-36 relative bg-[var(--bg)]"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 mb-16 border-b border-[var(--border)] gap-6">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="text-xs font-mono-custom tracking-[0.2em] text-[#A34B32] font-semibold">
                02 / WORK
              </span>
              <span className="w-8 h-[1px] bg-[var(--border)]" />
              <span className="text-xs font-mono-custom tracking-wider text-[var(--muted)] uppercase">
                PORTFOLIO ARCHIVE
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight font-sans-custom uppercase text-[var(--text)]">
              SELECTED WORK
            </h2>
            <p className="mt-2 text-sm md:text-base text-[var(--muted)] font-mono-custom">
              A selection of products and experiments I've built.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div className="flex items-center flex-wrap gap-1 p-1 bg-[var(--bg-secondary)] border border-[var(--border)]">
            {FILTERS.map((f) => {
              const isActive = activeFilter === f.value;
              return (
                <button
                  key={f.value}
                  onClick={() => setActiveFilter(f.value)}
                  data-cursor="FILTER"
                  className={`relative px-3.5 py-1.5 text-xs font-mono-custom tracking-wider transition-colors ${
                    isActive
                      ? 'text-[var(--bg)] font-semibold'
                      : 'text-[var(--muted)] hover:text-[var(--text)]'
                  }`}
                >
                  <span className="relative z-10">{f.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="activeFilterTab"
                      className="absolute inset-0 bg-[var(--text)]"
                      transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project List */}
        <div className="space-y-24 md:space-y-36">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, idx) => {
              // Asymmetrical alternation: even projects image left, odd projects image right
              const isEven = idx % 2 === 0;

              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center group"
                >
                  {/* Image Column */}
                  <div
                    className={`lg:col-span-7 ${
                      isEven ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div
                      onClick={() => setSelectedProject(project)}
                      data-cursor="VIEW"
                      className="relative aspect-[16/9] w-full overflow-hidden border border-[var(--border)] bg-[var(--bg-secondary)] cursor-pointer flex items-center justify-center"
                    >
                      {/* Project Image — Uncropped, never zoomed or upscaled blurry */}
                      <img
                        src={project.image?.trim() || '/assets/images/sap_invoice_rap_1791008450536.jpg'}
                        alt={`${project.title} - ${project.subtitle} full-stack case study preview`}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          const fallback = '/assets/images/sap_invoice_rap_1791008450536.jpg';
                          if (!e.currentTarget.src.endsWith(fallback)) {
                            e.currentTarget.src = fallback;
                          }
                        }}
                        className="max-w-full max-h-full w-auto h-auto object-contain transition-opacity duration-300"
                      />

                      {/* Editorial Project Number Watermark/Label */}
                      <div className="absolute top-4 left-4 z-10 px-2.5 py-1 bg-[var(--bg)]/90 backdrop-blur-xs border border-[var(--border)] text-xs font-mono-custom font-semibold text-[var(--text)]">
                        {project.number}
                      </div>

                      {/* Top Right Live Demo Badge if available */}
                      {project.liveUrl && project.liveUrl.trim() !== '' && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          data-cursor="LIVE"
                          title="Open Live Demo"
                          className="absolute top-4 right-4 z-10 inline-flex items-center gap-1.5 px-3 py-1 bg-[#A34B32] text-white text-[11px] font-mono-custom font-semibold uppercase tracking-wider hover:bg-[#8B3B24] transition-colors shadow-xs"
                        >
                          <span>LIVE DEMO</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                      )}

                      {/* Floating Case Study Overlay Button */}
                      <div className="absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4">
                        <div className="px-5 py-2.5 bg-[var(--bg)] text-[var(--text)] font-mono-custom text-xs tracking-widest font-semibold flex items-center gap-2 shadow-lg border border-[var(--border)]">
                          <span>VIEW CASE STUDY</span>
                          <ArrowRight className="w-3.5 h-3.5 text-[#A34B32]" />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Text Details Column */}
                  <div
                    className={`lg:col-span-5 flex flex-col justify-center ${
                      isEven ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    {/* Project Index & Category */}
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono-custom tracking-wider text-[var(--muted)] mb-3">
                      <span className="text-[#A34B32] font-semibold">
                        PROJECT {project.number}
                      </span>
                      <span>·</span>
                      <span>{project.categoryLabel}</span>
                      <span>·</span>
                      <span>{project.year}</span>
                    </div>

                    {/* Project Title */}
                    <h3
                      onClick={() => setSelectedProject(project)}
                      data-cursor="VIEW"
                      className="text-2xl sm:text-3xl md:text-4xl font-bold font-sans-custom uppercase tracking-tight text-[var(--text)] group-hover:text-[#A34B32] transition-colors cursor-pointer"
                    >
                      {project.title}
                    </h3>

                    <p className="text-xs font-mono-custom text-[#A34B32] mt-1 font-medium">
                      {project.subtitle}
                    </p>

                    {/* Description */}
                    <p className="mt-4 text-sm sm:text-base text-[var(--muted)] leading-relaxed">
                      {project.description}
                    </p>

                    {/* Unboxed Clean Technologies List */}
                    <div className="mt-6 pt-5 border-t border-[var(--border)]">
                      <div className="text-[11px] font-mono-custom tracking-wider text-[var(--muted)] uppercase mb-2">
                        STACK ARCHITECTURE
                      </div>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono-custom text-[var(--muted)]">
                        {project.technologies.map((tech, i) => (
                          <span key={tech} className="inline-flex items-center">
                            <span className="text-[var(--text)]">{tech}</span>
                            {i < project.technologies.length - 1 && (
                              <span className="ml-2 text-[var(--border)]">·</span>
                            )}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action Links */}
                    <div className="mt-8 flex flex-wrap items-center gap-4 sm:gap-6">
                      <button
                        onClick={() => setSelectedProject(project)}
                        data-cursor="OPEN"
                        className="inline-flex items-center gap-2 text-xs font-mono-custom font-semibold tracking-wider text-[var(--text)] border-b border-[var(--text)] pb-1 hover:text-[#A34B32] hover:border-[#A34B32] transition-colors group/btn"
                      >
                        <span>VIEW CASE STUDY</span>
                        <ArrowRight className="w-3.5 h-3.5 transform transition-transform group-hover/btn:translate-x-1" />
                      </button>

                      {project.liveUrl && project.liveUrl.trim() !== '' && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          data-cursor="LIVE"
                          className="inline-flex items-center gap-2 px-4 py-2 bg-[#A34B32] text-white hover:bg-[#8B3B24] text-xs font-mono-custom font-semibold tracking-wider uppercase transition-all shadow-xs group/live hover:shadow-md"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          <span>LIVE DEMO</span>
                          <ArrowUpRight className="w-3.5 h-3.5 transform transition-transform group-hover/live:translate-x-0.5 group-hover/live:-translate-y-0.5" />
                        </a>
                      )}

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          data-cursor="GITHUB"
                          className="inline-flex items-center gap-1 text-xs font-mono-custom text-[var(--muted)] hover:text-[var(--text)] transition-colors"
                        >
                          <span>GITHUB</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>

        {/* View All Projects CTA */}
        {onViewAllProjects && (
          <div className="mt-20 flex justify-center">
            <button
              type="button"
              onClick={onViewAllProjects}
              data-cursor="PROJECTS"
              className="group inline-flex items-center gap-3 px-8 py-4 bg-[var(--text)] text-[var(--bg)] font-mono-custom text-xs font-bold tracking-widest uppercase hover:bg-[#A34B32] hover:text-white transition-colors"
            >
              <span>VIEW ALL PROJECTS ({projects.length})</span>
              <ArrowRight className="w-4 h-4 transform transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        )}
      </div>

      {/* Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
