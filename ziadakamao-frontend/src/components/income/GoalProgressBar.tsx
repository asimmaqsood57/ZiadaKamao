import { formatPkr } from '@/lib/utils/formatPkr';

interface Props {
  current: number;
  target: number;
  progress: number;
}

export function GoalProgressBar({ current, target, progress }: Props) {
  const capped = Math.min(progress, 100);

  return (
    <div className="bg-white rounded-2xl p-4 border border-surface-200">
      <div className="flex items-center justify-between mb-2">
        <p className="text-sm font-bold text-surface-600">Monthly Goal</p>
        <span className={`text-sm font-black ${capped >= 100 ? 'text-income-green' : 'text-brand-blue'}`}>
          {capped}%
        </span>
      </div>
      <div className="h-3 bg-surface-100 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-700 ${
            capped >= 100
              ? 'bg-gradient-to-r from-income-green to-[#059669]'
              : 'bg-gradient-to-r from-brand-blue to-brand-electric'
          }`}
          style={{ width: `${capped}%` }}
        />
      </div>
      <div className="flex justify-between mt-2">
        <span className="text-xs text-income-green font-semibold">{formatPkr(current, true)} earned</span>
        <span className="text-xs text-surface-400">Goal: {formatPkr(target, true)}</span>
      </div>
    </div>
  );
}
