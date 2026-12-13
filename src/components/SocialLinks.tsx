import { ArrowUpRight } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

export default function SocialLinks() {
  const { profile } = usePortfolio();
  const links = [
    { label: 'GITHUB', href: profile.github, handle: '@Abhay69095' },
    { label: 'LINKEDIN', href: profile.linkedin, handle: profile.name },
    { label: 'YOUTUBE', href: profile.youtube, handle: '@itsabhay004' },
  ];

  return (
    <div className="pt-8 border-t border-[var(--border)]">
      <div className="text-[11px] font-mono-custom tracking-[0.2em] text-[#A34B32] uppercase mb-4">
        EXTERNAL CHANNELS
      </div>
      <div className="flex flex-col sm:flex-row sm:items-center gap-6 md:gap-12">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noreferrer"
            data-cursor="OPEN"
            className="group inline-flex items-center gap-2 text-xs md:text-sm font-mono-custom font-semibold tracking-wider text-[var(--text)] hover:text-[#A34B32] transition-colors"
          >
            <span>{link.label}</span>
            <span className="text-[var(--muted)] font-normal hidden md:inline">
              ({link.handle})
            </span>
            <ArrowUpRight className="w-4 h-4 text-[#A34B32] transform transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </a>
        ))}
      </div>
    </div>
  );
}
