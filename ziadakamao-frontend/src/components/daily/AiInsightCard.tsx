'use client';

import { useGetIncomeStatsQuery } from '@/store/api/incomeApi';
import { Sparkles } from 'lucide-react';

export function AiInsightCard() {
  const { data: income } = useGetIncomeStatsQuery();

  const getInsight = () => {
    if (!income) return 'Complete your tasks today and build your streak.';
    if (income.goalProgress >= 100) return 'Congratulations! You have hit your income goal this month.';
    if (income.goalProgress >= 50) return `Outstanding progress — ${income.goalProgress}% of your goal achieved. Keep the momentum.`;
    if (income.logsCount === 0) return 'Log your first earning to get personalized income insights.';
    return `You are ${100 - income.goalProgress}% away from your target. Focus on one billable task today.`;
  };

  return (
    <div className="bg-gradient-to-br from-brand-navy to-[#0D3380] rounded-2xl p-5">
      <div className="flex gap-4">
        <div className="w-9 h-9 bg-white/10 rounded-xl flex items-center justify-center shrink-0">
          <Sparkles className="w-4.5 h-4.5 text-brand-electric" />
        </div>
        <div>
          <p className="text-brand-light text-xs font-bold mb-1.5 uppercase tracking-wider">AI Insight</p>
          <p className="text-white/80 text-sm leading-relaxed">{getInsight()}</p>
        </div>
      </div>
    </div>
  );
}
