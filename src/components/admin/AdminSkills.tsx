import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Pencil, Trash2, X, Wrench, HelpCircle } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';

export default function AdminSkills() {
  const { skills, addSkill, updateSkill, deleteSkill } = usePortfolio();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTarget, setEditingTarget] = useState<{
    categoryName: string;
    oldSkillName?: string;
  } | null>(null);

  const [formData, setFormData] = useState({
    categoryName: skills[0]?.name || 'FRONTEND',
    name: '',
    tooltip: '',
  });

  const openAddModal = (catName?: string) => {
    setEditingTarget(null);
    setFormData({
      categoryName: catName || skills[0]?.name || 'FRONTEND',
      name: '',
      tooltip: '',
    });
    setIsModalOpen(true);
  };

  const openEditModal = (categoryName: string, skill: { name: string; tooltip: string }) => {
    setEditingTarget({ categoryName, oldSkillName: skill.name });
    setFormData({
      categoryName,
      name: skill.name,
      tooltip: skill.tooltip,
    });
    setIsModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.tooltip.trim()) return;

    if (editingTarget?.oldSkillName) {
      updateSkill(editingTarget.categoryName, editingTarget.oldSkillName, {
        name: formData.name.trim(),
        tooltip: formData.tooltip.trim(),
      });
    } else {
      addSkill(formData.categoryName, {
        name: formData.name.trim(),
        tooltip: formData.tooltip.trim(),
      });
    }

    setIsModalOpen(false);
  };

  const handleDelete = (categoryName: string, skillName: string) => {
    deleteSkill(categoryName, skillName);
  };

  return (
    <div className="space-y-10">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-[var(--border)] gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono-custom text-[#A34B32] uppercase mb-1">
            <span>TECHNICAL SPECIFICATIONS</span>
            <span>·</span>
            <span>{skills.reduce((acc, c) => acc + c.skills.length, 0)} ACTIVE TECHNOLOGIES</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-sans-custom uppercase tracking-tight text-[var(--text)]">
            SKILLS & ARCHITECTURES
          </h2>
          <p className="mt-1 text-xs font-mono-custom text-[var(--muted)]">
            Organized across Frontend, Backend, Database, SAP enterprise, and Tools.
          </p>
        </div>

        <button
          onClick={() => openAddModal()}
          data-cursor="NEW"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[var(--text)] text-[var(--bg)] text-xs font-mono-custom font-semibold tracking-wider hover:bg-[#A34B32] transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>ADD TECHNOLOGY</span>
        </button>
      </div>

      {/* Category Groups */}
      <div className="space-y-8">
        {skills.map((category) => (
          <div
            key={category.number}
            className="p-6 sm:p-8 bg-[var(--card-bg)] border border-[var(--border)] space-y-6"
          >
            {/* Category Header */}
            <div className="flex items-center justify-between pb-4 border-b border-[var(--border)]">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono-custom font-bold text-[#A34B32]">
                  [{category.number}]
                </span>
                <h3 className="text-lg font-bold font-sans-custom uppercase tracking-tight text-[var(--text)]">
                  {category.name}
                </h3>
                <span className="text-xs font-mono-custom text-[var(--muted)]">
                  ({category.skills.length})
                </span>
              </div>

              <button
                onClick={() => openAddModal(category.name)}
                className="inline-flex items-center gap-1.5 text-xs font-mono-custom text-[var(--muted)] hover:text-[#A34B32] transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>ADD TO {category.name}</span>
              </button>
            </div>

            {/* Skills Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {category.skills.map((skill) => (
                <div
                  key={skill.name}
                  className="p-4 bg-[var(--bg-secondary)] border border-[var(--border)] hover:border-[#A34B32] transition-colors flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <span className="text-xs font-bold font-mono-custom text-[var(--text)] tracking-wider">
                        {skill.name}
                      </span>
                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => openEditModal(category.name, skill)}
                          aria-label={`Edit ${skill.name}`}
                          className="p-1 text-[var(--muted)] hover:text-[var(--text)]"
                        >
                          <Pencil className="w-3 h-3" />
                        </button>
                        <button
                          onClick={() => handleDelete(category.name, skill.name)}
                          aria-label={`Delete ${skill.name}`}
                          className="p-1 text-red-500 hover:text-red-700"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>

                    <p className="text-xs text-[var(--muted)] line-clamp-3 font-sans-custom leading-relaxed">
                      {skill.tooltip}
                    </p>
                  </div>

                  <div className="mt-4 pt-2 border-t border-[var(--border)] text-[10px] font-mono-custom text-[var(--muted)] flex items-center gap-1">
                    <HelpCircle className="w-3 h-3 text-[#A34B32]" />
                    <span>TOOLTIP DEFINITION</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Skill Modal */}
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
                  {editingTarget?.oldSkillName ? 'EDIT TECHNOLOGY' : 'NEW TECHNOLOGY SPECIFICATION'}
                </span>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="p-1.5 border border-[var(--border)] hover:border-[var(--text)] text-[var(--text)]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSave} className="space-y-4">
                <div>
                  <label className="block text-xs font-mono-custom text-[var(--text)] uppercase mb-1">
                    Discipline / Category *
                  </label>
                  <select
                    disabled={Boolean(editingTarget?.oldSkillName)}
                    value={formData.categoryName}
                    onChange={(e) => setFormData({ ...formData, categoryName: e.target.value })}
                    className="w-full px-3 py-2 bg-[var(--card-bg)] border border-[var(--border)] text-sm font-sans-custom text-[var(--text)] focus:border-[#A34B32] focus:outline-hidden disabled:opacity-60"
                  >
                    {skills.map((c) => (
                      <option key={c.name} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-mono-custom text-[var(--text)] uppercase mb-1">
                    Technology Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. ABAP Cloud, React, Docker..."
                    className="w-full px-3 py-2 bg-[var(--card-bg)] border border-[var(--border)] text-sm font-mono-custom text-[var(--text)] focus:border-[#A34B32] focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono-custom text-[var(--text)] uppercase mb-1">
                    Architectural Tooltip Definition *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.tooltip}
                    onChange={(e) => setFormData({ ...formData, tooltip: e.target.value })}
                    placeholder="Brief architectural description displayed on user hover..."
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
                    SAVE SPECIFICATION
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
