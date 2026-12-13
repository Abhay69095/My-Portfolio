import { useState } from 'react';
import { Mail, MailOpen, Trash2, Reply, CheckCheck, Clock, User, Filter, Copy, Check, AlertCircle } from 'lucide-react';
import { usePortfolio, ContactMessage } from '../../context/PortfolioContext';

export default function AdminMessages() {
  const { messages, markMessageRead, deleteMessage } = usePortfolio();
  const [filter, setFilter] = useState<'ALL' | 'UNREAD'>('ALL');
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [copiedEmailId, setCopiedEmailId] = useState<string | null>(null);

  const filtered = filter === 'ALL' ? messages : messages.filter((m) => !m.read);
  const unreadCount = messages.filter((m) => !m.read).length;

  const handleReply = (msg: ContactMessage) => {
    markMessageRead(msg.id, true);
  };

  const handleConfirmDelete = (id: string) => {
    deleteMessage(id);
    setDeletingId(null);
  };

  const handleCopyEmail = (id: string, email: string) => {
    navigator.clipboard.writeText(email);
    setCopiedEmailId(id);
    setTimeout(() => setCopiedEmailId(null), 2000);
  };

  const handleMarkAllRead = () => {
    messages.forEach((msg) => {
      if (!msg.read) {
        markMessageRead(msg.id, true);
      }
    });
  };

  return (
    <div className="space-y-8">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-[var(--border)] gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono-custom text-[#A34B32] uppercase mb-1">
            <span>INBOUND COMMUNICATION</span>
            <span>·</span>
            <span>{messages.length} TOTAL INQUIRIES ({unreadCount} UNREAD)</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-sans-custom uppercase tracking-tight text-[var(--text)]">
            CONTACT INBOX
          </h2>
        </div>

        {/* Filter Controls & Bulk Action */}
        <div className="flex flex-wrap items-center gap-2">
          {unreadCount > 0 && (
            <button
              onClick={handleMarkAllRead}
              className="px-3 py-1.5 text-xs font-mono-custom border border-[var(--border)] hover:border-[#A34B32] text-[var(--text)] hover:text-[#A34B32] transition-colors flex items-center gap-1.5"
            >
              <CheckCheck className="w-3.5 h-3.5" />
              <span>MARK ALL READ</span>
            </button>
          )}

          <div className="flex items-center gap-1 p-1 bg-[var(--bg-secondary)] border border-[var(--border)]">
            <button
              onClick={() => setFilter('ALL')}
              className={`px-3 py-1.5 text-xs font-mono-custom transition-colors ${
                filter === 'ALL'
                  ? 'bg-[var(--text)] text-[var(--bg)] font-bold'
                  : 'text-[var(--muted)] hover:text-[var(--text)]'
              }`}
            >
              ALL ({messages.length})
            </button>
            <button
              onClick={() => setFilter('UNREAD')}
              className={`px-3 py-1.5 text-xs font-mono-custom transition-colors ${
                filter === 'UNREAD'
                  ? 'bg-[var(--text)] text-[var(--bg)] font-bold'
                  : 'text-[var(--muted)] hover:text-[var(--text)]'
              }`}
            >
              UNREAD ({unreadCount})
            </button>
          </div>
        </div>
      </div>

      {/* Messages List */}
      {filtered.length === 0 ? (
        <div className="p-16 text-center bg-[var(--card-bg)] border border-[var(--border)]">
          <MailOpen className="w-8 h-8 text-[var(--muted)] mx-auto mb-3" />
          <h3 className="text-sm font-bold font-sans-custom uppercase tracking-wider text-[var(--text)]">
            NO MESSAGES FOUND
          </h3>
          <p className="text-xs font-mono-custom text-[var(--muted)] mt-1">
            {filter === 'UNREAD' ? 'All received messages have been marked as read.' : 'Your inbox is clear. Messages from the contact and website plan inquiry forms will appear here.'}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((msg, idx) => (
            <div
              key={msg.id ? `msg-${msg.id}` : `msg-${idx}-${msg.timestamp || 'item'}`}
              className={`p-6 bg-[var(--card-bg)] border transition-all ${
                !msg.read
                  ? 'border-[#A34B32] shadow-xs'
                  : 'border-[var(--border)]'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 mb-3 border-b border-[var(--border)]">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-[var(--bg-secondary)] border border-[var(--border)] flex items-center justify-center font-bold text-xs font-mono-custom text-[var(--text)]">
                    {msg.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold font-sans-custom uppercase text-[var(--text)]">
                        {msg.name}
                      </span>
                      {!msg.read && (
                        <span className="px-1.5 py-0.5 text-[9px] font-mono-custom bg-[#A34B32] text-white uppercase tracking-wider font-semibold">
                          NEW
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 mt-0.5">
                      <a
                        href={`mailto:${msg.email}?subject=${encodeURIComponent(`Re: Inquiry from ${msg.name}`)}`}
                        className="text-xs font-mono-custom text-[#A34B32] hover:underline"
                      >
                        {msg.email}
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopyEmail(msg.id, msg.email)}
                        className="text-[var(--muted)] hover:text-[var(--text)] transition-colors p-0.5"
                        title="Copy email address"
                      >
                        {copiedEmailId === msg.id ? (
                          <Check className="w-3 h-3 text-emerald-500" />
                        ) : (
                          <Copy className="w-3 h-3" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-xs font-mono-custom text-[var(--muted)]">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{msg.timestamp}</span>
                </div>
              </div>

              {/* Message Body */}
              <div className="py-2 text-sm text-[var(--text)] font-sans-custom leading-relaxed whitespace-pre-line bg-[var(--bg-secondary)]/50 p-4 border border-[var(--border)]">
                {msg.message}
              </div>

              {/* Action Buttons */}
              <div className="mt-4 pt-3 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => markMessageRead(msg.id, !msg.read)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[var(--border)] hover:border-[var(--text)] text-xs font-mono-custom text-[var(--text)] transition-colors"
                  >
                    {msg.read ? (
                      <>
                        <Mail className="w-3.5 h-3.5 text-[var(--muted)]" />
                        <span>MARK UNREAD</span>
                      </>
                    ) : (
                      <>
                        <CheckCheck className="w-3.5 h-3.5 text-[#A34B32]" />
                        <span>MARK AS READ</span>
                      </>
                    )}
                  </button>

                  {deletingId === msg.id ? (
                    <div className="flex items-center gap-1.5 p-1 bg-red-500/10 border border-red-500/30">
                      <span className="text-[11px] font-mono-custom text-red-500 font-bold px-1">DELETE INQUIRY?</span>
                      <button
                        onClick={() => handleConfirmDelete(msg.id)}
                        className="px-2 py-0.5 bg-red-600 text-white text-[10px] font-mono-custom font-bold uppercase hover:bg-red-700 transition-colors"
                      >
                        YES, DELETE
                      </button>
                      <button
                        onClick={() => setDeletingId(null)}
                        className="px-2 py-0.5 border border-[var(--border)] text-[var(--text)] text-[10px] font-mono-custom uppercase hover:bg-[var(--bg)] transition-colors"
                      >
                        CANCEL
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => setDeletingId(msg.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-red-900/40 text-red-400 hover:bg-red-500/10 text-xs font-mono-custom transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>DELETE</span>
                    </button>
                  )}
                </div>

                <a
                  href={`mailto:${msg.email}?subject=${encodeURIComponent(`Re: Inquiry from ${msg.name}`)}`}
                  onClick={() => handleReply(msg)}
                  className="inline-flex items-center gap-2 px-4 py-1.5 bg-[var(--text)] text-[var(--bg)] hover:bg-[#A34B32] hover:text-white text-xs font-mono-custom font-semibold transition-colors"
                >
                  <Reply className="w-3.5 h-3.5" />
                  <span>REPLY VIA EMAIL</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
