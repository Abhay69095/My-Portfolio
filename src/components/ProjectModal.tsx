import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowUpRight, CheckCircle2, Layers, Cpu, Database } from 'lucide-react';
import { Project } from '../data/portfolioData';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
          />

          {/* Modal Container */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-4xl max-h-[90vh] bg-[var(--bg)] border border-[var(--border)] overflow-y-auto scrollbar-none shadow-2xl z-10 p-6 sm:p-10"
          >
            {/* Top Modal Header */}
            <div className="flex items-center justify-between pb-6 border-b border-[var(--border)]">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono-custom text-[#A34B32] font-semibold">
                  PROJECT SPECIFICATION // {project.number}
                </span>
                <span className="text-xs font-mono-custom text-[var(--muted)]">
                  · {project.categoryLabel}
                </span>
              </div>

              <button
                onClick={onClose}
                aria-label="Close modal"
                data-cursor="CLOSE"
                className="p-2 border border-[var(--border)] hover:border-[var(--text)] text-[var(--text)] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="mt-8 space-y-8">
              {/* Title & Subtitle */}
              <div>
                <h3
                  id="modal-project-title"
                  className="text-2xl sm:text-4xl font-bold font-sans-custom uppercase tracking-tight text-[var(--text)]"
                >
                  {project.title}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-[var(--muted)] font-mono-custom">
                  {project.subtitle} · {project.year}
                </p>
              </div>

              {/* Showcase Image Frame — Flexible height according to image dimensions */}
              <div className="relative w-full max-h-[60vh] sm:max-h-[520px] overflow-hidden border border-[var(--border)] bg-[var(--bg-secondary)] flex items-center justify-center">
                <img
                  src={project.image?.trim() || '/assets/images/sap_invoice_rap_1791008450536.jpg'}
                  alt={`${project.title} detailed visual frame`}
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    const fallback = '/assets/images/sap_invoice_rap_1791008450536.jpg';
                    if (!e.currentTarget.src.endsWith(fallback)) {
                      e.currentTarget.src = fallback;
                    }
                  }}
                  className="w-full h-auto max-h-[60vh] sm:max-h-[520px] object-contain"
                />
              </div>

              {/* Problem & Solution Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 border-t border-[var(--border)]">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono-custom tracking-wider text-[#A34B32] uppercase mb-2">
                    <Cpu className="w-4 h-4" />
                    <span>The Challenge</span>
                  </div>
                  <p className="text-sm text-[var(--muted)] leading-relaxed">
                    {project.challenge}
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-xs font-mono-custom tracking-wider text-[#A34B32] uppercase mb-2">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Engineered Solution</span>
                  </div>
                  <p className="text-sm text-[var(--muted)] leading-relaxed">
                    {project.solution}
                  </p>
                </div>
              </div>

              {/* Architecture & Engineering Details */}
              <div className="pt-4 border-t border-[var(--border)]">
                <div className="flex items-center gap-2 text-xs font-mono-custom tracking-wider text-[#A34B32] uppercase mb-2">
                  <Database className="w-4 h-4" />
                  <span>Technical Architecture</span>
                </div>
                <p className="text-sm text-[var(--text)] font-mono-custom bg-[var(--bg-secondary)] p-4 border border-[var(--border)]">
                  {project.architecture}
                </p>
              </div>

              {/* Key Implementation Highlights */}
              <div className="pt-4 border-t border-[var(--border)]">
                <div className="text-xs font-mono-custom tracking-wider text-[#A34B32] uppercase mb-3">
                  Key System Capabilities
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {project.highlights.map((h, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2.5 text-xs text-[var(--text)]"
                    >
                      <span className="text-[#A34B32] font-mono-custom">0{i + 1}.</span>
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technologies Applied */}
              <div className="pt-4 border-t border-[var(--border)]">
                <div className="text-xs font-mono-custom tracking-wider text-[#A34B32] uppercase mb-3">
                  Applied Tech Stack
                </div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono-custom text-[var(--muted)]">
                  {project.technologies.map((tech, idx) => (
                    <span key={tech} className="inline-flex items-center">
                      <span className="text-[var(--text)] font-medium">{tech}</span>
                      {idx < project.technologies.length - 1 && (
                        <span className="mx-2 text-[var(--border)]">·</span>
                      )}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="pt-6 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-4">
                  {project.liveUrl && project.liveUrl.trim() !== '' && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      data-cursor="LIVE"
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#A34B32] text-white font-mono-custom text-xs font-semibold hover:bg-[#8B3B24] transition-colors shadow-xs"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      <span>LAUNCH LIVE DEMO</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  )}

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      data-cursor="CODE"
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-[var(--text)] text-[var(--bg)] font-mono-custom text-xs font-semibold hover:bg-[#A34B32] transition-colors"
                    >
                      <span>VIEW CODE REPOSITORY</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  )}
                </div>

                <button
                  onClick={onClose}
                  className="text-xs font-mono-custom tracking-wider text-[var(--muted)] hover:text-[var(--text)] transition-colors underline"
                >
                  CLOSE SPECIFICATION ✕
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
