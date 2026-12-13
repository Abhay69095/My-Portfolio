import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Copy, Check, MapPin, Mail, Clock } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import SocialLinks from './SocialLinks';

export default function Contact() {
  const { profile, addMessage } = usePortfolio();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    // Dispatch to centralized portfolio store so message appears immediately in Admin Messages
    addMessage({
      name: formData.name.trim(),
      email: formData.email.trim(),
      message: formData.message.trim(),
    });

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
    }, 600);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section
      id="contact"
      className="py-24 md:py-36 relative bg-[var(--bg)]"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 mb-16 border-b border-[var(--border)] gap-4">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="text-xs font-mono-custom tracking-[0.2em] text-[#A34B32] font-semibold">
                08 / CONTACT
              </span>
              <span className="w-8 h-[1px] bg-[var(--border)]" />
              <span className="text-xs font-mono-custom tracking-wider text-[var(--muted)] uppercase">
                INQUIRIES & COLLABORATION
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight font-sans-custom uppercase text-[var(--text)] leading-tight">
              HAVE A PROJECT<br />OR OPPORTUNITY?<br />
              <span className="font-serif-custom italic font-normal text-[#A34B32] lowercase">
                let's talk.
              </span>
            </h2>
          </div>

          <div className="text-xs font-mono-custom text-[var(--muted)]">
            TYPICAL RESPONSE &lt; 24 HOURS
          </div>
        </div>

        {/* Contact Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Metadata Column (Cols 1-5) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-10">
            <div className="space-y-6">
              {/* Direct Email */}
              <div className="p-6 bg-[var(--card-bg)] border border-[var(--border)]">
                <div className="flex items-center gap-2 text-xs font-mono-custom text-[#A34B32] uppercase mb-2">
                  <Mail className="w-3.5 h-3.5" />
                  <span>DIRECT EMAIL</span>
                </div>
                <div className="text-base sm:text-lg font-bold font-sans-custom text-[var(--text)] break-all">
                  {profile.email}
                </div>
                <button
                  onClick={handleCopyEmail}
                  data-cursor="COPY"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-mono-custom text-[var(--muted)] hover:text-[#A34B32] transition-colors"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-600">COPIED TO CLIPBOARD</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>COPY EMAIL ADDRESS</span>
                    </>
                  )}
                </button>
              </div>

              {/* Location */}
              <div className="p-6 bg-[var(--card-bg)] border border-[var(--border)]">
                <div className="flex items-center gap-2 text-xs font-mono-custom text-[#A34B32] uppercase mb-2">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>LOCATION</span>
                </div>
                <div className="text-base font-bold font-sans-custom text-[var(--text)]">
                  {profile.location}
                </div>
                <div className="text-xs font-mono-custom text-[var(--muted)] mt-1">
                  19.70° N, 72.76° E · IST (UTC+5:30)
                </div>
              </div>

              {/* Current Availability */}
              <div className="p-6 bg-[var(--card-bg)] border border-[var(--border)]">
                <div className="flex items-center gap-2 text-xs font-mono-custom text-[#A34B32] uppercase mb-2">
                  <Clock className="w-3.5 h-3.5" />
                  <span>STATUS & ENGAGEMENT</span>
                </div>
                <div className="flex items-center gap-2 text-sm font-bold font-mono-custom text-[var(--text)]">
                  <span className="w-2 h-2 rounded-full bg-[#A34B32] animate-pulse" />
                  <span>{profile.availability}</span>
                </div>
                <div className="text-xs text-[var(--muted)] mt-1 leading-relaxed">
                  Full-time roles, junior engineering positions, enterprise SAP internships, and contract web development.
                </div>
              </div>
            </div>
          </div>

          {/* Form Column (Cols 6-12) */}
          <div className="lg:col-span-7">
            <div className="p-8 md:p-10 bg-[var(--card-bg)] border border-[var(--border)]">
              <div className="text-xs font-mono-custom tracking-[0.2em] text-[#A34B32] uppercase mb-6">
                DISPATCH A MESSAGE
              </div>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 text-center"
                >
                  <div className="w-12 h-12 mx-auto rounded-full bg-emerald-950/60 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-4">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold font-sans-custom uppercase text-[var(--text)]">
                    MESSAGE RECEIVED
                  </h3>
                  <p className="mt-2 text-xs font-mono-custom text-[var(--muted)] max-w-md mx-auto">
                    Thank you, your message has been sent. Abhay will get back to you shortly.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-6 text-xs font-mono-custom text-[#A34B32] underline hover:text-[var(--text)]"
                  >
                    SEND ANOTHER NOTE →
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-mono-custom tracking-wider text-[var(--text)] uppercase mb-2"
                    >
                      YOUR NAME *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      placeholder="e.g. Eleanor Vance"
                      className="w-full px-4 py-3 bg-[var(--bg)] border border-[var(--border)] focus:border-[#A34B32] focus:outline-hidden text-sm font-sans-custom text-[var(--text)] transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-mono-custom tracking-wider text-[var(--text)] uppercase mb-2"
                    >
                      YOUR EMAIL ADDRESS *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      placeholder="e.g. eleanor@studio.com"
                      className="w-full px-4 py-3 bg-[var(--bg)] border border-[var(--border)] focus:border-[#A34B32] focus:outline-hidden text-sm font-sans-custom text-[var(--text)] transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-mono-custom tracking-wider text-[var(--text)] uppercase mb-2"
                    >
                      MESSAGE / OPPORTUNITY DETAILS *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      placeholder="Describe the role, product requirements, or project scope..."
                      className="w-full px-4 py-3 bg-[var(--bg)] border border-[var(--border)] focus:border-[#A34B32] focus:outline-hidden text-sm font-sans-custom text-[var(--text)] transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    data-cursor="SEND"
                    className="w-full py-4 px-6 bg-[var(--text)] text-[var(--bg)] font-mono-custom text-xs font-bold tracking-widest uppercase hover:bg-[#A34B32] transition-colors flex items-center justify-center gap-3 group"
                  >
                    <span>{isSubmitting ? 'DISPATCHING...' : 'SEND MESSAGE'}</span>
                    <ArrowRight className="w-4 h-4 transform transition-transform group-hover:translate-x-1" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Minimal Social Links */}
        <div className="mt-16">
          <SocialLinks />
        </div>
      </div>
    </section>
  );
}
