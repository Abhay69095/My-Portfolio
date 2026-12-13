import { motion } from 'motion/react';
import { Check, ArrowRight, Sparkles, Clock, FileText } from 'lucide-react';
import { PricingPlan } from '../../data/pricingData';

interface PricingCardProps {
  plan: PricingPlan;
  onChoosePlan: (planId: PricingPlan['id']) => void;
}

export default function PricingCard({ plan, onChoosePlan }: PricingCardProps) {
  const isPopular = Boolean(plan.isPopular);

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6 }}
      className={`relative flex flex-col justify-between p-7 sm:p-9 border rounded transition-all duration-300 group ${
        isPopular
          ? 'bg-[var(--card-bg)] border-[#A34B32] shadow-xl ring-1 ring-[#A34B32]/30 lg:-translate-y-2'
          : 'bg-[var(--card-bg)] border-[var(--border)] hover:border-[var(--text)]'
      }`}
    >
      {/* Most Popular Architectural Badge */}
      {isPopular && (
        <div className="absolute -top-3.5 left-7 px-3 py-1 bg-[#A34B32] text-white text-[10px] font-mono-custom tracking-[0.2em] uppercase font-bold flex items-center gap-1.5 shadow-md">
          <Sparkles className="w-3 h-3" />
          <span>{plan.badge || 'MOST POPULAR'}</span>
        </div>
      )}

      <div>
        {/* Top Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[var(--border)]">
          <div>
            {!isPopular && plan.badge && (
              <span className="text-[10px] font-mono-custom tracking-[0.2em] text-[#A34B32] uppercase font-semibold">
                {plan.badge}
              </span>
            )}
            <h3 className="text-xl sm:text-2xl font-bold font-sans-custom uppercase tracking-tight text-[var(--text)]">
              {plan.name}
            </h3>
          </div>
        </div>

        {/* Price & Estimate Clarification */}
        <div className="py-6 border-b border-[var(--border)] space-y-1">
          <div className="flex items-baseline gap-2">
            <span className="text-3xl sm:text-4xl lg:text-5xl font-bold font-sans-custom tracking-tight text-[var(--text)]">
              {plan.price}
            </span>
            <span className="text-xs font-mono-custom text-[var(--muted)] uppercase tracking-wider">
              {plan.priceSuffix}
            </span>
          </div>
          <p className="text-[11px] font-mono-custom text-[var(--muted)] leading-relaxed">
            *Starting estimate based on core deliverables. Final quote depends on agreed feature scope.
          </p>
        </div>

        {/* Quick Specs (Pages & Timeline) */}
        <div className="py-4 border-b border-[var(--border)] grid grid-cols-2 gap-3 text-xs font-mono-custom">
          <div className="flex items-center gap-2 text-[var(--text)]">
            <FileText className="w-3.5 h-3.5 text-[#A34B32] shrink-0" />
            <span>{plan.pages}</span>
          </div>
          <div className="flex items-center gap-2 text-[var(--text)]">
            <Clock className="w-3.5 h-3.5 text-[#A34B32] shrink-0" />
            <span>{plan.timeline}</span>
          </div>
        </div>

        {/* Ideal Audience */}
        <div className="py-3 text-[11px] font-mono-custom text-[var(--muted)]">
          <span className="text-[#A34B32] font-semibold uppercase">BEST FOR: </span>
          <span>{plan.idealFor}</span>
        </div>

        {/* Features Checklist */}
        <div className="pt-4 pb-6 space-y-3">
          <div className="text-[10px] font-mono-custom uppercase tracking-widest text-[var(--muted)] font-semibold">
            INCLUDED DELIVERABLES:
          </div>
          <ul className="space-y-2.5 text-xs font-sans-custom text-[var(--text)]">
            {plan.features.map((feature, idx) => (
              <li key={idx} className="flex items-start gap-2.5 leading-snug">
                <Check className="w-4 h-4 text-[#A34B32] shrink-0 mt-0.5" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom CTA Action */}
      <div className="pt-4 border-t border-[var(--border)] mt-4">
        <button
          type="button"
          onClick={() => onChoosePlan(plan.id)}
          data-cursor="SELECT"
          className={`w-full py-3 px-5 font-mono-custom text-xs font-bold tracking-widest uppercase transition-all flex items-center justify-center gap-2 group/btn ${
            isPopular
              ? 'bg-[#A34B32] text-white hover:bg-[var(--text)] hover:text-[var(--bg)]'
              : 'bg-[var(--text)] text-[var(--bg)] hover:bg-[#A34B32]'
          }`}
        >
          <span>CHOOSE {plan.name.replace(' Website', '').toUpperCase()}</span>
          <ArrowRight className="w-3.5 h-3.5 transform transition-transform group-hover/btn:translate-x-1" />
        </button>
      </div>
    </motion.div>
  );
}
