import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu as MenuIcon, X, ArrowUpRight, Settings } from 'lucide-react';

interface NavbarProps {
  currentView?: 'portfolio' | 'projects';
  onOpenProjects?: () => void;
  onNavigateHome?: (sectionId?: string) => void;
  onOpenResume: () => void;
  onOpenAdmin?: () => void;
}

const NAV_LINKS = [
  { label: 'WORK', href: '#work', number: '01' },
  { label: 'PROJECTS', href: '#projects', number: '02' },
  { label: 'ABOUT', href: '#about', number: '03' },
  { label: 'PLANS', href: '#plans', number: '04' },
  { label: 'SKILLS', href: '#skills', number: '05' },
  { label: 'JOURNEY', href: '#journey', number: '06' },
  { label: 'CONTACT', href: '#contact', number: '07' },
];

// Sections in actual DOM page order for accurate scroll-spy
const DOM_SECTIONS = ['about', 'work', 'plans', 'skills', 'journey', 'contact'];

export default function Navbar({
  currentView = 'portfolio',
  onOpenProjects,
  onNavigateHome,
  onOpenResume,
  onOpenAdmin,
}: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  // Ref to lock scroll-spy during programmatic smooth scrolling (prevents jumping to intermediate sections)
  const isProgrammaticScrollRef = useRef(false);
  const scrollTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      // Skip scroll-spy calculation if user just clicked a nav link and page is smooth-scrolling to it
      if (isProgrammaticScrollRef.current) return;

      // In Hero section at the top of the page
      if (window.scrollY < 200) {
        setActiveSection('hero');
        return;
      }

      // Check if scrolled near the bottom of the page (activates Contact reliably)
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80) {
        setActiveSection('contact');
        return;
      }

      // Detect which section is currently active based on viewport visibility
      let visibleSection = '';
      for (const section of DOM_SECTIONS) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          // Active when the section occupies the focal viewing zone of the viewport
          if (rect.top <= window.innerHeight * 0.4 && rect.bottom >= window.innerHeight * 0.2) {
            visibleSection = section;
          }
        }
      }

      if (visibleSection) {
        setActiveSection(visibleSection);
      }
    };

    // User interaction (wheel or touch) cancels programmatic lock immediately
    const handleUserInteraction = () => {
      isProgrammaticScrollRef.current = false;
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
    };

    const handleScrollEnd = () => {
      isProgrammaticScrollRef.current = false;
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('wheel', handleUserInteraction, { passive: true });
    window.addEventListener('touchstart', handleUserInteraction, { passive: true });
    window.addEventListener('scrollend', handleScrollEnd, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('wheel', handleUserInteraction);
      window.removeEventListener('touchstart', handleUserInteraction);
      window.removeEventListener('scrollend', handleScrollEnd);
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
    };
  }, []);

  const handleLinkClick = (href: string) => {
    setMobileMenuOpen(false);
    const sectionId = href.replace('#', '');

    if (sectionId === 'projects') {
      if (onOpenProjects) {
        onOpenProjects();
      }
      return;
    }

    if (currentView !== 'portfolio' && onNavigateHome) {
      onNavigateHome(sectionId);
      return;
    }

    // Immediately set active section so the underline glides straight to the clicked tab
    setActiveSection(sectionId);

    // Lock scroll-spy while smooth scrolling to prevent it flickering through intermediate sections
    isProgrammaticScrollRef.current = true;
    if (scrollTimeoutRef.current) {
      clearTimeout(scrollTimeoutRef.current);
    }
    scrollTimeoutRef.current = setTimeout(() => {
      isProgrammaticScrollRef.current = false;
    }, 900);

    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'py-3.5 bg-[var(--bg)]/90 backdrop-blur-md border-b border-[var(--border)] shadow-xs'
            : 'py-6 bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-6 sm:px-4 md:px-12 flex items-center justify-between">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#"
            onClick={(e) => {
              if (currentView !== 'portfolio' && onNavigateHome) {
                e.preventDefault();
                onNavigateHome();
              }
            }}
            data-cursor="TOP"
            className="text-sm sm:mr-2 md:text-base font-bold tracking-[0.2em] font-sans-custom uppercase text-[var(--text)] hover:opacity-70 transition-opacity whitespace-nowrap"
          >
            ABHAY SONONE
          </a>

          {/* Zone 2: Clean navigation links */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-7 text-xs font-mono-custom tracking-widest text-[var(--muted)]">
            {NAV_LINKS.map((link) => {
              const linkId = link.href.replace('#', '');
              const isActive =
                currentView === 'projects'
                  ? linkId === 'projects'
                  : activeSection === linkId;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  data-cursor="GO"
                  className={`relative py-1 transition-colors hover:text-[var(--text)] whitespace-nowrap shrink-0 ${
                    isActive ? 'text-[var(--text)] font-semibold' : ''
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#A34B32]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Primary Actions (Resume & Admin) */}
          <div className="flex items-center gap-3">

            <button
              onClick={onOpenResume}
              data-cursor="CV"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-mono-custom font-medium tracking-wider text-[var(--text)] border border-[var(--border)] hover:border-[var(--text)] hover:bg-[var(--text)] hover:text-[var(--bg)] transition-all whitespace-nowrap"
            >
              <span>RESUME</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>

            {onOpenAdmin && (
              <button
                onClick={onOpenAdmin}
                data-cursor="ADMIN"
                title="Admin Console"
                className="hidden lg:inline-flex items-center gap-1 p-2 text-[var(--muted)] hover:text-[#A34B32] transition-colors rounded-sm border border-transparent hover:border-[var(--border)]"
              >
                <Settings className="w-4 h-4" />
              </button>
            )}

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
              data-cursor="MENU"
              className="md:hidden p-2 text-[var(--text)] border border-[var(--border)]"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Mobile Navigation Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-30 flex flex-col justify-between bg-[var(--bg)] px-8 pt-24 pb-12 md:hidden"
          >
            {/* Nav list */}
            <div className="flex flex-col gap-6 mt-6">
              <span className="text-xs font-mono-custom tracking-widest text-[#A34B32] uppercase">
                // NAVIGATION
              </span>
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 * idx, duration: 0.4 }}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  className="flex items-baseline gap-4 group border-b border-[var(--border)] pb-3"
                >
                  <span className="text-xs font-mono-custom text-[var(--muted)]">
                    {link.number}
                  </span>
                  <span className="text-2xl font-bold font-sans-custom tracking-tight text-[var(--text)] group-hover:text-[#A34B32] transition-colors">
                    {link.label}
                  </span>
                </motion.a>
              ))}
            </div>

            {/* Bottom Actions & Links */}
            <div className="flex flex-col gap-4 border-t border-[var(--border)] pt-6">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono-custom text-[var(--muted)]">
                  PALGHAR, MAHARASHTRA
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono-custom text-[#A34B32]">
                  <span className="w-2 h-2 rounded-full bg-[#A34B32] animate-pulse" />
                  AVAILABLE FOR WORK
                </span>
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenResume();
                  }}
                  className="inline-flex items-center gap-1 text-sm font-mono-custom font-semibold text-[var(--text)] underline"
                >
                  VIEW RESUME <ArrowUpRight className="w-4 h-4" />
                </button>

                <div className="flex items-center gap-4 text-xs font-mono-custom text-[var(--muted)]">
                  {onOpenAdmin && (
                    <>
                      <button
                        onClick={() => {
                          setMobileMenuOpen(false);
                          onOpenAdmin();
                        }}
                        className="hover:text-[#A34B32] uppercase font-semibold text-[#A34B32]"
                      >
                        ADMIN
                      </button>
                      <span>·</span>
                    </>
                  )}
                  <a
                    href="https://github.com/Abhay69095"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[var(--text)]"
                  >
                    GITHUB
                  </a>
                  <span>·</span>
                  <a
                    href="https://www.linkedin.com/in/abhay-sonone-4a79312b4/"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[var(--text)]"
                  >
                    LINKEDIN
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
