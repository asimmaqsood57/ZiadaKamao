'use client';

import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { updateData, nextStep, selectOnboardingData } from '@/store/slices/onboarding.slice';

const PRIMARY_SKILLS = [
  { value: 'finance_accounts', label: 'Finance & Accounts', emoji: '💰' },
  { value: 'hr_admin', label: 'HR & Admin', emoji: '👥' },
  { value: 'sales_bd', label: 'Sales & BD', emoji: '🤝' },
  { value: 'it_software', label: 'IT & Software', emoji: '💻' },
  { value: 'marketing', label: 'Marketing', emoji: '📣' },
  { value: 'operations', label: 'Operations', emoji: '⚙️' },
  { value: 'management', label: 'Management', emoji: '📊' },
  { value: 'legal', label: 'Legal', emoji: '⚖️' },
  { value: 'procurement', label: 'Procurement', emoji: '📦' },
  { value: 'customer_service', label: 'Customer Service', emoji: '🎧' },
  { value: 'project_mgmt', label: 'Project Management', emoji: '📋' },
  { value: 'other', label: 'Other', emoji: '✨' },
];

export function Step1Skills() {
  const dispatch = useAppDispatch();
  const data = useAppSelector(selectOnboardingData);

  const handleSelect = (value: string) => {
    dispatch(updateData({ primarySkill: value }));
  };

  const handleNext = () => {
    if (!data.primarySkill) return;
    dispatch(nextStep());
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-black text-brand-navy">Aapki Primary Skill kya hai?</h2>
        <p className="text-surface-400 text-sm mt-1">Jo kaam aap office mein karte hain</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {PRIMARY_SKILLS.map(({ value, label, emoji }) => (
          <button
            key={value}
            onClick={() => handleSelect(value)}
            className={`p-4 rounded-2xl border-2 text-left transition-all ${
              data.primarySkill === value
                ? 'border-brand-blue bg-brand-light'
                : 'border-surface-200 bg-white hover:border-surface-400'
            }`}
          >
            <span className="text-2xl">{emoji}</span>
            <p className={`text-sm font-semibold mt-2 ${data.primarySkill === value ? 'text-brand-blue' : 'text-brand-navy'}`}>
              {label}
            </p>
          </button>
        ))}
      </div>

      <div>
        <label className="block text-sm font-semibold text-surface-600 mb-2">
          Job Title (e.g., Finance Manager)
        </label>
        <input
          type="text"
          value={data.jobTitle || ''}
          onChange={(e) => dispatch(updateData({ jobTitle: e.target.value }))}
          placeholder="Apna job title likhein"
          className="w-full px-4 py-3 rounded-xl border border-surface-200 focus:border-brand-blue focus:ring-2 focus:ring-brand-light outline-none transition"
        />
      </div>

      <button
        onClick={handleNext}
        disabled={!data.primarySkill || !data.jobTitle}
        className="w-full py-3.5 bg-gradient-to-r from-brand-blue to-brand-electric text-white font-bold rounded-xl disabled:opacity-40 transition"
      >
        Agla Step →
      </button>
    </div>
  );
}
