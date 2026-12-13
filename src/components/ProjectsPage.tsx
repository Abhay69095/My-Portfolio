import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Search, X } from 'lucide-react';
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

interface ProjectsPageProps {
  onBackToHome: () => void;
}

export default function ProjectsPage({ onBackToHome }: ProjectsPageProps) {
  const { projects } = usePortfolio();
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categoryCounts = useMemo(() => {
    const counts: Record<CategoryFilter, number> = {
      ALL: projects.length,
      WEB: 0,
      'FULL STACK': 0,
      SAP: 0,
      IOT: 0,
    };
    projects.forEach((p) => {
      if (counts[p.category] !== undefined) {
        counts[p.category] += 1;
      }
    });
    return counts;
  }, [projects]);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projects.filter((p) => {
      const matchesCategory = activeFilter === 'ALL' || p.category === activeFilter;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.technologies.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [projects, activeFilter, searchQuery]);

  return (
    <section className="pt-32 pb-24 md:pt-40 md:pb-32 min-h-screen bg-[var(--bg)] relative">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Back Navigation */}
        <div className="mb-8">
          <button
            type="button"
            onClick={onBackToHome}
            data-cursor="HOME"
            className="inline-flex items-center gap-2 text-xs font-mono-custom tracking-wider text-[var(--muted)] hover:text-[var(--text)] transition-colors uppercase"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#A34B32]" />
            <span>BACK TO HOME</span>
          </button>
        </div>

        {/* Page Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between pb-8 mb-12 border-b border-[var(--border)] gap-6">
          <div>
            <div className="flex items-center gap-3 text-xs font-mono-custom tracking-[0.2em] text-[#A34B32] font-semibold mb-3">
              <span>PROJECT ARCHIVE</span>
              <span className="text-[var(--border)]">·</span>
              <span className="text-[var(--muted)] tabular-nums">
                {projects.length} {projects.length === 1 ? 'PROJECT' : 'PROJECTS'}
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight font-sans-custom uppercase text-[var(--text)]">
              ALL{' '}
              <span className="font-serif-custom italic font-normal text-[#A34B32] lowercase">
                projects.
              </span>
            </h1>
            <p className="mt-3 text-sm md:text-base text-[var(--muted)] font-mono-custom max-w-2xl">
              Complete catalog of full-stack web platforms, SAP ABAP / S/4HANA systems, and IoT engineering builds.
            </p>
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-80">
            <Search className="w-4 h-4 text-[var(--muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects or tech stack..."
              aria-label="Search projects"
              className="w-full pl-10 pr-9 py-2.5 bg-[var(--card-bg)] border border-[var(--border)] focus:border-[#A34B32] focus:outline-hidden text-xs font-mono-custom text-[var(--text)] placeholder:text-[var(--muted)] transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--muted)] hover:text-[var(--text)] p-1"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-12">
          <div className="flex items-center flex-wrap gap-1 p-1 bg-[var(--bg-secondary)] border border-[var(--border)] w-fit">
            {FILTERS.map((f) => {
              const isActive = activeFilter === f.value;
              return (
                <button
                  key={f.value}
                  type="button"
                  onClick={() => setActiveFilter(f.value)}
                  data-cursor="FILTER"
                  className={`relative px-3.5 py-1.5 text-xs font-mono-custom tracking-wider transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-[var(--bg)] font-semibold'
                      : 'text-[var(--muted)] hover:text-[var(--text)]'
                  }`}
                >
                  <span className="relative z-10 tabular-nums">
                    {f.label} ({categoryCounts[f.value]})
                  </span>
                  {isActive && (
                    <motion.div
                      layoutId="projectsPageFilterTab"
                      className="absolute inset-0 bg-[var(--text)]"
                      transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="text-xs font-mono-custom text-[var(--muted)] tabular-nums">
            Showing {filteredProjects.length} of {projects.length} projects
          </div>
        </div>

        {/* Projects Grid */}
        {filteredProjects.length === 0 ? (
          <div className="p-16 text-center bg-[var(--card-bg)] border border-[var(--border)]">
            <h2 className="text-base font-bold font-sans-custom uppercase text-[var(--text)]">
              NO MATCHING PROJECTS
            </h2>
            <p className="mt-2 text-xs font-mono-custom text-[var(--muted)]">
              Try clearing your search query or switching category filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveFilter('ALL');
                setSearchQuery('');
              }}
              className="mt-5 px-4 py-2 bg-[var(--text)] text-[var(--bg)] text-xs font-mono-custom font-semibold uppercase hover:bg-[#A34B32] hover:text-white transition-colors"
            >
              RESET FILTERS
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, idx) => (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.45, delay: Math.min(idx * 0.04, 0.2), ease: [0.16, 1, 0.3, 1] }}
                  className="bg-[var(--card-bg)] border border-[var(--border)] hover:border-[var(--text)]/60 transition-colors flex flex-col justify-between group"
                >
                  <div>
                    {/* Visual Frame */}
                    <div
                      onClick={() => setSelectedProject(project)}
                      data-cursor="VIEW"
                      className="relative aspect-[16/9] w-full overflow-hidden border-b border-[var(--border)] bg-[var(--bg-secondary)] cursor-pointer flex items-center justify-center"
                    >
                      <img
                        src={project.image?.trim() || '/assets/images/sap_invoice_rap_1791008450536.jpg'}
                        alt={`${project.title} - ${project.subtitle} preview`}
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

                      <div className="absolute top-3.5 left-3.5 z-10 px-2.5 py-1 bg-[var(--bg)]/90 backdrop-blur-xs border border-[var(--border)] text-xs font-mono-custom font-semibold text-[var(--text)] tabular-nums">
                        {project.number}
                      </div>

                      {project.liveUrl && project.liveUrl.trim() !== '' && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          data-cursor="LIVE"
                          title="Open Live Demo"
                          className="absolute top-3.5 right-3.5 z-10 inline-flex items-center gap-1.5 px-3 py-1 bg-[#A34B32] text-white text-[11px] font-mono-custom font-semibold uppercase tracking-wider hover:bg-[#8B3B24] transition-colors"
                        >
                          <span>LIVE DEMO</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                      )}

                      <div className="absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4">
                        <div className="px-4 py-2 bg-[var(--bg)] text-[var(--text)] font-mono-custom text-xs tracking-widest font-semibold flex items-center gap-2 border border-[var(--border)]">
                          <span>VIEW CASE STUDY</span>
                          <ArrowRight className="w-3.5 h-3.5 text-[#A34B32]" />
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 sm:p-7">
                      <div className="flex items-center gap-2 text-xs font-mono-custom text-[var(--muted)] mb-2">
                        <span className="text-[#A34B32] font-semibold">
                          {project.categoryLabel}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{project.year}</span>
                      </div>

                      <h2
                        onClick={() => setSelectedProject(project)}
                        data-cursor="VIEW"
                        className="text-xl sm:text-2xl font-bold font-sans-custom uppercase tracking-tight text-[var(--text)] group-hover:text-[#A34B32] transition-colors cursor-pointer"
                      >
                        {project.title}
                      </h2>

                      <p className="text-xs font-mono-custom text-[#A34B32] mt-1">
                        {project.subtitle}
                      </p>

                      <p className="mt-3 text-sm text-[var(--muted)] leading-relaxed line-clamp-3">
                        {project.description}
                      </p>

                      {/* Stack */}
                      <div className="mt-5 pt-4 border-t border-[var(--border)] flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono-custom text-[var(--muted)]">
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
                  </div>

                  {/* Card Footer Actions */}
                  <div className="px-6 sm:px-7 py-4 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      data-cursor="OPEN"
                      className="inline-flex items-center gap-2 text-xs font-mono-custom font-semibold tracking-wider text-[var(--text)] hover:text-[#A34B32] transition-colors group/btn whitespace-nowrap"
                    >
                      <span>VIEW CASE STUDY</span>
                      <ArrowRight className="w-3.5 h-3.5 transform transition-transform group-hover/btn:translate-x-1" />
                    </button>

                    <div className="flex items-center gap-4">
                      {project.liveUrl && project.liveUrl.trim() !== '' && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          data-cursor="LIVE"
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#A34B32] text-white hover:bg-[#8B3B24] text-xs font-mono-custom font-semibold tracking-wider uppercase transition-colors whitespace-nowrap"
                        >
                          <span>LIVE DEMO</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          data-cursor="GITHUB"
                          className="inline-flex items-center gap-1 text-xs font-mono-custom text-[var(--muted)] hover:text-[var(--text)] transition-colors whitespace-nowrap"
                        >
                          <span>GITHUB</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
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
