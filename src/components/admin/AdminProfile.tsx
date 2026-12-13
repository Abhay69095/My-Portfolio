import { useState, useRef, useMemo } from 'react';
import {
  Check,
  User,
  MapPin,
  Mail,
  FileText,
  Upload,
  ArrowUpRight,
  Camera,
  RotateCcw,
  Image as ImageIcon,
  Link as LinkIcon,
  Trash2,
  Save,
  AlertCircle,
  Sparkles,
} from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { PORTRAIT_ASSET } from '../../data/portfolioData';
import { compressImageFile } from '../../utils/imageCompressor';

export default function AdminProfile() {
  const {
    profile,
    updateProfile,
    settings,
    updateSettings,
    portraitPresets,
    deletePortraitPreset,
    resetPortraitPresets,
  } = usePortfolio();

  const [formData, setFormData] = useState({ ...profile });
  const [resumeStatus, setResumeStatus] = useState(settings.resumeStatus);
  const [savedNotification, setSavedNotification] = useState<string | null>(null);
  const [customPhotoUrl, setCustomPhotoUrl] = useState('');
  const [isDraggingPhoto, setIsDraggingPhoto] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // In-app confirmation dialog state (replaces window.confirm which is blocked in iframes)
  const [confirmModal, setConfirmModal] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    confirmLabel: string;
    onConfirm: () => void;
  }>({
    isOpen: false,
    title: '',
    message: '',
    confirmLabel: 'Confirm',
    onConfirm: () => {},
  });

  // Check if there are unsaved changes
  const hasUnsavedChanges = useMemo(() => {
    return (
      JSON.stringify(formData) !== JSON.stringify(profile) ||
      resumeStatus !== settings.resumeStatus
    );
  }, [formData, profile, resumeStatus, settings.resumeStatus]);

  const showSuccessFeedback = (msg = 'CHANGES SAVED TO STORE') => {
    setSavedNotification(msg);
    setTimeout(() => setSavedNotification(null), 3500);
  };

  const handleSelectPreset = (path: string, saveImmediately = false) => {
    const updated = {
      ...formData,
      portrait: path,
      avatar: path,
    };
    setFormData(updated);

    if (saveImmediately) {
      updateProfile({ portrait: path, avatar: path });
      showSuccessFeedback('PORTRAIT ACTIVATED & SAVED TO DATABASE');
    }
  };

  const handleQuickSavePhoto = () => {
    updateProfile({
      portrait: formData.portrait,
      avatar: formData.avatar,
    });
    showSuccessFeedback('PHOTO UPDATED & SYNCHRONIZED ACROSS PORTFOLIO IN DATABASE');
  };

  const handleDeletePreset = (id: string, name: string) => {
    const target = portraitPresets.find((p) => p.id === id);
    setConfirmModal({
      isOpen: true,
      title: 'DELETE PORTRAIT PRESET',
      message: `Delete "${name}" from your portrait presets list? This will remove this image option.`,
      confirmLabel: 'DELETE PRESET',
      onConfirm: () => {
        deletePortraitPreset(id);

        // If the currently active image was this preset, switch to the first remaining preset or default
        if (target && (formData.portrait === target.path || formData.avatar === target.path)) {
          const remaining = portraitPresets.filter((p) => p.id !== id);
          const fallbackPath = remaining[0]?.path || PORTRAIT_ASSET;
          const updated = {
            ...formData,
            portrait: fallbackPath,
            avatar: fallbackPath,
          };
          setFormData(updated);
          updateProfile({ portrait: fallbackPath, avatar: fallbackPath });
          showSuccessFeedback(`DELETED "${name}" & SWITCHED TO ACTIVE ALTERNATIVE`);
        } else {
          showSuccessFeedback(`REMOVED "${name}" FROM PRESETS`);
        }
        setConfirmModal((prev) => ({ ...prev, isOpen: false }));
      },
    });
  };

  const handleRemoveActivePhoto = () => {
    setConfirmModal({
      isOpen: true,
      title: 'CLEAR ACTIVE PHOTO',
      message: 'Remove active custom image and revert to the default studio headshot?',
      confirmLabel: 'CLEAR & REVERT',
      onConfirm: () => {
        const fallbackPath = portraitPresets[0]?.path || PORTRAIT_ASSET;
        const updated = {
          ...formData,
          portrait: fallbackPath,
          avatar: fallbackPath,
        };
        setFormData(updated);
        updateProfile({ portrait: fallbackPath, avatar: fallbackPath });
        showSuccessFeedback('CLEARED ACTIVE IMAGE & REVERTED TO DEFAULT HEADSHOT');
        setConfirmModal((prev) => ({ ...prev, isOpen: false }));
      },
    });
  };

  const handleRestoreDefaults = () => {
    setConfirmModal({
      isOpen: true,
      title: 'RESTORE FACTORY PRESETS',
      message: 'Reset all presets back to original factory defaults? Any custom added presets will be reset.',
      confirmLabel: 'RESTORE DEFAULTS',
      onConfirm: () => {
        resetPortraitPresets();
        showSuccessFeedback('PRESETS RESTORED TO FACTORY DEFAULTS');
        setConfirmModal((prev) => ({ ...prev, isOpen: false }));
      },
    });
  };

  const handleFileUpload = async (file: File) => {
    if (!file.type.startsWith('image/')) {
      showSuccessFeedback('ERROR: PLEASE SELECT A VALID IMAGE FILE (PNG, JPG, WEBP)');
      return;
    }
    try {
      const compressed = await compressImageFile(file, 800, 1000, 0.8);
      setFormData((prev) => ({
        ...prev,
        portrait: compressed,
        avatar: compressed,
      }));
      showSuccessFeedback('NEW IMAGE COMPRESSED & LOADED — CLICK "APPLY & SAVE PHOTO" TO LOCK IN');
    } catch (err) {
      console.error('Failed to compress image:', err);
      showSuccessFeedback('ERROR: FAILED TO PROCESS IMAGE FILE');
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFileUpload(file);
  };

  const handleApplyUrl = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customPhotoUrl.trim()) return;
    setFormData((prev) => ({
      ...prev,
      portrait: customPhotoUrl.trim(),
      avatar: customPhotoUrl.trim(),
    }));
    setCustomPhotoUrl('');
    showSuccessFeedback('CUSTOM URL LINKED — CLICK "APPLY & SAVE PHOTO" TO COMMIT');
  };

  const handleSaveAll = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    updateProfile(formData);
    updateSettings({ resumeStatus });
    showSuccessFeedback('ALL PROFILE METRICS & PHOTO CHANGES SAVED TO DATABASE');
  };

  return (
    <div className="space-y-8 max-w-4xl">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-[var(--border)] gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono-custom text-[#A34B32] uppercase mb-1">
            <span>IDENTITY & CREDENTIALS</span>
            <span>·</span>
            <span>PROFILE ENGINE</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-sans-custom uppercase tracking-tight text-[var(--text)]">
            PROFILE CONFIGURATION
          </h2>
          <p className="mt-1 text-xs font-mono-custom text-[var(--muted)]">
            Changes made here update public hero, introductions, resume sheet, and metadata.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {hasUnsavedChanges && (
            <div className="flex items-center gap-1.5 px-2.5 py-1 bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono-custom">
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
              <span>UNSAVED EDITS</span>
            </div>
          )}

          <button
            type="button"
            onClick={() => handleSaveAll()}
            className="flex items-center gap-2 px-5 py-2.5 bg-[var(--text)] text-[var(--bg)] text-xs font-mono-custom font-bold uppercase tracking-wider hover:bg-[#A34B32] hover:text-white transition-colors shadow-sm"
          >
            <Save className="w-3.5 h-3.5" />
            <span>SAVE ALL CHANGES</span>
          </button>
        </div>
      </div>

      {/* Floating Save Notification Banner */}
      {savedNotification && (
        <div className="p-3.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono-custom flex items-center justify-between gap-3 animate-in fade-in slide-in-from-top-2">
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4 shrink-0" />
            <span className="font-semibold">{savedNotification}</span>
          </div>
          <span className="text-[10px] text-emerald-600/70">SAVED & SYNCED</span>
        </div>
      )}

      <form onSubmit={handleSaveAll} className="space-y-8">
        {/* Profile Photos Preview & Management */}
        <div className="p-6 sm:p-8 bg-[var(--card-bg)] border border-[var(--border)] space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-[var(--border)] gap-2">
            <div>
              <h3 className="text-sm font-bold font-sans-custom uppercase tracking-wider text-[var(--text)]">
                PROFILE PHOTOGRAPHY & HEADSHOT
              </h3>
              <p className="text-[11px] font-mono-custom text-[var(--muted)] mt-0.5">
                Manage, select, upload, or delete profile photos and portrait presets.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleQuickSavePhoto}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-[#A34B32] text-white text-xs font-mono-custom font-semibold uppercase hover:bg-[#8B3B24] transition-colors"
                title="Save current photo selection immediately"
              >
                <Check className="w-3.5 h-3.5" />
                <span>APPLY & SAVE PHOTO</span>
              </button>
            </div>
          </div>

          {/* Current Active Preview */}
          <div className="flex flex-col sm:flex-row items-center gap-6 p-4 bg-[var(--bg)] border border-[var(--border)]">
            <div className="w-24 h-24 sm:w-28 sm:h-28 bg-[var(--bg-secondary)] border border-[var(--border)] overflow-hidden shrink-0 relative group">
              <img
                src={formData.portrait?.trim() || formData.avatar?.trim() || PORTRAIT_ASSET}
                alt={formData.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                title="Upload new photo"
                className="absolute inset-0 bg-black/50 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <Camera className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-2 flex-1 text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-start gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span className="text-xs font-mono-custom text-[#A34B32] font-semibold uppercase">
                  Active Portrait in Viewport
                </span>
              </div>
              <p className="text-xs text-[var(--muted)] font-mono-custom leading-relaxed truncate max-w-lg">
                {formData.portrait?.startsWith('data:')
                  ? 'Custom local uploaded image file'
                  : formData.portrait || PORTRAIT_ASSET}
              </p>
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 pt-1 text-[11px] font-mono-custom text-[var(--text)]">
                <button
                  type="button"
                  onClick={handleQuickSavePhoto}
                  className="flex items-center gap-1 text-emerald-400 font-semibold hover:underline"
                >
                  <Save className="w-3 h-3" />
                  <span>Save this photo now</span>
                </button>
                <span className="text-[var(--border)]">·</span>
                <button
                  type="button"
                  onClick={handleRemoveActivePhoto}
                  className="flex items-center gap-1 text-red-500 hover:text-red-600 hover:underline"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>Delete / Clear custom image</span>
                </button>
              </div>
            </div>
          </div>

          
          {/* Upload Custom Photo & URL Input */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-[var(--border)]">
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDraggingPhoto(true);
              }}
              onDragLeave={() => setIsDraggingPhoto(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDraggingPhoto(false);
                const file = e.dataTransfer.files?.[0];
                if (file) handleFileUpload(file);
              }}
              onClick={() => fileInputRef.current?.click()}
              className={`p-4 border-2 border-dashed text-center cursor-pointer transition-colors flex flex-col items-center justify-center space-y-1.5 ${
                isDraggingPhoto
                  ? 'border-[#A34B32] bg-[#A34B32]/10'
                  : 'border-[var(--border)] bg-[var(--bg)] hover:border-[var(--text)]'
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleFileChange}
              />
              <Upload className="w-4 h-4 text-[#A34B32]" />
              <div className="text-xs font-bold font-sans-custom uppercase text-[var(--text)]">
                Upload New Image File
              </div>
              <p className="text-[10px] font-mono-custom text-[var(--muted)]">
                Click or drag & drop (JPG, PNG, WebP)
              </p>
            </div>

            <div className="p-4 bg-[var(--bg)] border border-[var(--border)] space-y-2 flex flex-col justify-center">
              <label className="block text-xs font-mono-custom text-[var(--text)] uppercase">
                Or Link via Image URL
              </label>
              <div className="flex gap-2">
                <input
                  type="url"
                  value={customPhotoUrl}
                  onChange={(e) => setCustomPhotoUrl(e.target.value)}
                  placeholder="https://example.com/photo.jpg"
                  className="flex-1 px-3 py-1.5 bg-[var(--bg)] border border-[var(--border)] text-xs font-mono-custom text-[var(--text)] focus:border-[#A34B32] focus:outline-hidden"
                />
                <button
                  type="button"
                  onClick={handleApplyUrl}
                  disabled={!customPhotoUrl.trim()}
                  className="px-3 py-1.5 bg-[var(--text)] text-[var(--bg)] text-xs font-mono-custom uppercase tracking-wider font-semibold disabled:opacity-40 hover:bg-[#A34B32] hover:text-white transition-colors"
                >
                  Apply
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Core Personal Details */}
        <div className="p-6 sm:p-8 bg-[var(--card-bg)] border border-[var(--border)] space-y-6">
          <h3 className="text-sm font-bold font-sans-custom uppercase tracking-wider text-[var(--text)] pb-3 border-b border-[var(--border)]">
            PERSONAL & PROFESSIONAL IDENTITY
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-mono-custom text-[var(--text)] uppercase mb-1">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3 py-2 bg-[var(--bg)] border border-[var(--border)] text-sm font-sans-custom text-[var(--text)] focus:border-[#A34B32] focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-mono-custom text-[var(--text)] uppercase mb-1">
                Professional Role Title *
              </label>
              <input
                type="text"
                required
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                className="w-full px-3 py-2 bg-[var(--bg)] border border-[var(--border)] text-sm font-sans-custom text-[var(--text)] focus:border-[#A34B32] focus:outline-hidden"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-mono-custom text-[var(--text)] uppercase mb-1">
                Hero Eyebrow Label *
              </label>
              <input
                type="text"
                required
                value={formData.eyebrow}
                onChange={(e) => setFormData({ ...formData, eyebrow: e.target.value })}
                className="w-full px-3 py-2 bg-[var(--bg)] border border-[var(--border)] text-xs font-mono-custom text-[var(--text)] focus:border-[#A34B32] focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-mono-custom text-[var(--text)] uppercase mb-1">
                Availability Status *
              </label>
              <input
                type="text"
                required
                value={formData.availability}
                onChange={(e) => setFormData({ ...formData, availability: e.target.value })}
                className="w-full px-3 py-2 bg-[var(--bg)] border border-[var(--border)] text-xs font-mono-custom text-[var(--text)] focus:border-[#A34B32] focus:outline-hidden"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono-custom text-[var(--text)] uppercase mb-1">
              Public Bio Statement *
            </label>
            <textarea
              rows={3}
              required
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              className="w-full px-3 py-2 bg-[var(--bg)] border border-[var(--border)] text-sm font-sans-custom text-[var(--text)] focus:border-[#A34B32] focus:outline-hidden resize-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-mono-custom text-[var(--text)] uppercase mb-1">
                Geographic Location *
              </label>
              <input
                type="text"
                required
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="w-full px-3 py-2 bg-[var(--bg)] border border-[var(--border)] text-sm font-sans-custom text-[var(--text)] focus:border-[#A34B32] focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-mono-custom text-[var(--text)] uppercase mb-1">
                Primary Contact Email *
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-3 py-2 bg-[var(--bg)] border border-[var(--border)] text-sm font-mono-custom text-[var(--text)] focus:border-[#A34B32] focus:outline-hidden"
              />
            </div>
          </div>
        </div>

        {/* Academic Details */}
        <div className="p-6 sm:p-8 bg-[var(--card-bg)] border border-[var(--border)] space-y-6">
          <h3 className="text-sm font-bold font-sans-custom uppercase tracking-wider text-[var(--text)] pb-3 border-b border-[var(--border)]">
            ACADEMIC BACKGROUND
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-mono-custom text-[var(--text)] uppercase mb-1">
                Degree *
              </label>
              <input
                type="text"
                required
                value={formData.degree}
                onChange={(e) => setFormData({ ...formData, degree: e.target.value })}
                className="w-full px-3 py-2 bg-[var(--bg)] border border-[var(--border)] text-sm font-sans-custom text-[var(--text)] focus:border-[#A34B32] focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-mono-custom text-[var(--text)] uppercase mb-1">
                Graduation Year *
              </label>
              <input
                type="text"
                required
                value={formData.graduationYear}
                onChange={(e) => setFormData({ ...formData, graduationYear: e.target.value })}
                className="w-full px-3 py-2 bg-[var(--bg)] border border-[var(--border)] text-sm font-mono-custom text-[var(--text)] focus:border-[#A34B32] focus:outline-hidden"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono-custom text-[var(--text)] uppercase mb-1">
              College / University *
            </label>
            <input
              type="text"
              required
              value={formData.college}
              onChange={(e) => setFormData({ ...formData, college: e.target.value })}
              className="w-full px-3 py-2 bg-[var(--bg)] border border-[var(--border)] text-sm font-sans-custom text-[var(--text)] focus:border-[#A34B32] focus:outline-hidden"
            />
          </div>
        </div>

        {/* Social & Channel Links */}
        <div className="p-6 sm:p-8 bg-[var(--card-bg)] border border-[var(--border)] space-y-6">
          <h3 className="text-sm font-bold font-sans-custom uppercase tracking-wider text-[var(--text)] pb-3 border-b border-[var(--border)]">
            EXTERNAL CHANNELS
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-mono-custom text-[var(--text)] uppercase mb-1">
                GitHub Profile URL
              </label>
              <input
                type="url"
                required
                value={formData.github}
                onChange={(e) => setFormData({ ...formData, github: e.target.value })}
                className="w-full px-3 py-2 bg-[var(--bg)] border border-[var(--border)] text-xs font-mono-custom text-[var(--text)] focus:border-[#A34B32] focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-mono-custom text-[var(--text)] uppercase mb-1">
                LinkedIn Profile URL
              </label>
              <input
                type="url"
                required
                value={formData.linkedin}
                onChange={(e) => setFormData({ ...formData, linkedin: e.target.value })}
                className="w-full px-3 py-2 bg-[var(--bg)] border border-[var(--border)] text-xs font-mono-custom text-[var(--text)] focus:border-[#A34B32] focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-mono-custom text-[var(--text)] uppercase mb-1">
                YouTube Channel URL
              </label>
              <input
                type="url"
                required
                value={formData.youtube}
                onChange={(e) => setFormData({ ...formData, youtube: e.target.value })}
                className="w-full px-3 py-2 bg-[var(--bg)] border border-[var(--border)] text-xs font-mono-custom text-[var(--text)] focus:border-[#A34B32] focus:outline-hidden"
              />
            </div>
          </div>
        </div>

        {/* Resume Status */}
        <div className="p-6 sm:p-8 bg-[var(--card-bg)] border border-[var(--border)] space-y-6">
          <h3 className="text-sm font-bold font-sans-custom uppercase tracking-wider text-[var(--text)] pb-3 border-b border-[var(--border)]">
            CURRICULUM VITAE DEPLOYMENT
          </h3>

          <div className="max-w-md">
            <label className="block text-xs font-mono-custom text-[var(--text)] uppercase mb-1">
              Public Resume Availability State
            </label>
            <select
              value={resumeStatus}
              onChange={(e) =>
                setResumeStatus(e.target.value as 'Active' | 'Updated' | 'Draft')
              }
              className="w-full px-3 py-2 bg-[var(--bg)] border border-[var(--border)] text-xs font-mono-custom text-[var(--text)] focus:border-[#A34B32] focus:outline-hidden"
            >
              <option value="Active">Active (Publicly Viewable & Printable)</option>
              <option value="Updated">Updated (Recent Revisions)</option>
              <option value="Draft">Draft (In Review)</option>
            </select>
          </div>
        </div>

        {/* Submit */}
        <div className="flex items-center justify-end gap-4 pt-4">
          <button
            type="submit"
            data-cursor="SAVE"
            className="px-8 py-3 bg-[var(--text)] text-[var(--bg)] text-xs font-mono-custom font-bold tracking-widest uppercase hover:bg-[#A34B32] transition-colors"
          >
            UPDATE PROFILE METRICS
          </button>
        </div>
      </form>

      {/* In-App Confirmation Modal (Bypasses browser iframe dialog restrictions) */}
      {confirmModal.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="bg-[var(--bg)] border border-[var(--border)] max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-start gap-3.5">
              <div className="p-2.5 bg-red-500/10 text-red-600 shrink-0 border border-red-500/20">
                <Trash2 className="w-5 h-5" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-sm font-bold font-sans-custom uppercase text-[var(--text)] tracking-wider">
                  {confirmModal.title}
                </h3>
                <p className="text-xs font-mono-custom text-[var(--muted)] leading-relaxed">
                  {confirmModal.message}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-[var(--border)]">
              <button
                type="button"
                onClick={() => setConfirmModal((prev) => ({ ...prev, isOpen: false }))}
                className="px-4 py-2 text-xs font-mono-custom text-[var(--text)] hover:bg-[var(--bg-secondary)] border border-[var(--border)] uppercase transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmModal.onConfirm}
                className="px-4 py-2 text-xs font-mono-custom font-bold uppercase bg-red-600 hover:bg-red-700 text-white transition-colors shadow-sm"
              >
                {confirmModal.confirmLabel}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
