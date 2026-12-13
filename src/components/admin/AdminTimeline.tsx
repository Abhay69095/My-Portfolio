import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Pencil, Trash2, X, Calendar, GraduationCap } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { TimelineItem } from '../../data/portfolioData';

const ENTRY_TYPES: TimelineItem['type'][] = [
  'EDUCATION',
  'SIMULATION',
  'SPECIALIZATION',
];

export default function AdminTimeline() {
  const { timeline, addTimelineItem, updateTimelineItem, deleteTimelineItem } = usePortfolio();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  const [formData, setFormData] = useState<TimelineItem>({
    year: '2025',
    title: '',
    type: 'EDUCATION',
    institution: '',
    description: '',
  });

  const openAddModal = () => {
    setEditingIndex(null);
    setFormData({
      year: new Date().getFullYear().toString(),
      title: '',
      type: 'EDUCATION',
      institution: '',
      description: '',
    });
    setIsModalOpen(true);
  };

  const openEditModal = (idx: number, item: TimelineItem) => {
    setEditingIndex(idx);
    setFormData({ ...item });
    setIsModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingIndex !== null) {
      updateTimelineItem(editingIndex, formData);
    } else {
      addTimelineItem(formData);
    }
    setIsModalOpen(false);
  };

  const handleDelete = (index: number, _title: string) => {
    deleteTimelineItem(index);
  };

  return (
    <div className="space-y-8">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-[var(--border)] gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono-custom text-[#A34B32] uppercase mb-1">
            <span>JOURNEY ARCHIVE</span>
            <span>·</span>
            <span>{timeline.length} TIMELINE MILESTONES</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-sans-custom uppercase tracking-tight text-[var(--text)]">
            EXPERIENCE & EDUCATION
          </h2>
          <p className="mt-1 text-xs font-mono-custom text-[var(--muted)]">
            Chronological milestones verifying education, simulation, and enterprise focus.
          </p>
        </div>

        <button
          onClick={openAddModal}
          data-cursor="NEW"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[var(--text)] text-[var(--bg)] text-xs font-mono-custom font-semibold tracking-wider hover:bg-[#A34B32] transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>ADD MILESTONE</span>
        </button>
      </div>

      {/* Timeline List */}
      <div className="space-y-4">
        {timeline.map((item, idx) => (
          <div
            key={idx}
            className="p-6 bg-[var(--card-bg)] border border-[var(--border)] hover:border-[var(--text)] transition-colors flex flex-col md:flex-row md:items-center justify-between gap-6 group"
          >
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono-custom font-bold text-[#A34B32]">
                  {item.year}
                </span>
                <span className="text-[10px] font-mono-custom tracking-widest text-[var(--muted)] border border-[var(--border)] px-2 py-0.5 uppercase">
                  {item.type}
                </span>
              </div>

              <h3 className="text-base font-bold font-sans-custom uppercase tracking-tight text-[var(--text)]">
                {item.title}
              </h3>

              <div className="text-xs font-mono-custom text-[var(--muted)]">
                {item.institution}
              </div>

              <p className="text-xs text-[var(--muted)] font-sans-custom leading-relaxed">
                {item.description}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => openEditModal(idx, item)}
                className="p-2 border border-[var(--border)] hover:border-[var(--text)] text-[var(--text)] transition-colors"
              >
                <Pencil className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => handleDelete(idx, item.title)}
                className="p-2 border border-red-900/40 text-red-400 hover:bg-red-500/10 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Milestone Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            />

            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              className="relative w-full max-w-lg bg-[var(--bg)] border border-[var(--border)] p-6 sm:p-8 shadow-2xl z-10"
            >
              <div className="flex items-center justify-between pb-4 border-b border-[var(--border)] mb-6">
                <span className="text-xs font-mono-custom text-[#A34B32] font-semibold">
                  {editingIndex !== null ? 'UPDATE MILESTONE' : 'NEW JOURNEY MILESTONE'}
                </span>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="p-1.5 border border-[var(--border)] text-[var(--text)]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSave} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono-custom text-[var(--text)] uppercase mb-1">
                      Year / Period *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.year}
                      onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                      placeholder="e.g. 2025 or 2025–Present"
                      className="w-full px-3 py-2 bg-[var(--card-bg)] border border-[var(--border)] text-sm font-mono-custom text-[var(--text)] focus:border-[#A34B32] focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono-custom text-[var(--text)] uppercase mb-1">
                      Type *
                    </label>
                    <select
                      value={formData.type}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          type: e.target.value as TimelineItem['type'],
                        })
                      }
                      className="w-full px-3 py-2 bg-[var(--card-bg)] border border-[var(--border)] text-sm font-sans-custom text-[var(--text)] focus:border-[#A34B32] focus:outline-hidden"
                    >
                      {ENTRY_TYPES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono-custom text-[var(--text)] uppercase mb-1">
                    Title / Degree *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="e.g. BSc Information Technology"
                    className="w-full px-3 py-2 bg-[var(--card-bg)] border border-[var(--border)] text-sm font-sans-custom text-[var(--text)] focus:border-[#A34B32] focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono-custom text-[var(--text)] uppercase mb-1">
                    Institution / Organization *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.institution}
                    onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
                    placeholder="e.g. Sonopant Dandekar College, Palghar"
                    className="w-full px-3 py-2 bg-[var(--card-bg)] border border-[var(--border)] text-sm font-sans-custom text-[var(--text)] focus:border-[#A34B32] focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono-custom text-[var(--text)] uppercase mb-1">
                    Description *
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Key focus areas, coursework, or achievements..."
                    className="w-full px-3 py-2 bg-[var(--card-bg)] border border-[var(--border)] text-xs font-sans-custom text-[var(--text)] focus:border-[#A34B32] focus:outline-hidden resize-none"
                  />
                </div>

                <div className="pt-4 border-t border-[var(--border)] flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-4 py-2 border border-[var(--border)] text-xs font-mono-custom text-[var(--muted)] hover:text-[var(--text)]"
                  >
                    CANCEL
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 bg-[var(--text)] text-[var(--bg)] text-xs font-mono-custom font-bold tracking-wider hover:bg-[#A34B32] transition-colors"
                  >
                    SAVE MILESTONE
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
