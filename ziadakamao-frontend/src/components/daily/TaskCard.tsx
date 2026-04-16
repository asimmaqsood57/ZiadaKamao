'use client';

import { CheckCircle2, Circle, Clock } from 'lucide-react';
import type { DailyTask } from '@/types/income.types';
import { cn } from '@/lib/utils/cn';

const POINT_COLORS: Record<number, string> = {
  50: 'bg-brand-light text-brand-blue',
  75: 'bg-streak-lfire text-streak-fire',
  100: 'bg-income-lgreen text-income-green',
};

interface Props {
  task: DailyTask;
  onComplete: (id: string) => void;
}

export function TaskCard({ task, onComplete }: Props) {
  return (
    <div
      className={cn(
        'bg-white rounded-2xl p-4 border-2 transition-all',
        task.isCompleted ? 'border-income-green bg-income-lgreen/20' : 'border-surface-200',
      )}
    >
      <div className="flex items-start gap-3">
        <button
          onClick={() => !task.isCompleted && onComplete(task.id)}
          disabled={task.isCompleted}
          className="mt-0.5 shrink-0"
        >
          {task.isCompleted ? (
            <CheckCircle2 className="w-6 h-6 text-income-green" />
          ) : (
            <Circle className="w-6 h-6 text-surface-300 hover:text-brand-blue transition" />
          )}
        </button>

        <div className="flex-1 min-w-0">
          <p className={cn(
            'font-bold text-sm leading-snug',
            task.isCompleted ? 'line-through text-surface-400' : 'text-brand-navy',
          )}>
            {task.title}
          </p>
          {task.description && (
            <p className="text-surface-400 text-xs mt-1 leading-relaxed">{task.description}</p>
          )}
          <div className="flex items-center gap-2 mt-2">
            <span className={cn(
              'text-[11px] font-bold px-2 py-0.5 rounded-full',
              POINT_COLORS[task.points] || 'bg-surface-100 text-surface-600',
            )}>
              +{task.points} pts
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
