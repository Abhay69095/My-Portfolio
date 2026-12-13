import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Download, Printer, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const { profile, skills, certifications, projects } = usePortfolio();
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      document.body.classList.add('resume-modal-active');
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      document.body.classList.remove('resume-modal-active');
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          id="resume-modal-portal"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-8 print:static print:p-0 print:block print:z-auto print:bg-white"
        >
          {/* Backdrop - Hidden on Print */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-xs print:hidden resume-print-hide"
          />

          {/* Modal Card - Unconstrained and Scrollbar-free on Print */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="resume-modal-card relative w-full max-w-4xl max-h-[92vh] bg-[var(--bg)] border border-[var(--border)] overflow-y-auto scrollbar-none shadow-2xl z-10 p-6 sm:p-10 print:static print:max-w-none print:max-h-none print:w-full print:overflow-visible print:shadow-none print:border-none print:p-0 print:m-0 print:bg-white print:text-black"
          >
            {/* Action Bar - Completely Hidden during Print */}
            <div className="resume-action-bar flex items-center justify-end pb-6 mb-8 border-b border-[var(--border)] print:hidden">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handlePrint}
                  data-cursor="PRINT"
                  className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 border border-[var(--border)] hover:border-[var(--text)] text-xs font-mono-custom text-[var(--text)] transition-colors"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>PRINT / PDF</span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  data-cursor="CLOSE"
                  className="p-1.5 border border-[var(--border)] hover:border-[var(--text)] text-[var(--text)] transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Resume Sheet Content */}
            <div className="space-y-10 text-[var(--text)] font-sans-custom print:space-y-8 print:text-black">
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 pb-6 border-b border-[var(--border)] print:border-neutral-300">
                <div className="flex items-center gap-4 sm:gap-5">
                  <div>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold uppercase tracking-tight print:text-black">
                      {profile.name}
                    </h2>
                    <div className="text-sm font-mono-custom text-[#A34B32] mt-0.5 font-medium print:text-[#A34B32]">
                      {profile.role}
                    </div>
                    <div className="text-xs text-[var(--muted)] mt-0.5 font-mono-custom print:text-neutral-600">
                      {profile.location} · {profile.email}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:items-end text-xs font-mono-custom text-[var(--muted)] space-y-1 print:text-neutral-600">
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[var(--text)] underline flex items-center gap-1 print:no-underline print:text-neutral-800"
                  >
                    <span>GITHUB REPOSITORIES</span>
                    <ArrowUpRight className="w-3 h-3 print:hidden" />
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[var(--text)] underline flex items-center gap-1 print:no-underline print:text-neutral-800"
                  >
                    <span>LINKEDIN PROFILE</span>
                    <ArrowUpRight className="w-3 h-3 print:hidden" />
                  </a>
                </div>
              </div>

              {/* Professional Profile */}
              <div className="resume-section print:break-inside-avoid">
                <h3 className="text-xs font-mono-custom tracking-[0.2em] text-[#A34B32] uppercase mb-2">
                  PROFILE SUMMARY
                </h3>
                <p className="text-sm text-[var(--muted)] leading-relaxed print:text-neutral-700">
                  {profile.bio}
                </p>
              </div>

              {/* Education */}
              <div className="resume-section border-t border-[var(--border)] pt-6 print:border-neutral-300 print:break-inside-avoid">
                <h3 className="text-xs font-mono-custom tracking-[0.2em] text-[#A34B32] uppercase mb-4">
                  EDUCATION
                </h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between text-sm font-semibold print:text-black">
                      <span>{profile.degree}</span>
                      <span className="text-xs font-mono-custom text-[var(--muted)] print:text-neutral-600">CLASS OF {profile.graduationYear}</span>
                    </div>
                    <div className="text-xs text-[var(--muted)] mt-0.5 print:text-neutral-600">
                      {profile.college}
                    </div>
                  </div>

                  <div>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between text-sm font-semibold print:text-black">
                      <span>Higher Secondary Certificate (HSC) — Science</span>
                      <span className="text-xs font-mono-custom text-[var(--muted)] print:text-neutral-600">2020 — 2022</span>
                    </div>
                    <div className="text-xs text-[var(--muted)] mt-0.5 print:text-neutral-600">
                      Maharashtra State Board
                    </div>
                  </div>
                </div>
              </div>

              {/* Key Technical Skills */}
              <div className="resume-section border-t border-[var(--border)] pt-6 print:border-neutral-300 print:break-inside-avoid">
                <h3 className="text-xs font-mono-custom tracking-[0.2em] text-[#A34B32] uppercase mb-4">
                  TECHNICAL MATRIX
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono-custom">
                  {skills.map((cat) => (
                    <div key={cat.name} className="p-3 bg-[var(--bg-secondary)] border border-[var(--border)] print:bg-neutral-50 print:border-neutral-200">
                      <div className="font-bold text-[var(--text)] mb-1 print:text-black">
                        {cat.name}
                      </div>
                      <div className="text-[var(--muted)] print:text-neutral-600">
                        {cat.skills.map((s) => s.name).join(' · ')}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Highlighted Projects */}
              <div className="resume-section border-t border-[var(--border)] pt-6 print:border-neutral-300 print:break-inside-avoid">
                <h3 className="text-xs font-mono-custom tracking-[0.2em] text-[#A34B32] uppercase mb-4">
                  ENGINEERED PROJECTS
                </h3>
                <div className="space-y-4">
                  {projects.map((proj) => (
                    <div key={proj.id} className="text-xs">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-sm text-[var(--text)] print:text-black">
                          {proj.title} — {proj.subtitle}
                        </span>
                        <span className="font-mono-custom text-[var(--muted)] print:text-neutral-600">{proj.year}</span>
                      </div>
                      <p className="text-[var(--muted)] mt-1 print:text-neutral-700">{proj.description}</p>
                      <div className="font-mono-custom text-[11px] text-[#A34B32] mt-1">
                        Stack: {proj.technologies.join(', ')}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Certifications */}
              <div className="resume-section border-t border-[var(--border)] pt-6 print:border-neutral-300 print:break-inside-avoid">
                <h3 className="text-xs font-mono-custom tracking-[0.2em] text-[#A34B32] uppercase mb-4">
                  CERTIFICATIONS & RECOGNITION
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {certifications.map((cert) => (
                    <div key={cert.number} className="flex items-center gap-2 text-[var(--muted)] print:text-neutral-700">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#A34B32] shrink-0" />
                      <span>
                        <strong className="text-[var(--text)] print:text-black">{cert.title}</strong> — {cert.issuer} ({cert.year})
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
