'use client';

import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { updateData, nextStep, prevStep, selectOnboardingData } from '@/store/slices/onboarding.slice';
import { formatPkr } from '@/lib/utils/formatPkr';

const TARGETS = [10000, 25000, 50000, 75000, 100000, 200000];

export function Step2Goal() {
  const dispatch = useAppDispatch();
  const data = useAppSelector(selectOnboardingData);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-black text-brand-navy">Monthly Income Target?</h2>
        <p className="text-surface-400 text-sm mt-1">9 to 5 ke baad kitna extra kamana chahte hain?</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {TARGETS.map((amount) => (
          <button
            key={amount}
            onClick={() => dispatch(updateData({ monthlyIncomeTargetPkr: amount }))}
            className={`p-4 rounded-2xl border-2 text-center transition-all ${
              data.monthlyIncomeTargetPkr === amount
                ? 'border-income-green bg-income-lgreen'
                : 'border-surface-200 bg-white hover:border-surface-400'
            }`}
          >
            <div className={`text-lg font-black ${data.monthlyIncomeTargetPkr === amount ? 'text-income-green' : 'text-brand-navy'}`}>
              {formatPkr(amount, true)}
            </div>
            <div className="text-surface-400 text-xs mt-1">per month</div>
          </button>
        ))}
      </div>

      <div>
        <label className="block text-sm font-semibold text-surface-600 mb-2">
          Ya custom amount likhein (PKR)
        </label>
        <input
          type="number"
          value={data.monthlyIncomeTargetPkr || ''}
          onChange={(e) => dispatch(updateData({ monthlyIncomeTargetPkr: Number(e.target.value) }))}
          placeholder="e.g. 40000"
          min={10000}
          max={1000000}
          className="w-full px-4 py-3 rounded-xl border border-surface-200 focus:border-brand-blue focus:ring-2 focus:ring-brand-light outline-none transition"
        />
      </div>

      <div className="flex gap-3">
        <button
          onClick={() => dispatch(prevStep())}
          className="flex-1 py-3.5 border-2 border-surface-200 text-surface-600 font-bold rounded-xl hover:bg-surface-100 transition"
        >
          ← Pichla
        </button>
        <button
          onClick={() => dispatch(nextStep())}
          disabled={!data.monthlyIncomeTargetPkr || data.monthlyIncomeTargetPkr < 10000}
          className="flex-[2] py-3.5 bg-gradient-to-r from-brand-blue to-brand-electric text-white font-bold rounded-xl disabled:opacity-40 transition"
        >
          Agla Step →
        </button>
      </div>
    </div>
  );
}
