import { ArrowUp, Settings } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

interface FooterProps {
  onOpenProjects?: () => void;
  onOpenAdmin?: () => void;
}

export default function Footer({ onOpenProjects, onOpenAdmin }: FooterProps) {
  const { profile } = usePortfolio();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 bg-[var(--bg-secondary)] text-xs font-mono-custom text-[var(--muted)]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left */}
        <div className="flex items-center gap-3">
          <span className="font-bold font-sans-custom uppercase tracking-widest text-[var(--text)] text-sm">
            {profile.name}
          </span>
          <span>·</span>
          <span>{profile.location.toUpperCase()}</span>
        </div>

        {/* Center */}
        <div className="flex items-center gap-2 text-center">
          <span className="text-[var(--text)]">WEB DEVELOPER</span>
          <span className="text-[#A34B32]">✦</span>
          <span className="text-[var(--text)]">SAP ABAP / S/4HANA</span>
        </div>

        {/* Right & Back To Top */}
        <div className="flex items-center gap-6">
          {onOpenProjects && (
            <button
              onClick={onOpenProjects}
              data-cursor="PROJECTS"
              className="text-[var(--muted)] hover:text-[#A34B32] transition-colors uppercase tracking-wider"
            >
              PROJECTS
            </button>
          )}

          {onOpenAdmin && (
            <button
              onClick={onOpenAdmin}
              data-cursor="ADMIN"
              className="inline-flex items-center gap-1.5 text-[var(--muted)] hover:text-[#A34B32] transition-colors uppercase tracking-wider"
              title="Open Admin Console"
            >
              <Settings className="w-3.5 h-3.5" />
              <span>CMS CONSOLE</span>
            </button>
          )}

          <span>© 2026</span>
          <button
            onClick={scrollToTop}
            data-cursor="TOP"
            className="inline-flex items-center gap-1.5 text-[var(--text)] hover:text-[#A34B32] transition-colors uppercase tracking-wider font-semibold"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}

