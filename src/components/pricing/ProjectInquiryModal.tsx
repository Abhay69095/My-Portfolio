import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, MessageSquare, Mail, CheckCircle2, AlertCircle, ArrowUpRight, Sparkles } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { PRICING_PLANS, CONTACT_CONFIG, PricingPlan } from '../../data/pricingData';

interface ProjectInquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialPlanId?: PricingPlan['id'];
}

const WEBSITE_TYPES = [
  'Portfolio / Personal',
  'Business / Corporate',
  'E-commerce Store',
  'Landing Page / Campaign',
  'Blog / Publication',
  'Custom Web Application',
  'Other',
];

const AVAILABLE_FEATURES = [
  'Responsive Mobile Layout',
  'Contact Form with Alerts',
  'WhatsApp Direct Integration',
  'Custom UI/UX Design',
  'Animations & Interactions',
  'SEO & Social Share Cards',
  'CMS / Admin Dashboard',
  'Database Integration',
  'Payment Gateway / Checkout',
  'Domain & Hosting Setup',
];

const BUDGET_OPTIONS = [
  '₹2,999 – ₹6,000 (Starter range)',
  '₹6,000 – ₹12,000 (Professional range)',
  '₹12,000 – ₹25,000 (Premium range)',
  '₹25,000+ (Advanced/Enterprise)',
  'Flexible / Open to Recommendation',
];

const TIMELINE_OPTIONS = [
  'Urgent (Under 1 Week)',
  '1–2 Weeks',
  '2–4 Weeks',
  '1–2 Months',
  'Flexible / Not strictly rushed',
];

