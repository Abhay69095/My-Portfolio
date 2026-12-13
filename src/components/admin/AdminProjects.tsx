import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Plus,
  Pencil,
  Trash2,
  ArrowUp,
  ArrowDown,
  X,
  Upload,
  AlertTriangle,
} from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { Project } from '../../data/portfolioData';
import { compressImageFile } from '../../utils/imageCompressor';

const DEFAULT_PROJECT_IMAGE = '/assets/images/sap_invoice_rap_1791008450536.jpg';

function isImgbbPageUrl(url: string): boolean {
  return /^https?:\/\/(www\.)?ibb\.co\/[A-Za-z0-9_-]+\/?$/i.test(url.trim());
}

export default function AdminProjects() {
  const { projects, addProject, updateProject, deleteProject, reorderProjects } = usePortfolio();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [techInput, setTechInput] = useState('');
  const [techError, setTechError] = useState<string | null>(null);
  const [imagePreviewError, setImagePreviewError] = useState(false);
  const [imageUploadError, setImageUploadError] = useState<string | null>(null);
  const [isProcessingImage, setIsProcessingImage] = useState(false);
  const imageFileInputRef = useRef<HTMLInputElement>(null);

  // Form State
  const [formData, setFormData] = useState({
    title: '',
    subtitle: '',
    category: 'WEB' as 'WEB' | 'FULL STACK' | 'SAP' | 'IOT',
    categoryLabel: '',
    description: '',
    technologies: [] as string[],
    year: '2025',
    image: '',
    githubUrl: '',
    liveUrl: '',
    highlights: '',
    challenge: '',
    solution: '',
    architecture: '',
  });

  const openAddModal = () => {
    setEditingProjectId(null);
    setTechInput('');
    setTechError(null);
    setImagePreviewError(false);
    setImageUploadError(null);
    setFormData({
      title: '',
      subtitle: '',
      category: 'WEB',
      categoryLabel: 'WEB APP / PLATFORM',
      description: '',
      technologies: [],
      year: new Date().getFullYear().toString(),
      image: '',
      githubUrl: 'https://github.com/Abhay69095',
      liveUrl: '',
      highlights: 'Clean modular state architecture\nScalable responsive design\nHigh performance rendering',
      challenge: 'Users faced high latency and friction in executing core flows.',
      solution: 'Designed a lightweight client application backed by resilient endpoints.',
      architecture: 'React Vite client, Node.js REST API, normalized schema.',
    });
    setIsModalOpen(true);
  };

  const openEditModal = (proj: Project) => {
    setEditingProjectId(proj.id);
    setTechInput('');
    setTechError(null);
    setImagePreviewError(false);
    setImageUploadError(null);
    setFormData({
      title: proj.title,
      subtitle: proj.subtitle,
      category: proj.category,
      categoryLabel: proj.categoryLabel,
      description: proj.description,
      technologies: [...proj.technologies],
      year: proj.year,
      image: proj.image || '',
      githubUrl: proj.githubUrl || '',
      liveUrl: proj.liveUrl || '',
      highlights: proj.highlights.join('\n'),
      challenge: proj.challenge,
      solution: proj.solution,
      architecture: proj.architecture,
    });
    setIsModalOpen(true);
  };

  const handleProjectImageFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setImageUploadError('Please select a valid image file (PNG, JPG, WebP).');
      return;
    }
    setImageUploadError(null);
    setImagePreviewError(false);
    setIsProcessingImage(true);
    try {
      const compressed = await compressImageFile(file, 1280, 720, 0.8, 'image/jpeg');
      setFormData((prev) => ({ ...prev, image: compressed }));
    } catch {
      setImageUploadError('Failed to process image file. Please try another image.');
    } finally {
      setIsProcessingImage(false);
      if (imageFileInputRef.current) {
        imageFileInputRef.current.value = '';
      }
    }
  };

  const handleAddTech = () => {
    const entries = techInput
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);
    if (entries.length === 0) return;
    setFormData((prev) => {
      const next = [...prev.technologies];
      entries.forEach((entry) => {
        if (!next.some((existing) => existing.toLowerCase() === entry.toLowerCase())) {
          next.push(entry);
        }
      });
      return { ...prev, technologies: next };
    });
    setTechInput('');
    setTechError(null);
  };

  const handleRemoveTech = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      technologies: prev.technologies.filter((_, i) => i !== index),
    }));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();

    const pendingEntries = techInput
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);
    const techArray = [...formData.technologies];
    pendingEntries.forEach((entry) => {
      if (!techArray.some((existing) => existing.toLowerCase() === entry.toLowerCase())) {
        techArray.push(entry);
      }
    });

    if (techArray.length === 0) {
      setTechError('Please add at least one technology.');
      return;
    }

    const highlightsArray = formData.highlights
      .split('\n')
      .map((h) => h.trim())
      .filter(Boolean);

    const finalImage = formData.image.trim() || '/assets/images/sap_invoice_rap_1791008450536.jpg';

    const projectPayload = {
      title: formData.title.trim().toUpperCase(),
      subtitle: formData.subtitle.trim(),
      category: formData.category,
      categoryLabel: formData.categoryLabel.trim() || `${formData.category} / APPLICATION`,
      description: formData.description.trim(),
      technologies: techArray,
      year: formData.year.trim(),
      image: finalImage,
      highlights: highlightsArray,
      challenge: formData.challenge.trim(),
      solution: formData.solution.trim(),
      architecture: formData.architecture.trim(),
      githubUrl: formData.githubUrl.trim() || undefined,
      liveUrl: formData.liveUrl.trim() || undefined,
    };

    if (editingProjectId) {
      updateProject(editingProjectId, projectPayload);
    } else {
      addProject(projectPayload);
    }

    setTechInput('');
    setTechError(null);
    setIsModalOpen(false);
  };

  const handleMoveUp = (index: number) => {
    if (index > 0) {
      reorderProjects(index, index - 1);
    }
  };

  const handleMoveDown = (index: number) => {
    if (index < projects.length - 1) {
      reorderProjects(index, index + 1);
    }
  };

  const handleDelete = (id: string, _title: string) => {
    deleteProject(id);
  };

  return (
    <div className="space-y-8">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-[var(--border)] gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono-custom text-[#A34B32] uppercase mb-1">
            <span>REGISTRY</span>
            <span>·</span>
            <span>{projects.length} PROJECTS ENROLLED</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-sans-custom uppercase tracking-tight text-[var(--text)]">
            PROJECT CATALOG
          </h2>
          <p className="mt-1 text-xs font-mono-custom text-[var(--muted)]">
            Order here dictates top-to-bottom sequence in the public portfolio.
          </p>
        </div>

        <button
          onClick={openAddModal}
          data-cursor="NEW"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[var(--text)] text-[var(--bg)] text-xs font-mono-custom font-semibold tracking-wider hover:bg-[#A34B32] transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>ADD NEW PROJECT</span>
        </button>
      </div>

      {/* Projects List Table / Cards */}
      <div className="space-y-4">
        {projects.map((proj, idx) => (
          <div
            key={proj.id}
            className="p-5 sm:p-6 bg-[var(--card-bg)] border border-[var(--border)] hover:border-[var(--text)] transition-colors grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
          >
            {/* Index & Thumb (Cols 1-4) */}
            <div className="lg:col-span-4 flex items-center gap-4">
              <span className="text-xs font-mono-custom font-bold text-[#A34B32]">
                [{proj.number}]
              </span>

              <div className="w-20 h-14 bg-[var(--bg-secondary)] border border-[var(--border)] overflow-hidden shrink-0">
                <img
                  src={proj.image?.trim() || DEFAULT_PROJECT_IMAGE}
                  alt={proj.title}
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    if (e.currentTarget.src !== window.location.origin + DEFAULT_PROJECT_IMAGE) {
                      e.currentTarget.src = DEFAULT_PROJECT_IMAGE;
                    }
                  }}
                  className="w-full h-full object-cover"
                />
              </div>

              <div>
                <h3 className="text-base font-bold font-sans-custom uppercase tracking-tight text-[var(--text)]">
                  {proj.title}
                </h3>
                <span className="text-[11px] font-mono-custom text-[var(--muted)]">
                  {proj.category} · {proj.year}
                </span>
              </div>
            </div>

            {/* Description & Tech (Cols 5-9) */}
            <div className="lg:col-span-5 text-xs text-[var(--muted)]">
              <p className="line-clamp-2">{proj.description}</p>
              <div className="mt-2 text-[11px] font-mono-custom text-[var(--text)]">
                Stack: {proj.technologies.slice(0, 4).join(', ')}
                {proj.technologies.length > 4 && ` +${proj.technologies.length - 4} more`}
              </div>
            </div>

            {/* Ordering & Actions (Cols 10-12) */}
            <div className="lg:col-span-3 flex items-center justify-end gap-2">
              <div className="flex items-center border border-[var(--border)] mr-2">
                <button
                  onClick={() => handleMoveUp(idx)}
                  disabled={idx === 0}
                  aria-label="Move project up"
                  className="p-1.5 hover:bg-[var(--bg-secondary)] disabled:opacity-30 text-[var(--text)]"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => handleMoveDown(idx)}
                  disabled={idx === projects.length - 1}
                  aria-label="Move project down"
                  className="p-1.5 hover:bg-[var(--bg-secondary)] disabled:opacity-30 text-[var(--text)] border-l border-[var(--border)]"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                onClick={() => openEditModal(proj)}
                aria-label={`Edit ${proj.title}`}
                className="p-2 border border-[var(--border)] hover:border-[var(--text)] text-[var(--text)] transition-colors"
              >
                <Pencil className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => handleDelete(proj.id, proj.title)}
                aria-label={`Delete ${proj.title}`}
                className="p-2 border border-red-900/40 text-red-400 hover:bg-red-500/10 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Project Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            />

            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              className="relative w-full max-w-3xl max-h-[90vh] bg-[var(--bg)] border border-[var(--border)] overflow-y-auto shadow-2xl z-10 p-6 sm:p-8"
            >
              <div className="flex items-center justify-between pb-4 border-b border-[var(--border)] mb-6">
                <span className="text-xs font-mono-custom text-[#A34B32] font-semibold">
                  {editingProjectId ? 'MODIFY PROJECT ENTRY' : 'NEW PROJECT ENROLLMENT'}
                </span>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="p-1.5 border border-[var(--border)] text-[var(--text)] hover:border-[var(--text)]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSave} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono-custom text-[var(--text)] uppercase mb-1">
                      Project Title *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      placeholder="e.g. FRESHMART"
                      className="w-full px-3 py-2 bg-[var(--card-bg)] border border-[var(--border)] text-sm font-sans-custom text-[var(--text)] focus:border-[#A34B32] focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono-custom text-[var(--text)] uppercase mb-1">
                      Category *
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          category: e.target.value as 'WEB' | 'FULL STACK' | 'SAP' | 'IOT',
                        })
                      }
                      className="w-full px-3 py-2 bg-[var(--card-bg)] border border-[var(--border)] text-sm font-sans-custom text-[var(--text)] focus:border-[#A34B32] focus:outline-hidden"
                    >
                      <option value="WEB">WEB</option>
                      <option value="FULL STACK">FULL STACK</option>
                      <option value="SAP">SAP</option>
                      <option value="IOT">IOT</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono-custom text-[var(--text)] uppercase mb-1">
                      Subtitle / Role *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.subtitle}
                      onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                      placeholder="e.g. Online Fresh Produce & Local Vendor E-Commerce Platform"
                      className="w-full px-3 py-2 bg-[var(--card-bg)] border border-[var(--border)] text-sm font-sans-custom text-[var(--text)] focus:border-[#A34B32] focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono-custom text-[var(--text)] uppercase mb-1">
                      Category Label *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.categoryLabel}
                      onChange={(e) => setFormData({ ...formData, categoryLabel: e.target.value })}
                      placeholder="e.g. FULL STACK / E-COMMERCE"
                      className="w-full px-3 py-2 bg-[var(--card-bg)] border border-[var(--border)] text-sm font-sans-custom text-[var(--text)] focus:border-[#A34B32] focus:outline-hidden"
                    />
                  </div>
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
                    placeholder="Short summary displayed on public work cards..."
                    className="w-full px-3 py-2 bg-[var(--card-bg)] border border-[var(--border)] text-sm font-sans-custom text-[var(--text)] focus:border-[#A34B32] focus:outline-hidden resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
                  <div>
                    <label className="block text-xs font-mono-custom text-[var(--text)] uppercase mb-1">
                      Technologies *
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={techInput}
                        onChange={(e) => {
                          setTechInput(e.target.value);
                          if (techError) setTechError(null);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleAddTech();
                          }
                        }}
                        placeholder="e.g. React"
                        className="flex-1 px-3 py-2 bg-[var(--card-bg)] border border-[var(--border)] text-sm font-mono-custom text-[var(--text)] focus:border-[#A34B32] focus:outline-hidden"
                      />
                      <button
                        type="button"
                        onClick={handleAddTech}
                        className="px-3.5 py-2 bg-[var(--text)] text-[var(--bg)] text-xs font-mono-custom font-semibold uppercase hover:bg-[#A34B32] hover:text-white transition-colors shrink-0"
                      >
                        ADD
                      </button>
                    </div>
                    {techError && (
                      <p className="mt-1 text-[11px] font-mono-custom text-red-400">
                        {techError}
                      </p>
                    )}
                    {formData.technologies.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {formData.technologies.map((tech, idx) => (
                          <span
                            key={`${tech}-${idx}`}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[var(--bg-secondary)] border border-[var(--border)] text-xs font-mono-custom text-[var(--text)]"
                          >
                            <span>{tech}</span>
                            <button
                              type="button"
                              onClick={() => handleRemoveTech(idx)}
                              aria-label={`Remove ${tech}`}
                              className="text-[var(--muted)] hover:text-red-400 leading-none"
                            >
                              ×
                            </button>
                          </span>
                        ))}
                      </div>
                    )}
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
                      placeholder="2025"
                      className="w-full px-3 py-2 bg-[var(--card-bg)] border border-[var(--border)] text-sm font-mono-custom text-[var(--text)] focus:border-[#A34B32] focus:outline-hidden"
                    />
                  </div>
                </div>

                {/* Project Image Upload or URL */}
                <div className="space-y-3">
                  <label className="block text-xs font-mono-custom text-[var(--text)] uppercase">
                    Project Image (Upload or Direct URL)
                  </label>

                  <input
                    ref={imageFileInputRef}
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={handleProjectImageFile}
                    className="hidden"
                  />

                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      value={formData.image}
                      onChange={(e) => {
                        setFormData({ ...formData, image: e.target.value });
                        setImagePreviewError(false);
                        setImageUploadError(null);
                      }}
                      placeholder="Paste direct image URL (https://i.ibb.co/.../img.png) or upload"
                      className="flex-1 px-3 py-2 bg-[var(--card-bg)] border border-[var(--border)] text-xs font-mono-custom text-[var(--text)] focus:border-[#A34B32] focus:outline-hidden"
                    />
                    <button
                      type="button"
                      onClick={() => imageFileInputRef.current?.click()}
                      disabled={isProcessingImage}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-[var(--text)] text-[var(--bg)] text-xs font-mono-custom font-semibold uppercase hover:bg-[#A34B32] hover:text-white transition-colors shrink-0"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>{isProcessingImage ? 'PROCESSING...' : 'UPLOAD IMAGE'}</span>
                    </button>
                  </div>

                  {imageUploadError && (
                    <div className="p-2.5 bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-mono-custom flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 shrink-0" />
                      <span>{imageUploadError}</span>
                    </div>
                  )}

                  {isImgbbPageUrl(formData.image) && (
                    <div className="p-3 bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono-custom flex items-start gap-2">
                      <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>
                        This is an ImgBB webpage link, not a direct image file. Open it on ImgBB and copy the &quot;Direct link&quot; (starting with <strong className="text-[var(--text)]">https://i.ibb.co/...</strong>), or click <strong className="text-[var(--text)]">UPLOAD IMAGE</strong> above.
                      </span>
                    </div>
                  )}

                  {formData.image.trim() && !isImgbbPageUrl(formData.image) && (
                    <div className="p-2 bg-[var(--bg-secondary)] border border-[var(--border)]">
                      {imagePreviewError ? (
                        <div className="p-3 text-xs font-mono-custom text-amber-400 flex items-center gap-2">
                          <AlertTriangle className="w-4 h-4 shrink-0" />
                          <span>
                            Unable to load this URL as an image. Make sure it is a direct image link (.png, .jpg, .webp) or upload the image directly.
                          </span>
                        </div>
                      ) : (
                        <div className="aspect-[16/9] max-h-48 w-full flex items-center justify-center overflow-hidden bg-[var(--bg)]">
                          <img
                            src={formData.image.trim()}
                            alt="Project preview"
                            referrerPolicy="no-referrer"
                            onError={() => setImagePreviewError(true)}
                            className="max-w-full max-h-full w-auto h-auto object-contain"
                          />
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono-custom text-[var(--text)] uppercase mb-1">
                      GitHub URL
                    </label>
                    <input
                      type="url"
                      value={formData.githubUrl}
                      onChange={(e) => setFormData({ ...formData, githubUrl: e.target.value })}
                      placeholder="https://github.com/Abhay69095/..."
                      className="w-full px-3 py-2 bg-[var(--card-bg)] border border-[var(--border)] text-xs font-mono-custom text-[var(--text)] focus:border-[#A34B32] focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono-custom text-[var(--text)] uppercase mb-1">
                      Live Demo URL
                    </label>
                    <input
                      type="url"
                      value={formData.liveUrl}
                      onChange={(e) => setFormData({ ...formData, liveUrl: e.target.value })}
                      placeholder="https://..."
                      className="w-full px-3 py-2 bg-[var(--card-bg)] border border-[var(--border)] text-xs font-mono-custom text-[var(--text)] focus:border-[#A34B32] focus:outline-hidden"
                    />
                  </div>
                </div>

                {/* Case Study Deep Fields */}
                <div className="pt-4 border-t border-[var(--border)] space-y-4">
                  <span className="text-xs font-mono-custom text-[#A34B32] font-semibold uppercase">
                    Case Study Modal Details
                  </span>

                  <div>
                    <label className="block text-xs font-mono-custom text-[var(--text)] uppercase mb-1">
                      Key Highlights (1 per line)
                    </label>
                    <textarea
                      rows={3}
                      value={formData.highlights}
                      onChange={(e) => setFormData({ ...formData, highlights: e.target.value })}
                      placeholder="Direct farm-to-door catalog&#10;Razorpay integration"
                      className="w-full px-3 py-2 bg-[var(--card-bg)] border border-[var(--border)] text-xs font-mono-custom text-[var(--text)] focus:border-[#A34B32] focus:outline-hidden resize-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono-custom text-[var(--text)] uppercase mb-1">
                        The Challenge
                      </label>
                      <textarea
                        rows={2}
                        value={formData.challenge}
                        onChange={(e) => setFormData({ ...formData, challenge: e.target.value })}
                        className="w-full px-3 py-2 bg-[var(--card-bg)] border border-[var(--border)] text-xs text-[var(--text)] focus:border-[#A34B32] focus:outline-hidden resize-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono-custom text-[var(--text)] uppercase mb-1">
                        The Solution
                      </label>
                      <textarea
                        rows={2}
                        value={formData.solution}
                        onChange={(e) => setFormData({ ...formData, solution: e.target.value })}
                        className="w-full px-3 py-2 bg-[var(--card-bg)] border border-[var(--border)] text-xs text-[var(--text)] focus:border-[#A34B32] focus:outline-hidden resize-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono-custom text-[var(--text)] uppercase mb-1">
                      Technical Architecture Summary
                    </label>
                    <input
                      type="text"
                      value={formData.architecture}
                      onChange={(e) => setFormData({ ...formData, architecture: e.target.value })}
                      placeholder="React client, Node Express REST endpoints, MongoDB document store"
                      className="w-full px-3 py-2 bg-[var(--card-bg)] border border-[var(--border)] text-xs font-mono-custom text-[var(--text)] focus:border-[#A34B32] focus:outline-hidden"
                    />
                  </div>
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
                    SAVE PROJECT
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
