import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  LayoutDashboard,
  FolderKanban,
  Wrench,
  Milestone,
  Award,
  Mail,
  User,
  Sliders,
  ArrowLeft,
} from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import AdminLogin from './AdminLogin';
import AdminHeader from './AdminHeader';
import AdminDashboard from './AdminDashboard';
import AdminProjects from './AdminProjects';
import AdminSkills from './AdminSkills';
import AdminTimeline from './AdminTimeline';
import AdminCertifications from './AdminCertifications';
import AdminMessages from './AdminMessages';
import AdminProfile from './AdminProfile';
import AdminSettings from './AdminSettings';

interface AdminPageProps {
  onBackToPublic: () => void;
}

export type AdminTab =
  | 'dashboard'
  | 'projects'
  | 'skills'
  | 'timeline'
  | 'certifications'
  | 'messages'
  | 'profile'
  | 'settings';

export default function AdminPage({ onBackToPublic }: AdminPageProps) {
  const { isAdminAuthenticated, messages } = usePortfolio();
  const [currentTab, setCurrentTab] = useState<AdminTab>('dashboard');

  const unreadMessagesCount = messages.filter((m) => !m.read).length;

  if (!isAdminAuthenticated) {
    return <AdminLogin onBackToPublic={onBackToPublic} />;
  }

  const tabs: { id: AdminTab; label: string; icon: React.ElementType; badge?: number }[] = [
    { id: 'dashboard', label: 'DASHBOARD', icon: LayoutDashboard },
    { id: 'projects', label: 'PROJECTS', icon: FolderKanban },
    { id: 'skills', label: 'SKILLS', icon: Wrench },
    { id: 'timeline', label: 'JOURNEY', icon: Milestone },
    { id: 'certifications', label: 'CERTIFICATES', icon: Award },
    { id: 'messages', label: 'MESSAGES', icon: Mail, badge: unreadMessagesCount },
    { id: 'profile', label: 'PROFILE', icon: User },
    { id: 'settings', label: 'SETTINGS', icon: Sliders },
  ];

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] flex flex-col justify-between selection:bg-[#A34B32] selection:text-[#FAFAF7]">
      {/* Admin Top Bar */}
      <AdminHeader
        onBackToPublic={onBackToPublic}
      />

      <div className="max-w-[1400px] w-full mx-auto px-6 md:px-10 py-8 flex-1">
        {/* Navigation Tabs Bar */}
        <div className="border-b border-[var(--border)] mb-10 overflow-x-auto scrollbar-none">
          <nav className="flex items-center gap-1 sm:gap-2 min-w-max pb-px">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = currentTab === tab.id;

              return (
                <button
                  key={tab.id}
                  onClick={() => setCurrentTab(tab.id)}
                  data-cursor="TAB"
                  className={`relative flex items-center gap-2 px-3 sm:px-4 py-3 text-xs font-mono-custom tracking-wider transition-colors ${
                    isActive
                      ? 'text-[var(--text)] font-bold'
                      : 'text-[var(--muted)] hover:text-[var(--text)]'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#A34B32]' : ''}`} />
                  <span>{tab.label}</span>

                  {Boolean(tab.badge && tab.badge > 0) && (
                    <span className="px-1.5 py-0.2 text-[9px] font-bold bg-[#A34B32] text-white rounded-full">
                      {tab.badge}
                    </span>
                  )}

                  {isActive && (
                    <motion.div
                      layoutId="adminActiveTabLine"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#A34B32]"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Tab Content Panes */}
        <motion.div
          key={currentTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
        >
          {currentTab === 'dashboard' && (
            <AdminDashboard onNavigate={(tab) => setCurrentTab(tab as AdminTab)} />
          )}
          {currentTab === 'projects' && <AdminProjects />}
          {currentTab === 'skills' && <AdminSkills />}
          {currentTab === 'timeline' && <AdminTimeline />}
          {currentTab === 'certifications' && <AdminCertifications />}
          {currentTab === 'messages' && <AdminMessages />}
          {currentTab === 'profile' && <AdminProfile />}
          {currentTab === 'settings' && <AdminSettings />}
        </motion.div>
      </div>

      {/* Admin Bottom Footer */}
      <footer className="py-6 px-6 md:px-10 border-t border-[var(--border)] bg-[var(--bg-secondary)] text-xs font-mono-custom text-[var(--muted)]">
        <div className="max-w-[1400px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="font-bold text-[var(--text)]">ABHAY SONONE</span>
            <span>·</span>
            <span>PORTFOLIO CMS ENGINE</span>
            <span>·</span>
            <span>DATA PERSISTED LOCALLY</span>
          </div>

          <button
            onClick={onBackToPublic}
            className="hover:text-[var(--text)] transition-colors underline"
          >
            ← RETURN TO PUBLIC SITE
          </button>
        </div>
      </footer>
    </div>
  );
}
