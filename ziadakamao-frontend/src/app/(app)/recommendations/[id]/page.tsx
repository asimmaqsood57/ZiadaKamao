'use client';

import { use } from 'react';
import { useGetActionPlanQuery } from '@/store/api/recommendationsApi';
import { ActionPlanView } from '@/components/recommendations/ActionPlanView';
import { Skeleton } from '@/components/ui/skeleton';
import type { ActionPlan } from '@/types/recommendation.types';

export default function ActionPlanPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { data: rec, isLoading } = useGetActionPlanQuery(id);

  if (isLoading) {
    return (
      <div className="p-4 space-y-4">
        <Skeleton className="h-8 w-48 rounded-xl" />
        {[1, 2, 3, 4].map((i) => <Skeleton key={i} className="h-40 rounded-2xl" />)}
      </div>
    );
  }

  if (!rec) return null;

  return (
    <div className="pb-24 px-4 pt-4 space-y-4">
      <div>
        <h1 className="text-2xl font-black text-brand-navy">30-Day Action Plan</h1>
        <p className="text-surface-400 text-sm">{rec.incomeStream.name} ke liye</p>
      </div>
      <ActionPlanView actionPlan={rec.actionPlan as ActionPlan} />
    </div>
  );
}
