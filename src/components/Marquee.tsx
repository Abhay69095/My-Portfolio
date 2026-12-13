import { usePortfolio } from '../context/PortfolioContext';

export default function Marquee() {
  const { settings } = usePortfolio();
  const items = settings.marqueeItems;

  return (
    <div
      aria-label="Technology and domain ticker"
      className="py-6 md:py-8 overflow-hidden bg-[var(--bg-secondary)] select-none"
    >
      <div className="animate-marquee flex items-center gap-10 whitespace-nowrap">
        {/* First repetition */}
        {items.map((item, idx) => (
          <div key={`m1-${idx}`} className="flex items-center gap-10">
            <span className="text-sm md:text-base font-mono-custom tracking-[0.2em] font-medium text-[var(--text)] uppercase">
              {item}
            </span>
            <span className="text-[#A34B32] text-xs font-serif-custom select-none">
              ✦
            </span>
          </div>
        ))}
        {/* Duplicate repetition for seamless loop */}
        {items.map((item, idx) => (
          <div key={`m2-${idx}`} className="flex items-center gap-10">
            <span className="text-sm md:text-base font-mono-custom tracking-[0.2em] font-medium text-[var(--text)] uppercase">
              {item}
            </span>
            <span className="text-[#A34B32] text-xs font-serif-custom select-none">
              ✦
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