export default function ProjectInquiryModal({
  isOpen,
  onClose,
  initialPlanId = 'professional',
}: ProjectInquiryModalProps) {
  const { addMessage } = usePortfolio();

  const [selectedPlan, setSelectedPlan] = useState<PricingPlan['id']>(initialPlanId);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [brandName, setBrandName] = useState('');
  const [websiteType, setWebsiteType] = useState('Portfolio / Personal');
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([
    'Responsive Mobile Layout',
    'Contact Form with Alerts',
    'SEO & Social Share Cards',
  ]);
  const [budget, setBudget] = useState('₹6,000 – ₹12,000 (Professional range)');
  const [timeline, setTimeline] = useState('1–2 Weeks');
  const [description, setDescription] = useState('');
  const [referenceUrl, setReferenceUrl] = useState('');

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Sync initial plan whenever modal opens
  useEffect(() => {
    if (isOpen) {
      setSelectedPlan(initialPlanId);
      setIsSuccess(false);
      setErrors({});
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen, initialPlanId]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const toggleFeature = (feat: string) => {
    setSelectedFeatures((prev) =>
      prev.includes(feat) ? prev.filter((f) => f !== feat) : [...prev, feat]
    );
  };

  const getPlanName = () => {
    if (selectedPlan === 'custom') return 'Custom Project Scope';
    const match = PRICING_PLANS.find((p) => p.id === selectedPlan);
    return match ? `${match.name} (${match.price}+)` : 'Custom Plan';
  };

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};
    if (!name.trim()) newErrors.name = 'Please provide your full name.';
    if (!email.trim()) {
      newErrors.email = 'Please provide an email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      newErrors.email = 'Please enter a valid email format (e.g. name@domain.com).';
    }
    if (!description.trim()) {
      newErrors.description = 'Please describe your website project requirements or goals.';
    } else if (description.trim().length < 15) {
      newErrors.description = 'Please write at least 15 characters to describe your scope.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Build formatted text message for WhatsApp or Email
  const buildSummaryMessage = () => {
    return [
      `WEBSITE PROJECT INQUIRY`,
      `=========================`,
      `• Client Name: ${name.trim() || 'N/A'}`,
      `• Email: ${email.trim() || 'N/A'}`,
      whatsapp.trim() ? `• WhatsApp: ${whatsapp.trim()}` : null,
      brandName.trim() ? `• Brand / Business: ${brandName.trim()}` : null,
      `• Selected Plan: ${getPlanName()}`,
      `• Website Type: ${websiteType}`,
      `• Budget: ${budget}`,
      `• Expected Timeline: ${timeline}`,
      selectedFeatures.length > 0 ? `• Key Features: ${selectedFeatures.join(', ')}` : null,
      referenceUrl.trim() ? `• Reference URL: ${referenceUrl.trim()}` : null,
      `\nProject Description:\n${description.trim() || 'N/A'}`,
    ]
      .filter(Boolean)
      .join('\n');
  };

  // Submit directly to Firestore messages collection via PortfolioContext
  const handleSubmitInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      const formattedMessage = buildSummaryMessage();
      await addMessage({
        name: name.trim(),
        email: email.trim(),
        message: formattedMessage,
      });
      setIsSubmitting(false);
      setIsSuccess(true);
    } catch (err) {
      console.error('Failed to submit project inquiry:', err);
      setIsSubmitting(false);
      setErrors({ form: 'Encountered an issue submitting inquiry. Please try WhatsApp or email below.' });
    }
  };

  // WhatsApp instant message trigger
  const handleOpenWhatsApp = () => {
    const text = buildSummaryMessage();
    const encoded = encodeURIComponent(text);
    const url = `https://wa.me/${CONTACT_CONFIG.whatsappNumber}?text=${encoded}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  // Email draft trigger
  const handleOpenEmail = () => {
    const subject = encodeURIComponent(`Website Development Inquiry — ${name.trim() || 'Project'} [${getPlanName()}]`);
    const body = encodeURIComponent(buildSummaryMessage());
    window.location.href = `mailto:${CONTACT_CONFIG.email}?subject=${subject}&body=${body}`;
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/70 backdrop-blur-xs animate-in fade-in duration-200">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 15 }}
          transition={{ duration: 0.3 }}
          className="relative w-full max-w-3xl my-8 bg-[var(--bg)] border border-[var(--border)] shadow-2xl overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 sm:p-8 border-b border-[var(--border)] bg-[var(--card-bg)]">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono-custom text-[#A34B32] uppercase mb-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>PROJECT INITIATION SPEC</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold font-sans-custom uppercase tracking-tight text-[var(--text)]">
                Request a Website Development Plan
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              data-cursor="CLOSE"
              className="p-2 border border-[var(--border)] hover:border-[var(--text)] text-[var(--muted)] hover:text-[var(--text)] transition-colors"
              title="Close modal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Modal Body */}
          <div className="p-6 sm:p-8 max-h-[75vh] overflow-y-auto space-y-8">
            {isSuccess ? (
              <div className="py-12 px-6 text-center space-y-6">
                <div className="w-16 h-16 mx-auto bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-500">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold font-sans-custom uppercase text-[var(--text)]">
                    Inquiry Received Successfully!
                  </h3>
                  <p className="text-xs sm:text-sm font-mono-custom text-[var(--muted)] max-w-lg mx-auto leading-relaxed">
                    Thank you, {name}! Your project specifications for the <span className="text-[#A34B32] font-bold">{getPlanName()}</span> have been dispatched to Abhay Sonone. A detailed scope breakdown and proposal will be shared within 24 hours.
                  </p>
                </div>

                <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
                  <button
                    type="button"
                    onClick={onClose}
                    className="w-full sm:w-auto px-6 py-3 border border-[var(--border)] hover:border-[var(--text)] text-[var(--text)] font-mono-custom text-xs font-bold uppercase tracking-wider transition-colors"
                  >
                    <span>Close Window</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmitInquiry} className="space-y-6">
                {/* 1. Plan Selector */}
                <div>
                  <label className="block text-xs font-mono-custom text-[var(--text)] uppercase tracking-wider font-semibold mb-2.5">
                    1. SELECT WEBSITE PACKAGE <span className="text-[#A34B32]">*</span>
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {PRICING_PLANS.map((p) => {
                      const isSel = selectedPlan === p.id;
                      return (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => setSelectedPlan(p.id)}
                          className={`p-3 text-left border transition-all ${
                            isSel
                              ? 'border-[#A34B32] bg-[#A34B32]/10 ring-1 ring-[#A34B32]'
                              : 'border-[var(--border)] bg-[var(--card-bg)] hover:border-[var(--text)]'
                          }`}
                        >
                          <div className="text-[10px] font-mono-custom text-[#A34B32] font-semibold uppercase">
                            {p.pages}
                          </div>
                          <div className="text-xs font-bold font-sans-custom uppercase text-[var(--text)] truncate">
                            {p.name.replace(' Website', '')}
                          </div>
                          <div className="text-xs font-mono-custom font-semibold text-[var(--text)] mt-1">
                            {p.price}
                          </div>
                        </button>
                      );
                    })}

                    {/* Custom Plan Option */}
                    <button
                      type="button"
                      onClick={() => setSelectedPlan('custom')}
                      className={`p-3 text-left border transition-all ${
                        selectedPlan === 'custom'
                          ? 'border-[#A34B32] bg-[#A34B32]/10 ring-1 ring-[#A34B32]'
                          : 'border-[var(--border)] bg-[var(--card-bg)] hover:border-[var(--text)]'
                      }`}
                    >
                      <div className="text-[10px] font-mono-custom text-[#A34B32] font-semibold uppercase">
                        BESPOKE
                      </div>
                      <div className="text-xs font-bold font-sans-custom uppercase text-[var(--text)]">
                        Custom Plan
                      </div>
                      <div className="text-xs font-mono-custom font-semibold text-[var(--text)] mt-1">
                        Tailored Quote
                      </div>
                    </button>
                  </div>
                </div>

                {/* 2. Client Details Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="inquiry-name" className="block text-xs font-mono-custom text-[var(--text)] uppercase tracking-wider mb-1.5">
                      YOUR FULL NAME <span className="text-[#A34B32]">*</span>
                    </label>
                    <input
                      id="inquiry-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
                      }}
                      placeholder="e.g. Rahul Sharma"
                      className={`w-full px-4 py-2.5 bg-[var(--card-bg)] border text-xs font-mono-custom text-[var(--text)] focus:outline-hidden transition-colors ${
                        errors.name ? 'border-red-500' : 'border-[var(--border)] focus:border-[#A34B32]'
                      }`}
                    />
                    {errors.name && <p className="mt-1 text-[11px] font-mono-custom text-red-500">{errors.name}</p>}
                  </div>

                  <div>
                    <label htmlFor="inquiry-email" className="block text-xs font-mono-custom text-[var(--text)] uppercase tracking-wider mb-1.5">
                      EMAIL ADDRESS <span className="text-[#A34B32]">*</span>
                    </label>
                    <input
                      id="inquiry-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                      }}
                      placeholder="e.g. rahul@business.com"
                      className={`w-full px-4 py-2.5 bg-[var(--card-bg)] border text-xs font-mono-custom text-[var(--text)] focus:outline-hidden transition-colors ${
                        errors.email ? 'border-red-500' : 'border-[var(--border)] focus:border-[#A34B32]'
                      }`}
                    />
                    {errors.email && <p className="mt-1 text-[11px] font-mono-custom text-red-500">{errors.email}</p>}
                  </div>

                  <div>
                    <label htmlFor="inquiry-whatsapp" className="block text-xs font-mono-custom text-[var(--text)] uppercase tracking-wider mb-1.5">
                      WHATSAPP NUMBER <span className="text-[var(--muted)] lowercase">(optional)</span>
                    </label>
                    <input
                      id="inquiry-whatsapp"
                      type="text"
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      placeholder="e.g. +91 98765 43210"
                      className="w-full px-4 py-2.5 bg-[var(--card-bg)] border border-[var(--border)] focus:border-[#A34B32] text-xs font-mono-custom text-[var(--text)] focus:outline-hidden transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="inquiry-brand" className="block text-xs font-mono-custom text-[var(--text)] uppercase tracking-wider mb-1.5">
                      BUSINESS / BRAND NAME <span className="text-[var(--muted)] lowercase">(optional)</span>
                    </label>
                    <input
                      id="inquiry-brand"
                      type="text"
                      value={brandName}
                      onChange={(e) => setBrandName(e.target.value)}
                      placeholder="e.g. Sharma Logistics"
                      className="w-full px-4 py-2.5 bg-[var(--card-bg)] border border-[var(--border)] focus:border-[#A34B32] text-xs font-mono-custom text-[var(--text)] focus:outline-hidden transition-colors"
                    />
                  </div>
                </div>

                {/* 3. Website Type & Timeline / Budget */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="inquiry-type" className="block text-xs font-mono-custom text-[var(--text)] uppercase tracking-wider mb-1.5">
                      WEBSITE TYPE <span className="text-[#A34B32]">*</span>
                    </label>
                    <select
                      id="inquiry-type"
                      value={websiteType}
                      onChange={(e) => setWebsiteType(e.target.value)}
                      className="w-full px-3 py-2.5 bg-[var(--card-bg)] border border-[var(--border)] focus:border-[#A34B32] text-xs font-mono-custom text-[var(--text)] focus:outline-hidden"
                    >
                      {WEBSITE_TYPES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="inquiry-budget" className="block text-xs font-mono-custom text-[var(--text)] uppercase tracking-wider mb-1.5">
                      ESTIMATED BUDGET
                    </label>
                    <select
                      id="inquiry-budget"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="w-full px-3 py-2.5 bg-[var(--card-bg)] border border-[var(--border)] focus:border-[#A34B32] text-xs font-mono-custom text-[var(--text)] focus:outline-hidden"
                    >
                      {BUDGET_OPTIONS.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="inquiry-timeline" className="block text-xs font-mono-custom text-[var(--text)] uppercase tracking-wider mb-1.5">
                      TIMELINE
                    </label>
                    <select
                      id="inquiry-timeline"
                      value={timeline}
                      onChange={(e) => setTimeline(e.target.value)}
                      className="w-full px-3 py-2.5 bg-[var(--card-bg)] border border-[var(--border)] focus:border-[#A34B32] text-xs font-mono-custom text-[var(--text)] focus:outline-hidden"
                    >
                      {TIMELINE_OPTIONS.map((tl) => (
                        <option key={tl} value={tl}>
                          {tl}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* 4. Required Features Multi-Select */}
                <div>
                  <label className="block text-xs font-mono-custom text-[var(--text)] uppercase tracking-wider font-semibold mb-2">
                    SELECT REQUIRED FEATURES
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {AVAILABLE_FEATURES.map((feat) => {
                      const isChecked = selectedFeatures.includes(feat);
                      return (
                        <button
                          key={feat}
                          type="button"
                          onClick={() => toggleFeature(feat)}
                          className={`px-3 py-1.5 text-xs font-mono-custom border transition-colors ${
                            isChecked
                              ? 'border-[#A34B32] bg-[#A34B32]/10 text-[#A34B32] font-semibold'
                              : 'border-[var(--border)] bg-[var(--card-bg)] text-[var(--muted)] hover:border-[var(--text)] hover:text-[var(--text)]'
                          }`}
                        >
                          {isChecked ? '✓ ' : '+ '}
                          {feat}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 5. Project Description & Reference URL */}
                <div className="space-y-4">
                  <div>
                    <label htmlFor="inquiry-desc" className="block text-xs font-mono-custom text-[var(--text)] uppercase tracking-wider mb-1.5">
                      PROJECT DESCRIPTION & REQUIREMENTS <span className="text-[#A34B32]">*</span>
                    </label>
                    <textarea
                      id="inquiry-desc"
                      rows={4}
                      value={description}
                      onChange={(e) => {
                        setDescription(e.target.value);
                        if (errors.description) setErrors((prev) => ({ ...prev, description: '' }));
                      }}
                      placeholder="Describe what your website is about, key pages needed, target audience, and any specific functionality..."
                      className={`w-full px-4 py-3 bg-[var(--card-bg)] border text-xs font-mono-custom text-[var(--text)] focus:outline-hidden transition-colors ${
                        errors.description ? 'border-red-500' : 'border-[var(--border)] focus:border-[#A34B32]'
                      }`}
                    />
                    {errors.description && (
                      <p className="mt-1 text-[11px] font-mono-custom text-red-500">{errors.description}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="inquiry-ref" className="block text-xs font-mono-custom text-[var(--text)] uppercase tracking-wider mb-1.5">
                      REFERENCE WEBSITE URL <span className="text-[var(--muted)] lowercase">(optional)</span>
                    </label>
                    <input
                      id="inquiry-ref"
                      type="url"
                      value={referenceUrl}
                      onChange={(e) => setReferenceUrl(e.target.value)}
                      placeholder="e.g. https://example.com or any site whose style you admire"
                      className="w-full px-4 py-2.5 bg-[var(--card-bg)] border border-[var(--border)] focus:border-[#A34B32] text-xs font-mono-custom text-[var(--text)] focus:outline-hidden transition-colors"
                    />
                  </div>
                </div>

                {errors.form && (
                  <div className="p-3 bg-red-500/10 border border-red-500/30 text-red-500 text-xs font-mono-custom flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errors.form}</span>
                  </div>
                )}

                {/* Submit Actions */}
                <div className="pt-4 border-t border-[var(--border)] flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-3 w-full sm:w-auto">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1 sm:flex-initial px-6 py-3.5 bg-[var(--text)] text-[var(--bg)] font-mono-custom text-xs font-bold tracking-widest uppercase hover:bg-[#A34B32] transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                      <Send className="w-4 h-4" />
                      <span>{isSubmitting ? 'DISPATCHING INQUIRY...' : 'SUBMIT PROJECT INQUIRY'}</span>
                    </button>
                  </div>

                  {/* Quick Direct WhatsApp & Email Buttons */}
                  <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                    <button
                      type="button"
                      onClick={handleOpenWhatsApp}
                      title="Send this inquiry directly via WhatsApp"
                      className="px-4 py-3 bg-[#25D366] hover:bg-[#20ba59] text-white font-mono-custom text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>WhatsApp</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleOpenEmail}
                      title="Send this inquiry via Email"
                      className="px-4 py-3 border border-[var(--border)] hover:border-[var(--text)] text-[var(--text)] font-mono-custom text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors bg-[var(--card-bg)]"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Email</span>
                    </button>
                  </div>
                </div>

                <div className="text-[11px] font-mono-custom text-[var(--muted)] leading-relaxed text-center sm:text-left">
                  *Note: Prices and timelines are starting estimates. Final milestones, payment schedule (typically 50% kick-off, 50% pre-launch), and formal deliverables will be mutually confirmed before coding begins.
                </div>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
