import { ArrowRight } from 'lucide-react';

interface NotFoundProps {
  onBackHome: () => void;
}

export default function NotFound({ onBackHome }: NotFoundProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center bg-[var(--bg)] text-[var(--text)]">
      <div className="text-xs font-mono-custom tracking-[0.25em] text-[#A34B32] uppercase mb-4">
        404 ERROR // NOT FOUND
      </div>
      <h1 className="text-6xl sm:text-8xl font-bold font-sans-custom uppercase tracking-tighter mb-4">
        LOST IN SPACE.
      </h1>
      <p className="text-base text-[var(--muted)] font-mono-custom max-w-md mb-8">
        Looks like this page took a wrong turn or doesn't exist in the project registry.
      </p>
      <button
        onClick={onBackHome}
        data-cursor="HOME"
        className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--text)] text-[var(--bg)] font-mono-custom text-xs font-bold tracking-widest uppercase hover:bg-[#A34B32] transition-colors"
      >
        <span>BACK HOME</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
}
