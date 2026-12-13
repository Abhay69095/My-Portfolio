import { useState, useEffect } from 'react';
import { PortfolioProvider, usePortfolio } from './context/PortfolioContext';
import CustomCursor from './components/CustomCursor';
import Loader from './components/Loader';
import ScrollProgress from './components/ScrollProgress';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Introduction from './components/Introduction';
import Marquee from './components/Marquee';
import SelectedWork from './components/SelectedWork';
import Skills from './components/Skills';
import Journey from './components/Journey';
import Certifications from './components/Certifications';
import AboutMore from './components/AboutMore';
import ResumeCTA from './components/ResumeCTA';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';
import AdminPage from './components/admin/AdminPage';
import ProjectsPage from './components/ProjectsPage';
import SEOHead from './components/SEOHead';
import PricingSection from './components/pricing/PricingSection';

function getInitialView(): 'portfolio' | 'projects' | 'admin' {
  if (typeof window === 'undefined') return 'portfolio';
  if (window.location.hash === '#admin') return 'admin';
  if (window.location.hash === '#projects') return 'projects';
  return 'portfolio';
}

function PortfolioApp() {
  const { settings } = usePortfolio();
  const [loading, setLoading] = useState(true);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [currentView, setCurrentView] = useState<'portfolio' | 'projects' | 'admin'>(getInitialView);

  // Listen to hash changes (e.g. #admin, #projects)
  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#admin') {
        setCurrentView('admin');
      } else if (window.location.hash === '#projects') {
        setCurrentView('projects');
      } else {
        setCurrentView('portfolio');
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Sync document title with settings
  useEffect(() => {
    if (settings.seoTitle) {
      document.title = settings.seoTitle;
    }
  }, [settings.seoTitle]);

  const handleOpenProjects = () => {
    window.location.hash = '#projects';
    setCurrentView('projects');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateHome = (sectionId?: string) => {
    window.location.hash = sectionId ? `#${sectionId}` : '';
    setCurrentView('portfolio');
    if (sectionId) {
      setTimeout(() => {
        const target = document.getElementById(sectionId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleOpenAdmin = () => {
    window.location.hash = '#admin';
    setCurrentView('admin');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToPublic = () => {
    window.location.hash = '';
    setCurrentView('portfolio');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (currentView === 'admin') {
    return (
      <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] transition-colors duration-300">
        <SEOHead />
        <CustomCursor />
        <AdminPage
          onBackToPublic={handleBackToPublic}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] transition-colors duration-300 relative selection:bg-[#A34B32] selection:text-[#FAFAF7]">
      {/* Dynamic SEO, Open Graph & Social Card Injector */}
      <SEOHead />

      {/* Initial Loading Sequence */}
      {loading && <Loader onComplete={() => setLoading(false)} />}

      {/* Custom Spring Cursor */}
      <CustomCursor />

      {/* Background Interactive Portfolio Content (Hidden when printing Resume) */}
      <div className={resumeOpen ? "print:hidden" : ""}>
        {/* Top Scroll Progress Indicator */}
        <ScrollProgress />

        {/* Minimal Sticky Top Navigation */}
        <Navbar
          currentView={currentView === 'projects' ? 'projects' : 'portfolio'}
          onOpenProjects={handleOpenProjects}
          onNavigateHome={handleNavigateHome}
          onOpenResume={() => setResumeOpen(true)}
          onOpenAdmin={handleOpenAdmin}
        />

        {/* Main Content Flow */}
        {currentView === 'projects' ? (
          <main id="main-content">
            <ProjectsPage onBackToHome={() => handleNavigateHome()} />
          </main>
        ) : (
          <main id="main-content">
            <Hero />
            <Introduction />
            <Marquee />
            <SelectedWork onViewAllProjects={handleOpenProjects} />
            <PricingSection />
            <Skills />
            <Journey />
            <Certifications />
            <AboutMore />
            <ResumeCTA onOpenResume={() => setResumeOpen(true)} />
            <Contact />
          </main>
        )}

        {/* Minimal Architectural Footer with CMS Console link */}
        <Footer
          onOpenProjects={handleOpenProjects}
          onOpenAdmin={handleOpenAdmin}
        />
      </div>

      {/* Curriculum Vitae Modal */}
      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <PortfolioProvider>
      <PortfolioApp />
    </PortfolioProvider>
  );
}
