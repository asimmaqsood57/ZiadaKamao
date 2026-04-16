import { cn } from '@/lib/utils/cn';

interface Props {
  score: number;
}

export function MatchScoreBar({ score }: Props) {
  const color =
    score >= 80 ? 'from-income-green to-[#059669]' :
    score >= 60 ? 'from-brand-blue to-brand-electric' :
    'from-streak-fire to-[#D97706]';

  return (
    <div className="flex items-center gap-3">
      <div className="flex-1 h-2 bg-surface-100 rounded-full overflow-hidden">
        <div
          className={cn('h-full rounded-full bg-gradient-to-r transition-all', color)}
          style={{ width: `${score}%` }}
        />
      </div>
      <span className={cn(
        'text-sm font-black tabular-nums',
        score >= 80 ? 'text-income-green' : score >= 60 ? 'text-brand-blue' : 'text-streak-fire'
      )}>
        {score}%
      </span>
    </div>
  );
}
