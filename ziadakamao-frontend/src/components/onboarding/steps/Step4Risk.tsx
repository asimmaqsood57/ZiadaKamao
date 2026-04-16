'use client';

import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { updateData, prevStep, selectOnboardingData, selectIsSubmitting } from '@/store/slices/onboarding.slice';

const RISK_OPTIONS = [
  {
    value: 'very_low' as const,
    label: 'Bilkul Safe',
    desc: 'Guaranteed income, no investment risk',
    emoji: '🛡️',
    color: 'border-income-green bg-income-lgreen',
    textColor: 'text-income-green',
  },
  {
    value: 'low' as const,
    label: 'Low Risk',
    desc: 'Small risk, steady returns',
    emoji: '✅',
    color: 'border-brand-blue bg-brand-light',
    textColor: 'text-brand-blue',
  },
  {
    value: 'medium' as const,
    label: 'Medium Risk',
    desc: 'Moderate risk for higher rewards',
    emoji: '⚡',
    color: 'border-streak-fire bg-streak-lfire',
    textColor: 'text-streak-fire',
  },
  {
    value: 'high' as const,
    label: 'High Risk',
    desc: 'High potential, high variability',
    emoji: '🚀',
    color: 'border-red-400 bg-red-50',
    textColor: 'text-red-500',
  },
];

interface Props {
  onSubmit: () => void;
}

export function Step4Risk({ onSubmit }: Props) {
  const dispatch = useAppDispatch();
  const data = useAppSelector(selectOnboardingData);
  const isSubmitting = useAppSelector(selectIsSubmitting);

  const riskTolerance = data.riskTolerance || 'low';

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-black text-brand-navy">Risk Tolerance?</h2>
        <p className="text-surface-400 text-sm mt-1">
          Aap kitna risk le sakte hain apne side income mein?
        </p>
      </div>

      <div className="space-y-3">
        {RISK_OPTIONS.map(({ value, label, desc, emoji, color, textColor }) => (
          <button
            key={value}
            onClick={() => dispatch(updateData({ riskTolerance: value }))}
            className={`w-full p-4 rounded-2xl border-2 text-left transition-all ${
              riskTolerance === value ? color : 'border-surface-200 bg-white hover:border-surface-300'
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">{emoji}</span>
              <div>
                <div className={`font-bold ${riskTolerance === value ? textColor : 'text-brand-navy'}`}>
                  {label}
                </div>
                <div className="text-surface-400 text-xs mt-0.5">{desc}</div>
              </div>
            </div>
          </button>
        ))}
      </div>

      <div className="flex gap-3">
        <button
          onClick={() => dispatch(prevStep())}
          className="flex-1 py-3.5 border-2 border-surface-200 text-surface-600 font-bold rounded-xl hover:bg-surface-100 transition"
        >
          ← Pichla
        </button>
        <button
          onClick={onSubmit}
          disabled={isSubmitting}
          className="flex-[2] py-3.5 bg-gradient-to-r from-income-green to-[#059669] text-white font-bold rounded-xl disabled:opacity-50 transition"
        >
          {isSubmitting ? 'AI soch raha hai... 🤖' : 'AI Recommendations Dekho 🚀'}
        </button>
      </div>
    </div>
  );
}
