import { formatPkr } from '@/lib/utils/formatPkr';
import { cn } from '@/lib/utils/cn';

interface Props {
  amount: number;
  compact?: boolean;
  className?: string;
}

export function PkrBadge({ amount, compact = false, className }: Props) {
  return (
    <span className={cn('font-black tabular-nums text-income-green', className)}>
      {formatPkr(amount, compact)}
    </span>
  );
}
