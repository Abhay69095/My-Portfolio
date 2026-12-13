import { useState, useEffect, useRef } from 'react';
import {
  Check,
  Trash2,
  AlertTriangle,
  Upload,
  X,
} from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { compressImageFile } from '../../utils/imageCompressor';

export default function AdminSettings() {
  const { settings, updateSettings, resetToDefaults } = usePortfolio();

  const [seoTitle, setSeoTitle] = useState(settings.seoTitle);
  const [seoDescription, setSeoDescription] = useState(settings.seoDescription);
  const [ogImage, setOgImage] = useState(
    settings.ogImage || '/assets/images/og_social_preview_1791012895485.jpg'
  );
  const [marqueeItems, setMarqueeItems] = useState<string[]>([...settings.marqueeItems]);
  const [newMarqueeItem, setNewMarqueeItem] = useState('');
  const [savedNotification, setSavedNotification] = useState(false);

  // File upload state for banner
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  // Synchronize state with context settings whenever settings change
  useEffect(() => {
    setSeoTitle(settings.seoTitle);
    setSeoDescription(settings.seoDescription);
    setOgImage(settings.ogImage || '/assets/images/og_social_preview_1791012895485.jpg');
    setMarqueeItems([...settings.marqueeItems]);
  }, [settings]);

  const handleBannerFile = async (file: File) => {
    if (!file.type.startsWith('image/')) {
      setUploadError('Please select a valid image file (PNG, JPG, WebP, SVG).');
      return;
    }
    setUploadError(null);
    setSaveError(null);
    setIsProcessing(true);
    try {
      // Compress to recommended Open Graph social share dimensions (1200 x 630) using optimized JPEG (< 200 KB)
      const dataUrl = await compressImageFile(file, 1200, 630, 0.78, 'image/jpeg');
      setOgImage(dataUrl);
    } catch (err) {
      console.error('Failed to process banner image:', err);
      setUploadError('Failed to process image file. Please try another image.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleBannerFile(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleBannerFile(file);
    }
  };

  const handleClearBanner = () => {
    setOgImage('');
    setUploadError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleAddMarquee = () => {
    if (!newMarqueeItem.trim()) return;
    const formatted = newMarqueeItem.trim().toUpperCase();
    if (!marqueeItems.includes(formatted)) {
      setMarqueeItems([...marqueeItems, formatted]);
    }
    setNewMarqueeItem('');
  };

  const handleMarqueeKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddMarquee();
    }
  };

  const handleRemoveMarquee = (index: number) => {
    setMarqueeItems(marqueeItems.filter((_, i) => i !== index));
  };

  const handleSave = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();

    // Include any typed marquee item that user hasn't clicked "Add" for yet
    let finalMarquee = [...marqueeItems];
    if (newMarqueeItem.trim()) {
      const formatted = newMarqueeItem.trim().toUpperCase();
      if (!finalMarquee.includes(formatted)) {
        finalMarquee.push(formatted);
      }
      setNewMarqueeItem('');
      setMarqueeItems(finalMarquee);
    }

    setSaveError(null);

    // Safeguard against raw oversized uncompressed data URLs pasted into the input
    if (ogImage.startsWith('data:') && ogImage.length > 550_000) {
      setSaveError(
        'Banner image payload is too large (>500KB) for database storage. Please click "Upload New Banner" to optimize it automatically.'
      );
      return;
    }

    try {
      await updateSettings({
        defaultTheme: 'dark',
        seoTitle: seoTitle.trim(),
        seoDescription: seoDescription.trim(),
        marqueeItems: finalMarquee,
        ogImage: ogImage.trim() || '/assets/images/og_social_preview_1791012895485.jpg',
      });

      setSavedNotification(true);
      setTimeout(() => setSavedNotification(false), 3000);
    } catch (err: unknown) {
      console.error('Failed to save settings:', err);
      const msg = err instanceof Error ? err.message : 'Database error saving settings.';
      setSaveError(msg);
    }
  };

  const handleReset = () => {
    resetToDefaults();
    setSeoTitle('Abhay Sonone — Web Developer & SAP ABAP Developer');
    setSeoDescription(
      'Portfolio of Abhay Sonone — Web Developer and SAP ABAP / S/4HANA developer building modern digital products and enterprise applications.'
    );
    setMarqueeItems([
      'WEB DEVELOPMENT',
      'SAP ABAP',
      'S/4HANA',
      'REACT',
      'FULL STACK',
      'UI / UX',
      'DIGITAL PRODUCTS',
      'ABAP CLOUD',
      'RAP MODEL',
      'CLEAN CORE',
    ]);
    setSavedNotification(true);
    setTimeout(() => setSavedNotification(false), 3000);
  };

  return (
    <div className="space-y-8 max-w-4xl">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-[var(--border)] gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono-custom text-[#A34B32] uppercase mb-1">
            <span>PREFERENCES & ENGINE</span>
            <span>·</span>
            <span>SITE CONFIGURATION</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-sans-custom uppercase tracking-tight text-[var(--text)]">
            SITE SETTINGS
          </h2>
          <p className="mt-1 text-xs font-mono-custom text-[var(--muted)]">
            Configure ticker marquee terms, SEO metadata, and social share settings.
          </p>
        </div>

        <div className="flex flex-col items-end gap-2">
          {savedNotification && (
            <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono-custom">
              <Check className="w-3.5 h-3.5" />
              <span>PREFERENCES UPDATED</span>
            </div>
          )}

          {saveError && (
            <div className="flex items-center gap-2 px-3 py-1.5 bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-mono-custom max-w-md">
              <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
              <span className="line-clamp-2">{saveError}</span>
            </div>
          )}
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-8">

        {/* Marquee Ticker Engine */}
        <div className="p-6 sm:p-8 bg-[var(--card-bg)] border border-[var(--border)] space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-[var(--border)]">
            <h3 className="text-sm font-bold font-sans-custom uppercase tracking-wider text-[var(--text)]">
              MARQUEE TICKER TERMS
            </h3>
            <span className="text-xs font-mono-custom text-[var(--muted)]">
              {marqueeItems.length} ACTIVE ITEMS
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {marqueeItems.map((item, idx) => (
              <div
                key={idx}
                className="flex items-center gap-1.5 px-3 py-1 bg-[var(--bg-secondary)] border border-[var(--border)] text-xs font-mono-custom text-[var(--text)]"
              >
                <span>{item}</span>
                <button
                  type="button"
                  onClick={() => handleRemoveMarquee(idx)}
                  className="text-[var(--muted)] hover:text-red-500 ml-1 text-sm font-bold"
                >
                  ×
                </button>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-3 pt-2">
            <input
              type="text"
              value={newMarqueeItem}
              onChange={(e) => setNewMarqueeItem(e.target.value)}
              onKeyDown={handleMarqueeKeyDown}
              placeholder="e.g. CLEAN CORE, FLASK, MICROSERVICES"
              className="flex-1 px-3 py-2 bg-[var(--bg)] border border-[var(--border)] text-xs font-mono-custom text-[var(--text)] focus:border-[#A34B32] focus:outline-hidden uppercase"
            />
            <button
              type="button"
              onClick={handleAddMarquee}
              className="px-4 py-2 bg-[var(--text)] text-[var(--bg)] text-xs font-mono-custom font-semibold hover:bg-[#A34B32] transition-colors"
            >
              ADD ITEM
            </button>
          </div>
        </div>

        {/* SEO & Meta Specifications */}
        <div className="p-6 sm:p-8 bg-[var(--card-bg)] border border-[var(--border)] space-y-6">
          <h3 className="text-sm font-bold font-sans-custom uppercase tracking-wider text-[var(--text)] pb-3 border-b border-[var(--border)]">
            SEARCH ENGINE OPTIMIZATION (SEO) & OPEN GRAPH
          </h3>

          <div>
            <label className="block text-xs font-mono-custom text-[var(--text)] uppercase mb-1">
              Document Title Tag *
            </label>
            <input
              type="text"
              required
              value={seoTitle}
              onChange={(e) => setSeoTitle(e.target.value)}
              className="w-full px-3 py-2 bg-[var(--bg)] border border-[var(--border)] text-sm font-sans-custom text-[var(--text)] focus:border-[#A34B32] focus:outline-hidden"
            />
          </div>

          <div>
            <label className="block text-xs font-mono-custom text-[var(--text)] uppercase mb-1">
              Meta Description *
            </label>
            <textarea
              rows={2}
              required
              value={seoDescription}
              onChange={(e) => setSeoDescription(e.target.value)}
              className="w-full px-3 py-2 bg-[var(--bg)] border border-[var(--border)] text-xs font-sans-custom text-[var(--text)] focus:border-[#A34B32] focus:outline-hidden resize-none"
            />
          </div>

          {/* Open Graph Social Share Image Upload */}
          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <label className="block text-xs font-mono-custom text-[var(--text)] uppercase font-semibold">
                Social Share Open Graph Banner
              </label>
              <span className="text-[10px] font-mono-custom text-[#A34B32] uppercase">
                RECOMMENDED: 1200 × 630 PX (1.91:1 RATIO)
              </span>
            </div>

            {/* Hidden File Input */}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp,image/svg+xml"
              onChange={handleFileInputChange}
              className="hidden"
            />

            {/* Drag & Drop Upload Zone */}
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`p-6 border-2 border-dashed transition-all text-center ${
                isDragging
                  ? 'border-[#A34B32] bg-[#A34B32]/10 scale-[1.01]'
                  : 'border-[var(--border)] bg-[var(--bg)] hover:border-[var(--text)]'
              }`}
            >
              {ogImage ? (
                <div className="space-y-4">
                  <div className="relative max-w-sm mx-auto aspect-[1.91/1] bg-[var(--bg-secondary)] border border-[var(--border)] overflow-hidden shadow-xs">
                    <img
                      src={ogImage}
                      alt="Open Graph Banner Preview"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      disabled={isProcessing}
                      className="px-4 py-2 bg-[var(--text)] text-[var(--bg)] text-xs font-mono-custom font-semibold uppercase hover:bg-[#A34B32] hover:text-white transition-colors flex items-center gap-2"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>{isProcessing ? 'PROCESSING...' : 'UPLOAD NEW BANNER'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleClearBanner}
                      className="px-4 py-2 border border-red-900/50 text-red-400 hover:bg-red-500/10 text-xs font-mono-custom uppercase transition-colors flex items-center gap-2"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>CLEAR BANNER</span>
                    </button>
                  </div>

                  <p className="text-[11px] font-mono-custom text-[var(--muted)]">
                    Banner loaded. Click "Upload New Banner" or drag & drop a new image to replace.
                  </p>
                </div>
              ) : (
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="cursor-pointer py-4 space-y-3"
                >
                  <div className="w-12 h-12 mx-auto bg-[var(--bg-secondary)] border border-[var(--border)] flex items-center justify-center text-[#A34B32]">
                    <Upload className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-mono-custom font-bold uppercase text-[var(--text)]">
                      {isProcessing ? 'PROCESSING BANNER IMAGE...' : 'CLICK TO UPLOAD BANNER OR DRAG & DROP HERE'}
                    </div>
                    <p className="text-[11px] font-mono-custom text-[var(--muted)] mt-1">
                      PNG, JPG, or WebP · Optimal display resolution 1200 × 630 px
                    </p>
                  </div>
                </div>
              )}
            </div>

            {uploadError && (
              <div className="p-2.5 bg-red-500/10 border border-red-500/30 text-red-500 text-xs font-mono-custom flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{uploadError}</span>
              </div>
            )}

            {/* Direct URL input fallback */}
            <div className="pt-1">
              <label className="block text-[11px] font-mono-custom text-[var(--muted)] uppercase mb-1">
                Or enter image URL:
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={ogImage}
                  onChange={(e) => setOgImage(e.target.value)}
                  placeholder="https://example.com/banner.jpg"
                  className="flex-1 px-3 py-2 bg-[var(--bg)] border border-[var(--border)] text-xs font-mono-custom text-[var(--text)] focus:border-[#A34B32] focus:outline-hidden"
                />
                {ogImage && (
                  <button
                    type="button"
                    onClick={handleClearBanner}
                    title="Clear URL"
                    className="p-2 border border-[var(--border)] hover:border-red-500 text-[var(--muted)] hover:text-red-500 transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Live Social Share Card Simulator */}
          <div className="pt-4 border-t border-[var(--border)] space-y-3">
            <div className="flex items-center justify-between text-xs font-mono-custom text-[#A34B32] font-semibold uppercase">
              <span>SOCIAL SHARE PREVIEW SIMULATOR</span>
              <span className="text-[10px] text-[var(--muted)] font-normal">LINKEDIN / X / SLACK / WHATSAPP</span>
            </div>

            <div className="max-w-md mx-auto border border-[var(--border)] bg-[var(--card-bg)] shadow-md overflow-hidden">
              <div className="aspect-[1.91/1] w-full bg-[var(--bg-secondary)] overflow-hidden border-b border-[var(--border)]">
                <img
                  src={ogImage?.trim() || '/assets/images/og_social_preview_1791012895485.jpg'}
                  alt="Social share preview"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4 space-y-1.5 bg-[var(--card-bg)]">
                <div className="text-[10px] font-mono-custom text-[var(--muted)] uppercase tracking-wider">
                  abhaysonone.dev · PORTFOLIO
                </div>
                <div className="text-sm font-bold font-sans-custom text-[var(--text)] line-clamp-1 leading-snug">
                  {seoTitle}
                </div>
                <p className="text-xs text-[var(--muted)] font-sans-custom line-clamp-2 leading-relaxed">
                  {seoDescription}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Save Changes */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-[var(--border)]">
          <div className="text-xs font-mono-custom text-[var(--muted)]">
            {savedNotification ? (
              <span className="text-emerald-600 font-semibold flex items-center gap-1.5">
                <Check className="w-4 h-4" /> Preferences and SEO metadata saved to database!
              </span>
            ) : (
              <span>Last updated: {settings.lastUpdated || 'Today'}</span>
            )}
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
            <button
              type="submit"
              data-cursor="SAVE"
              className={`w-full sm:w-auto px-8 py-3 text-xs font-mono-custom font-bold tracking-widest uppercase transition-all duration-200 flex items-center justify-center gap-2 ${
                savedNotification
                  ? 'bg-emerald-600 text-white'
                  : 'bg-[var(--text)] text-[var(--bg)] hover:bg-[#A34B32]'
              }`}
            >
              {savedNotification ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>PREFERENCES SAVED!</span>
                </>
              ) : (
                <span>SAVE PREFERENCES</span>
              )}
            </button>
          </div>
        </div>
      </form>

     
    </div>
  );
}
