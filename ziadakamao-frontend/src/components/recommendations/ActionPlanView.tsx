import type { ActionPlan } from '@/types/recommendation.types';

interface Props {
  actionPlan: ActionPlan;
}

const POINT_COLORS: Record<number, string> = {
  50: 'bg-brand-light text-brand-blue',
  75: 'bg-streak-lfire text-streak-fire',
  100: 'bg-income-lgreen text-income-green',
};

export function ActionPlanView({ actionPlan }: Props) {
  if (!actionPlan?.weeks?.length) {
    return (
      <div className="bg-surface-100 rounded-2xl p-6 text-center">
        <p className="text-surface-400">Action plan generate ho raha hai... 🤖</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {actionPlan.weeks.map((week) => (
        <div key={week.weekNumber} className="bg-white rounded-2xl border border-surface-200 overflow-hidden">
          <div className="bg-gradient-to-r from-brand-navy to-[#0D3380] p-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-brand-light text-xs font-bold">WEEK {week.weekNumber}</span>
                <h3 className="text-white font-black">{week.theme}</h3>
              </div>
            </div>
            <p className="text-surface-400 text-xs mt-1">Goal: {week.goal}</p>
          </div>

          <div className="divide-y divide-surface-100">
            {week.tasks.map((task, i) => (
              <div key={i} className="p-4 flex items-start gap-3">
                <div className="w-8 h-8 rounded-xl bg-surface-100 flex items-center justify-center text-surface-600 text-xs font-bold shrink-0">
                  D{task.day}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-brand-navy font-semibold text-sm">{task.title}</p>
                  {task.description && (
                    <p className="text-surface-400 text-xs mt-0.5 line-clamp-2">{task.description}</p>
                  )}
                  <div className="flex items-center gap-2 mt-1.5">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${POINT_COLORS[task.points] || 'bg-surface-100 text-surface-600'}`}>
                      +{task.points} pts
                    </span>
                    <span className="text-[10px] text-surface-400">~{task.estimatedMinutes} min</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
