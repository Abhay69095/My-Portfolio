import { useState } from 'react';
import { motion } from 'motion/react';
import { Lock, ArrowRight, ShieldCheck, ArrowLeft, ShieldAlert, LogOut } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';

interface AdminLoginProps {
  onBackToPublic: () => void;
}

export default function AdminLogin({ onBackToPublic }: AdminLoginProps) {
  const { currentUser, loginWithGoogle, logoutAdmin, isAdminAuthenticated } = usePortfolio();
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleGoogleSignIn = async () => {
    setIsSigningIn(true);
    setErrorMessage(null);
    try {
      const result = await loginWithGoogle();
      if (!result.success && result.error) {
        setErrorMessage(result.error);
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Google authentication encountered an unexpected error.';
      setErrorMessage(msg);
    } finally {
      setIsSigningIn(false);
    }
  };

  const isCurrentAccountUnauthorized = currentUser && !isAdminAuthenticated;

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] flex flex-col justify-between p-6 sm:p-12 relative overflow-hidden">
      {/* Background Architectural Grid */}
      <div className="absolute inset-0 architectural-grid opacity-30 pointer-events-none" />

      {/* Top Bar */}
      <div className="relative z-10 flex items-center justify-between max-w-4xl w-full mx-auto pb-6 border-b border-[var(--border)]">
        <button
          onClick={onBackToPublic}
          data-cursor="BACK"
          className="inline-flex items-center gap-2 text-xs font-mono-custom text-[var(--muted)] hover:text-[var(--text)] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>RETURN TO PORTFOLIO</span>
        </button>

        <div className="flex items-center gap-2 text-[11px] font-mono-custom text-[#A34B32] font-semibold tracking-widest">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>RESTRICTED PORTAL // ACCESS CONTROL</span>
        </div>
      </div>

      {/* Login Card */}
      <div className="relative z-10 max-w-md w-full mx-auto my-auto py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="p-8 sm:p-10 bg-[var(--card-bg)] border border-[var(--border)] shadow-xl relative"
        >
          {/* Architectural Badge */}
          <div className="w-12 h-12 bg-[var(--bg-secondary)] border border-[var(--border)] flex items-center justify-center mb-6 text-[#A34B32]">
            <Lock className="w-5 h-5" />
          </div>

          <div className="text-xs font-mono-custom tracking-[0.2em] text-[#A34B32] uppercase mb-1">
            SECURE ACCESS
          </div>
          <h2 className="text-2xl font-bold font-sans-custom uppercase tracking-tight text-[var(--text)]">
            ADMIN CONSOLE
          </h2>
          <p className="mt-2 text-xs text-[var(--muted)] font-mono-custom leading-relaxed">
            Please sign in with your authorized administrator Google account to manage portfolio data and inquiries.
          </p>

          {/* Error Message Alert */}
          {(errorMessage || isCurrentAccountUnauthorized) && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 p-4 bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-mono-custom flex items-start gap-3"
            >
              <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
              <div className="space-y-1.5 flex-1">
                <div className="font-bold uppercase tracking-wider">ACCESS DENIED</div>
                <p className="text-[11px] leading-relaxed">
                  {errorMessage || 'This Google account does not have administrator privileges for this console.'}
                </p>
              </div>
            </motion.div>
          )}

          {/* Authentication Actions */}
          <div className="mt-8 space-y-4">
            {isCurrentAccountUnauthorized && (
              <button
                type="button"
                onClick={logoutAdmin}
                className="w-full py-2.5 px-4 border border-[var(--border)] hover:border-red-500 text-red-500 text-xs font-mono-custom font-bold uppercase transition-colors flex items-center justify-center gap-2 bg-[var(--bg)]"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>SIGN OUT / SWITCH ACCOUNT</span>
              </button>
            )}

            <button
              type="button"
              disabled={isSigningIn}
              onClick={handleGoogleSignIn}
              data-cursor="LOGIN"
              className="w-full py-3.5 px-6 bg-[var(--text)] text-[var(--bg)] font-mono-custom text-xs font-bold tracking-widest uppercase hover:bg-[#A34B32] transition-colors flex items-center justify-center gap-3 group disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
            >
              <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                />
              </svg>
              <span>{isSigningIn ? 'CONNECTING TO GOOGLE AUTH...' : 'SIGN IN WITH GOOGLE'}</span>
              <ArrowRight className="w-4 h-4 transform transition-transform group-hover:translate-x-1" />
            </button>

            <div className="pt-2 text-center">
              <span className="text-[10px] font-mono-custom text-[var(--muted)]">
                AUTHENTICATED VIA GOOGLE OAUTH 2.0
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Footer info */}
      <div className="relative z-10 text-center max-w-4xl w-full mx-auto pt-6 border-t border-[var(--border)] text-[11px] font-mono-custom text-[var(--muted)]">
        ABHAY SONONE // ARCHITECTURAL PORTFOLIO SYSTEM · RESTRICTED ACCESS
      </div>
    </div>
  );
}
