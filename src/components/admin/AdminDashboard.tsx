import { motion } from 'motion/react';
import {
  FolderKanban,
  Wrench,
  Award,
  Mail,
  Eye,
  FileText,
  Plus,
  ArrowUpRight,
  Clock,
  Sparkles,
  ExternalLink,
} from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { PORTRAIT_ASSET } from '../../data/portfolioData';

interface AdminDashboardProps {
  onNavigate: (tab: string) => void;
}

export default function AdminDashboard({ onNavigate }: AdminDashboardProps) {
  const {
    projects,
    skills,
    certifications,
    messages,
    portfolioViews,
    settings,
    profile,
  } = usePortfolio();

  const totalSkills = skills.reduce((acc, cat) => acc + cat.skills.length, 0);
  const unreadMessages = messages.filter((m) => !m.read);

  const stats = [
    {
      label: 'TOTAL PROJECTS',
      value: projects.length,
      unit: 'items',
      icon: FolderKanban,
      actionTab: 'projects',
      sub: `${projects.filter((p) => p.category === 'SAP').length} SAP / ${
        projects.filter((p) => p.category === 'FULL STACK').length
      } Full-Stack`,
    },
    {
      label: 'TECHNOLOGIES',
      value: totalSkills,
      unit: 'skills',
      icon: Wrench,
      actionTab: 'skills',
      sub: `${skills.length} core categories`,
    },
    {
      label: 'CERTIFICATIONS',
      value: certifications.length,
      unit: 'credentials',
      icon: Award,
      actionTab: 'certifications',
      sub: 'Verified industry/academic',
    },
    {
      label: 'MESSAGE INBOX',
      value: messages.length,
      unit: 'inquiries',
      icon: Mail,
      actionTab: 'messages',
      highlight: unreadMessages.length > 0,
      sub: `${unreadMessages.length} unread message${unreadMessages.length === 1 ? '' : 's'}`,
    },
    {
      label: 'PORTFOLIO VIEWS',
      value: portfolioViews.toLocaleString(),
      unit: 'impressions',
      icon: Eye,
      actionTab: 'dashboard',
      sub: 'Live visitor telemetry',
    },
    {
      label: 'RESUME STATUS',
      value: settings.resumeStatus,
      unit: 'state',
      icon: FileText,
      actionTab: 'profile',
      sub: `Updated: ${settings.lastUpdated}`,
    },
  ];

  return (
    <div className="space-y-12">
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-[var(--border)]">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono-custom text-[#A34B32] uppercase mb-1">
            <span className="w-2 h-2 rounded-full bg-[#A34B32]" />
            <span>EXECUTIVE OVERVIEW</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-sans-custom uppercase tracking-tight text-[var(--text)]">
            SYSTEM DASHBOARD
          </h2>
        </div>

        {/* Quick Launch Actions */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => onNavigate('projects')}
            data-cursor="NEW"
            className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--text)] text-[var(--bg)] text-xs font-mono-custom font-semibold tracking-wider hover:bg-[#A34B32] transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>ADD PROJECT</span>
          </button>

          <button
            onClick={() => onNavigate('messages')}
            className="inline-flex items-center gap-2 px-4 py-2 border border-[var(--border)] hover:border-[var(--text)] text-xs font-mono-custom text-[var(--text)] transition-colors"
          >
            <Mail className="w-3.5 h-3.5 text-[#A34B32]" />
            <span>CHECK INBOX ({unreadMessages.length})</span>
          </button>
        </div>
      </div>

      {/* 6 Key Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={`metric-${stat.label || idx}`}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              onClick={() => {
                if (stat.actionTab !== 'dashboard') {
                  onNavigate(stat.actionTab);
                }
              }}
              className="p-6 bg-[var(--card-bg)] border border-[var(--border)] hover:border-[#A34B32] transition-colors cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-[var(--border)]">
                  <span className="text-[11px] font-mono-custom tracking-wider text-[var(--muted)] uppercase">
                    {stat.label}
                  </span>
                  <Icon className="w-4 h-4 text-[#A34B32] group-hover:scale-110 transition-transform" />
                </div>

                <div className="flex items-baseline gap-2 mt-2">
                  <span className="text-3xl sm:text-4xl font-bold font-sans-custom tracking-tight text-[var(--text)] tabular-nums">
                    {stat.value}
                  </span>
                  <span className="text-xs font-mono-custom text-[var(--muted)]">
                    {stat.unit}
                  </span>
                </div>
              </div>

              <div className="mt-6 pt-3 border-t border-[var(--border)] flex items-center justify-between text-xs font-mono-custom text-[var(--muted)]">
                <span>{stat.sub}</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 text-[#A34B32] transition-opacity" />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Split Section: Recent Inquiries + Quick Profile Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Recent Inquiries (Cols 1-7) */}
        <div className="lg:col-span-7 p-6 sm:p-8 bg-[var(--card-bg)] border border-[var(--border)]">
          <div className="flex items-center justify-between pb-4 mb-6 border-b border-[var(--border)]">
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#A34B32]" />
              <h3 className="text-sm font-bold font-sans-custom uppercase tracking-wider text-[var(--text)]">
                RECENT CONTACT INQUIRIES
              </h3>
            </div>
            <button
              onClick={() => onNavigate('messages')}
              className="text-xs font-mono-custom text-[#A34B32] hover:underline"
            >
              VIEW ALL ({messages.length}) →
            </button>
          </div>

          {messages.length === 0 ? (
            <div className="py-12 text-center text-xs font-mono-custom text-[var(--muted)]">
              No message submissions recorded yet.
            </div>
          ) : (
            <div className="space-y-4">
              {messages.slice(0, 3).map((msg, idx) => (
                <div
                  key={msg.id ? `recent-${msg.id}` : `recent-${idx}-${msg.timestamp || msg.name || 'item'}`}
                  onClick={() => onNavigate('messages')}
                  className={`p-4 border transition-colors cursor-pointer ${
                    !msg.read
                      ? 'border-[#A34B32]/40 bg-[#A34B32]/5'
                      : 'border-[var(--border)] bg-[var(--bg-secondary)]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-xs font-bold font-sans-custom text-[var(--text)]">
                      {msg.name}
                    </span>
                    <span className="text-[10px] font-mono-custom text-[var(--muted)]">
                      {msg.timestamp}
                    </span>
                  </div>
                  <div className="text-[11px] font-mono-custom text-[#A34B32] mb-2">
                    {msg.email}
                  </div>
                  <p className="text-xs text-[var(--muted)] line-clamp-2">
                    {msg.message}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Live Profile Specs & Quick Settings (Cols 8-12) */}
        <div className="lg:col-span-5 p-6 sm:p-8 bg-[var(--card-bg)] border border-[var(--border)] space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-[var(--border)]">
            <h3 className="text-sm font-bold font-sans-custom uppercase tracking-wider text-[var(--text)]">
              SYSTEM CONFIGURATION
            </h3>
            <span className="text-[10px] font-mono-custom text-[#A34B32]">v2026.1</span>
          </div>

          {/* Profile Identity Lockup */}
          <div className="flex items-center gap-4 pb-2 border-b border-[var(--border)]">
            <div className="w-12 h-12 bg-[var(--bg-secondary)] border border-[var(--border)] overflow-hidden shrink-0">
              <img
                src={profile.avatar?.trim() || profile.portrait?.trim() || PORTRAIT_ASSET}
                alt={profile.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <div className="text-sm font-bold font-sans-custom uppercase text-[var(--text)]">
                {profile.name}
              </div>
              <div className="text-[11px] font-mono-custom text-[#A34B32]">
                {profile.role}
              </div>
            </div>
          </div>

          <div className="space-y-3 text-xs font-mono-custom">
            <div className="flex items-center justify-between py-2 border-b border-[var(--border)]">
              <span className="text-[var(--muted)]">Candidate</span>
              <span className="text-[var(--text)] font-semibold">{profile.name}</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-[var(--border)]">
              <span className="text-[var(--muted)]">Core Focus</span>
              <span className="text-[var(--text)] font-semibold">Web + SAP ABAP</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-[var(--border)]">
              <span className="text-[var(--muted)]">Location</span>
              <span className="text-[var(--text)]">{profile.location}</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-[var(--border)]">
              <span className="text-[var(--muted)]">Availability</span>
              <span className="text-emerald-400 font-semibold">{profile.availability}</span>
            </div>
          </div>

          <div className="pt-2 flex flex-col gap-2">
            <button
              onClick={() => onNavigate('profile')}
              className="w-full py-2.5 px-4 bg-[var(--bg-secondary)] border border-[var(--border)] hover:border-[var(--text)] text-xs font-mono-custom text-[var(--text)] transition-colors text-center"
            >
              EDIT PROFILE & RESUME METRICS
            </button>
            <button
              onClick={() => onNavigate('settings')}
              className="w-full py-2.5 px-4 border border-[var(--border)] hover:border-[var(--text)] text-xs font-mono-custom text-[var(--muted)] hover:text-[var(--text)] transition-colors text-center"
            >
              SITE SETTINGS & MARQUEE ENGINE
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
