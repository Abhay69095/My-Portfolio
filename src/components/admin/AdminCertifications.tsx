import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Pencil, Trash2, X, Award, ExternalLink } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { CertificationItem } from '../../data/portfolioData';

export default function AdminCertifications() {
  const { certifications, addCertification, updateCertification, deleteCertification } = usePortfolio();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCertNum, setEditingCertNum] = useState<string | null>(null);

  const [formData, setFormData] = useState<Omit<CertificationItem, 'number'>>({
    title: '',
    issuer: '',
    year: '2025',
    credentialType: 'Technical Certification',
  });

  const openAddModal = () => {
    setEditingCertNum(null);
    setFormData({
      title: '',
      issuer: '',
      year: new Date().getFullYear().toString(),
      credentialType: 'Technical Certification',
    });
    setIsModalOpen(true);
  };

  const openEditModal = (cert: CertificationItem) => {
    setEditingCertNum(cert.number);
    setFormData({
      title: cert.title,
      issuer: cert.issuer,
      year: cert.year,
      credentialType: cert.credentialType,
    });
    setIsModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingCertNum) {
      updateCertification(editingCertNum, formData);
    } else {
      addCertification(formData);
    }
    setIsModalOpen(false);
  };

  const handleDelete = (number: string, _title: string) => {
    deleteCertification(number);
  };

  return (
    <div className="space-y-8">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-[var(--border)] gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono-custom text-[#A34B32] uppercase mb-1">
            <span>CREDENTIAL REPOSITORY</span>
            <span>·</span>
            <span>{certifications.length} CERTIFICATIONS</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-sans-custom uppercase tracking-tight text-[var(--text)]">
            CERTIFICATIONS & AWARDS
          </h2>
          <p className="mt-1 text-xs font-mono-custom text-[var(--muted)]">
            Verified technical awards from Infosys Springboard, Deloitte Australia, MKCL, and inter-college competitions.
          </p>
        </div>

        <button
          onClick={openAddModal}
          data-cursor="NEW"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[var(--text)] text-[var(--bg)] text-xs font-mono-custom font-semibold tracking-wider hover:bg-[#A34B32] transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>ADD CERTIFICATE</span>
        </button>
      </div>

      {/* Certifications Table */}
      <div className="space-y-3">
        {certifications.map((cert) => (
          <div
            key={cert.number}
            className="p-5 sm:p-6 bg-[var(--card-bg)] border border-[var(--border)] hover:border-[var(--text)] transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="flex items-start sm:items-center gap-4">
              <span className="text-xs font-mono-custom font-bold text-[#A34B32] shrink-0">
                [{cert.number}]
              </span>

              <div>
                <h3 className="text-base font-bold font-sans-custom uppercase tracking-tight text-[var(--text)]">
                  {cert.title}
                </h3>
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono-custom text-[var(--muted)] mt-1">
                  <span>{cert.issuer}</span>
                  <span>·</span>
                  <span>{cert.year}</span>
                  <span>·</span>
                  <span className="text-[var(--text)]">{cert.credentialType}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 self-end sm:self-center">
              <button
                onClick={() => openEditModal(cert)}
                className="p-2 border border-[var(--border)] hover:border-[var(--text)] text-[var(--text)] transition-colors"
              >
                <Pencil className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => handleDelete(cert.number, cert.title)}
                className="p-2 border border-red-900/40 text-red-400 hover:bg-red-500/10 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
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
                  {editingCertNum ? 'EDIT CERTIFICATION RECORD' : 'NEW CERTIFICATION RECORD'}
                </span>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="p-1.5 border border-[var(--border)] text-[var(--text)]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSave} className="space-y-4">
                <div>
                  <label className="block text-xs font-mono-custom text-[var(--text)] uppercase mb-1">
                    Certificate Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="e.g. Python Programming"
                    className="w-full px-3 py-2 bg-[var(--card-bg)] border border-[var(--border)] text-sm font-sans-custom text-[var(--text)] focus:border-[#A34B32] focus:outline-hidden"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono-custom text-[var(--text)] uppercase mb-1">
                      Issuing Entity *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.issuer}
                      onChange={(e) => setFormData({ ...formData, issuer: e.target.value })}
                      placeholder="e.g. Infosys Springboard"
                      className="w-full px-3 py-2 bg-[var(--card-bg)] border border-[var(--border)] text-sm font-sans-custom text-[var(--text)] focus:border-[#A34B32] focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono-custom text-[var(--text)] uppercase mb-1">
                      Year *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.year}
                      onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                      placeholder="2024"
                      className="w-full px-3 py-2 bg-[var(--card-bg)] border border-[var(--border)] text-sm font-mono-custom text-[var(--text)] focus:border-[#A34B32] focus:outline-hidden"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono-custom text-[var(--text)] uppercase mb-1">
                    Credential Classification *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.credentialType}
                    onChange={(e) => setFormData({ ...formData, credentialType: e.target.value })}
                    placeholder="e.g. Technical Certification, Industry Simulation, Award"
                    className="w-full px-3 py-2 bg-[var(--card-bg)] border border-[var(--border)] text-sm font-sans-custom text-[var(--text)] focus:border-[#A34B32] focus:outline-hidden"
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
                    SAVE CERTIFICATE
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
