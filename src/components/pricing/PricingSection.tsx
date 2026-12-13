import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, SlidersHorizontal, ChevronDown, ChevronUp } from 'lucide-react';
import { PRICING_PLANS, FEATURE_COMPARISON, PricingPlan } from '../../data/pricingData';
import PricingCard from './PricingCard';
import ProjectInquiryModal from './ProjectInquiryModal';

export default function PricingSection() {
  const [selectedPlanId, setSelectedPlanId] = useState<PricingPlan['id']>('professional');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showComparison, setShowComparison] = useState(false);

  const handleChoosePlan = (planId: PricingPlan['id']) => {
    setSelectedPlanId(planId);
    setIsModalOpen(true);
  };

  return (
    <section
      id="plans"
      className="py-24 md:py-36 relative bg-[var(--bg)]"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 mb-16 border-b border-[var(--border)] gap-6">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="text-xs font-mono-custom tracking-[0.2em] text-[#A34B32] font-semibold">
                03 / SERVICES & PLANS
              </span>
              <span className="w-8 h-[1px] bg-[var(--border)]" />
              <span className="text-xs font-mono-custom tracking-wider text-[var(--muted)] uppercase">
                COMMERCIAL ENGAGEMENT
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight font-sans-custom uppercase text-[var(--text)] leading-tight">
              WEBSITE DEVELOPMENT<br />
              <span className="font-serif-custom italic font-normal text-[#A34B32] lowercase">
                packages & pricing.
              </span>
            </h2>
          </div>

          <div className="max-w-xs text-xs font-mono-custom text-[var(--muted)] leading-relaxed">
            TRANSPARENT, MILESTONE-BASED DEVELOPMENT PACKAGES FOR FOUNDERS, CREATORS, AND ENTERPRISES.
          </div>
        </div>

        {/* 3 Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {PRICING_PLANS.map((plan) => (
            <PricingCard
              key={plan.id}
              plan={plan}
              onChoosePlan={handleChoosePlan}
            />
          ))}
        </div>

        {/* Starting Estimate Disclaimer */}
        <div className="mt-8 p-4 bg-[var(--card-bg)] border border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono-custom text-[var(--muted)]">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#A34B32]" />
            <span>
              Prices shown are starting estimates. Final quote depends on specific technical features, page count, and custom workflows.
            </span>
          </div>
          <span className="text-[11px] uppercase tracking-wider text-[var(--text)] font-semibold shrink-0">
            HOSTING & DOMAINS BILLED SEPARATELY
          </span>
        </div>

        {/* Feature Comparison Accordion */}
        <div className="mt-16 border border-[var(--border)] bg-[var(--card-bg)] overflow-hidden">
          <button
            type="button"
            onClick={() => setShowComparison(!showComparison)}
            className="w-full p-6 flex items-center justify-between text-left hover:bg-[var(--bg-secondary)]/50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <SlidersHorizontal className="w-4 h-4 text-[#A34B32]" />
              <div>
                <h4 className="text-sm sm:text-base font-bold font-sans-custom uppercase tracking-tight text-[var(--text)]">
                  Detailed Feature Comparison
                </h4>
                <p className="text-[11px] font-mono-custom text-[var(--muted)]">
                  Compare specifications, deliverables, and capabilities across all three plans side by side.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-mono-custom text-[#A34B32] font-semibold uppercase">
              <span>{showComparison ? 'HIDE MATRIX' : 'SHOW MATRIX'}</span>
              {showComparison ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </div>
          </button>

          <AnimatePresence>
            {showComparison && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-x-auto border-t border-[var(--border)]"
              >
                <div className="min-w-[650px] p-6">
                  {FEATURE_COMPARISON.map((cat, catIdx) => (
                    <div key={catIdx} className="mb-6 last:mb-0">
                      <div className="text-xs font-mono-custom uppercase tracking-wider text-[#A34B32] font-bold pb-2 border-b border-[var(--border)] mb-3">
                        {cat.category}
                      </div>
                      <div className="divide-y divide-[var(--border)]/60">
                        {cat.features.map((feat, fIdx) => (
                          <div key={fIdx} className="grid grid-cols-4 py-3 text-xs font-mono-custom items-center">
                            <span className="font-sans-custom text-[var(--text)] font-medium pr-2">
                              {feat.name}
                            </span>
                            <span className="text-center text-[var(--muted)]">
                              {typeof feat.starter === 'boolean' ? (
                                feat.starter ? <Check className="w-4 h-4 text-emerald-500 mx-auto" /> : '—'
                              ) : (
                                feat.starter
                              )}
                            </span>
                            <span className="text-center text-[#A34B32] font-semibold bg-[#A34B32]/5 py-1">
                              {typeof feat.professional === 'boolean' ? (
                                feat.professional ? <Check className="w-4 h-4 text-[#A34B32] mx-auto" /> : '—'
                              ) : (
                                feat.professional
                              )}
                            </span>
                            <span className="text-center text-[var(--text)] font-semibold">
                              {typeof feat.premium === 'boolean' ? (
                                feat.premium ? <Check className="w-4 h-4 text-emerald-500 mx-auto" /> : '—'
                              ) : (
                                feat.premium
                              )}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Project Inquiry Modal */}
      <ProjectInquiryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialPlanId={selectedPlanId}
      />
    </section>
  );
}
