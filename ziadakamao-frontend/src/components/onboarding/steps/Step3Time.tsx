'use client';

import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { updateData, nextStep, prevStep, selectOnboardingData } from '@/store/slices/onboarding.slice';

const HOURS_OPTIONS = [2, 4, 6, 8, 10, 15, 20];

export function Step3Time() {
  const dispatch = useAppDispatch();
  const data = useAppSelector(selectOnboardingData);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-black text-brand-navy">Free Time kitna hai?</h2>
        <p className="text-surface-400 text-sm mt-1">
          9 to 5 ke baad ya weekends mein kitne ghante de sakte hain?
        </p>
      </div>

      <div className="grid grid-cols-4 gap-2">
        {HOURS_OPTIONS.map((h) => (
          <button
            key={h}
            onClick={() => dispatch(updateData({ freeHoursPerWeek: h }))}
            className={`p-3 rounded-xl border-2 text-center transition-all ${
              data.freeHoursPerWeek === h
                ? 'border-brand-blue bg-brand-light'
                : 'border-surface-200 bg-white hover:border-surface-400'
            }`}
          >
            <div className={`font-black ${data.freeHoursPerWeek === h ? 'text-brand-blue' : 'text-brand-navy'}`}>
              {h}
            </div>
            <div className="text-surface-400 text-[10px]">hrs/wk</div>
          </button>
        ))}
      </div>

      <div>
        <label className="block text-sm font-semibold text-surface-600 mb-2">
          Startup Capital (PKR) — 0 bhi theek hai
        </label>
        <input
          type="number"
          value={data.startupCapitalPkr ?? ''}
          onChange={(e) => dispatch(updateData({ startupCapitalPkr: Number(e.target.value) }))}
          placeholder="e.g. 10000"
          min={0}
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
          disabled={!data.freeHoursPerWeek}
          className="flex-[2] py-3.5 bg-gradient-to-r from-brand-blue to-brand-electric text-white font-bold rounded-xl disabled:opacity-40 transition"
        >
          Agla Step →
        </button>
      </div>
    </div>
  );
}
