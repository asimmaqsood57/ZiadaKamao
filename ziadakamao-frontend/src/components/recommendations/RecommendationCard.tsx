'use client';

import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { Clock, DollarSign, TrendingUp } from 'lucide-react';
import { useChooseRecommendationMutation } from '@/store/api/recommendationsApi';
import { MatchScoreBar } from './MatchScoreBar';
import { formatPkr } from '@/lib/utils/formatPkr';
import type { Recommendation } from '@/types/recommendation.types';

const RISK_COLORS: Record<string, string> = {
  very_low: 'bg-income-lgreen text-income-green',
  low: 'bg-brand-light text-brand-blue',
  medium: 'bg-streak-lfire text-streak-fire',
  high: 'bg-red-50 text-red-500',
};

const RANK_LABELS = ['🥇 Best Match', '🥈 Second Choice', '🥉 Third Option'];

interface Props {
  recommendation: Recommendation;
}

export function RecommendationCard({ recommendation: rec }: Props) {
  const router = useRouter();
  const [choose, { isLoading }] = useChooseRecommendationMutation();

  const handleChoose = async () => {
    try {
      await choose(rec.id).unwrap();
      toast.success(`${rec.incomeStream.name} selected! Your action plan is being prepared.`);
      router.push('/dashboard');
    } catch (err: any) {
      toast.error(err?.data?.error?.message || 'Could not select this option. Please try again.');
    }
  };

  return (
    <div className={`bg-white rounded-3xl border-2 p-5 space-y-4 ${rec.isChosen ? 'border-income-green' : 'border-surface-200'}`}>
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-bold text-surface-400">{RANK_LABELS[rec.rank - 1] || `#${rec.rank}`}</span>
            {rec.isChosen && (
              <span className="text-xs font-bold bg-income-lgreen text-income-green px-2 py-0.5 rounded-full">
                ✓ Chosen
              </span>
            )}
          </div>
          <h3 className="text-brand-navy font-black text-lg leading-tight">{rec.incomeStream.name}</h3>
          {rec.incomeStream.nameUrdu && (
            <p className="text-surface-400 text-sm">{rec.incomeStream.nameUrdu}</p>
          )}
        </div>
        <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${RISK_COLORS[rec.incomeStream.riskLevel]}`}>
          {rec.incomeStream.riskLevel.replace('_', ' ')}
        </span>
      </div>

      {/* Match score */}
      <div>
        <p className="text-xs font-semibold text-surface-400 mb-1.5">AI Match Score</p>
        <MatchScoreBar score={rec.matchScore} />
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-2">
        <div className="bg-surface-50 rounded-xl p-2.5 text-center">
          <DollarSign className="w-3.5 h-3.5 text-income-green mx-auto mb-1" />
          <div className="text-income-green font-black text-xs">
            {formatPkr(rec.incomeStream.minEarningPkr, true)}+
          </div>
          <div className="text-surface-400 text-[10px]">per month</div>
        </div>
        <div className="bg-surface-50 rounded-xl p-2.5 text-center">
          <Clock className="w-3.5 h-3.5 text-brand-blue mx-auto mb-1" />
          <div className="text-brand-blue font-black text-xs">
            {rec.incomeStream.minHoursPerWeek}–{rec.incomeStream.maxHoursPerWeek}h
          </div>
          <div className="text-surface-400 text-[10px]">per week</div>
        </div>
        <div className="bg-surface-50 rounded-xl p-2.5 text-center">
          <TrendingUp className="w-3.5 h-3.5 text-streak-fire mx-auto mb-1" />
          <div className="text-streak-fire font-black text-xs">
            {rec.incomeStream.startupCostPkr === 0 ? 'Free' : formatPkr(rec.incomeStream.startupCostPkr, true)}
          </div>
          <div className="text-surface-400 text-[10px]">to start</div>
        </div>
      </div>

      {/* Personalized reason */}
      <div className="bg-surface-50 rounded-xl p-3">
        <p className="text-surface-600 text-sm leading-relaxed">🤖 {rec.personalizedReason}</p>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5">
        {rec.incomeStream.tags.slice(0, 4).map((tag) => (
          <span key={tag} className="text-[11px] bg-brand-light text-brand-blue px-2 py-0.5 rounded-full font-semibold">
            {tag}
          </span>
        ))}
      </div>

      {/* CTA */}
      {!rec.isChosen && (
        <button
          onClick={handleChoose}
          disabled={isLoading}
          className="w-full py-3.5 bg-gradient-to-r from-brand-blue to-brand-electric text-white font-bold rounded-xl shadow-lg disabled:opacity-60 transition"
        >
          {isLoading ? 'Selecting...' : `Choose This Path →`}
        </button>
      )}
    </div>
  );
}
