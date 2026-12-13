import { ArrowUpRight, LogOut } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';

interface AdminHeaderProps {
  onBackToPublic: () => void;
}

export default function AdminHeader({ onBackToPublic }: AdminHeaderProps) {
  const { logoutAdmin, messages } = usePortfolio();
  const unreadCount = messages.filter((m) => !m.read).length;

  return (
    <header className="sticky top-0 z-40 bg-[var(--bg)]/95 backdrop-blur-md border-b border-[var(--border)] py-4 px-6 md:px-10">
      <div className="max-w-[1400px] mx-auto flex items-center justify-between gap-4">
        {/* Brand Zone */}
        <div className="flex items-center gap-3">
          <div className="w-2.5 h-2.5 bg-[#A34B32] animate-pulse" />
          <span className="text-sm font-bold tracking-[0.2em] font-sans-custom uppercase text-[var(--text)]">
            ABHAY SONONE
          </span>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-3 md:gap-4">
          <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1 bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 text-xs font-mono-custom">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>CLOUD DB ACTIVE</span>
          </div>

          {unreadCount > 0 && (
            <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono-custom">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
              <span>{unreadCount} UNREAD {unreadCount === 1 ? 'MSG' : 'MSGS'}</span>
            </div>
          )}

          <button
            onClick={onBackToPublic}
            data-cursor="SITE"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 border border-[var(--border)] hover:border-[var(--text)] text-xs font-mono-custom text-[var(--text)] transition-colors whitespace-nowrap"
          >
            <span>LIVE PORTFOLIO</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={logoutAdmin}
            data-cursor="EXIT"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono-custom text-red-400 hover:text-red-300 border border-red-900/50 hover:bg-red-500/10 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">LOGOUT</span>
          </button>
        </div>
      </div>
    </header>
  );
}
