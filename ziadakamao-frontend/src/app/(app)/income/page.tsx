'use client';

import { useState } from 'react';
import { useGetIncomeStatsQuery, useGetIncomeLogsQuery } from '@/store/api/incomeApi';
import { GoalProgressBar } from '@/components/income/GoalProgressBar';
import { IncomeChart } from '@/components/income/IncomeChart';
import { IncomeLogList } from '@/components/income/IncomeLogList';
import { Skeleton } from '@/components/ui/skeleton';
import { formatPkr } from '@/lib/utils/formatPkr';
import Link from 'next/link';
import { Plus, TrendingUp, TrendingDown } from 'lucide-react';

export default function IncomePage() {
  const [page, setPage] = useState(1);
  const { data: stats, isLoading: statsLoading } = useGetIncomeStatsQuery();
  const { data: logsData, isLoading: logsLoading } = useGetIncomeLogsQuery({ page, limit: 20 });

  if (statsLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-8 w-40 rounded-xl" />
        <div className="grid grid-cols-2 gap-3">
          <Skeleton className="h-24 rounded-2xl" />
          <Skeleton className="h-24 rounded-2xl" />
        </div>
        <Skeleton className="h-20 rounded-2xl" />
        <Skeleton className="h-48 rounded-2xl" />
      </div>
    );
  }

  const growth = stats?.growthPercent || 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-brand-navy">Income</h1>
          <p className="text-surface-400 text-sm mt-0.5">Your earnings this month</p>
        </div>
        <Link
          href="/income/log"
          className="flex items-center gap-2 bg-income-green text-white text-sm font-bold px-4 py-2.5 rounded-xl hover:bg-[#059669] transition"
        >
          <Plus className="w-4 h-4" />
          Log Income
        </Link>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-surface-200 shadow-sm">
          <p className="text-surface-400 text-xs font-medium mb-2">This Month</p>
          <p className="text-income-green font-black text-2xl">{formatPkr(stats?.totalPkr || 0, true)}</p>
          {growth !== 0 && (
            <div className={`flex items-center gap-1 text-xs font-bold mt-1.5 ${growth > 0 ? 'text-income-green' : 'text-red-500'}`}>
              {growth > 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
              {Math.abs(growth)}% vs last month
            </div>
          )}
        </div>
        <div className="bg-white rounded-2xl p-5 border border-surface-200 shadow-sm">
          <p className="text-surface-400 text-xs font-medium mb-2">Monthly Target</p>
          <p className="text-brand-navy font-black text-2xl">{formatPkr(stats?.targetPkr || 0, true)}</p>
          <p className="text-surface-400 text-xs mt-1.5">{stats?.logsCount || 0} transactions</p>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-surface-200 shadow-sm">
          <p className="text-surface-400 text-xs font-medium mb-2">Goal Progress</p>
          <p className="text-brand-electric font-black text-2xl">{stats?.goalProgress || 0}%</p>
          <p className="text-surface-400 text-xs mt-1.5">of target reached</p>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-surface-200 shadow-sm">
          <p className="text-surface-400 text-xs font-medium mb-2">Growth</p>
          <p className={`font-black text-2xl ${growth >= 0 ? 'text-income-green' : 'text-red-500'}`}>
            {growth >= 0 ? '+' : ''}{growth}%
          </p>
          <p className="text-surface-400 text-xs mt-1.5">month over month</p>
        </div>
      </div>

      {/* Goal progress bar */}
      {stats && (
        <GoalProgressBar
          current={stats.totalPkr}
          target={stats.targetPkr}
          progress={stats.goalProgress}
        />
      )}

      {/* Chart + Logs side by side on desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
        {/* Chart */}
        {stats?.bySource && Object.keys(stats.bySource).length > 0 && (
          <div className="lg:col-span-2">
            <IncomeChart bySource={stats.bySource} />
          </div>
        )}

        {/* Transactions */}
        <div className={stats?.bySource && Object.keys(stats.bySource).length > 0 ? 'lg:col-span-3' : 'lg:col-span-5'}>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-brand-navy font-black">Transactions</h2>
            {logsData && logsData.meta.total > 20 && (
              <div className="flex gap-3">
                <button
                  disabled={page === 1}
                  onClick={() => setPage((p) => p - 1)}
                  className="text-xs text-brand-blue disabled:text-surface-300 font-bold"
                >
                  ← Previous
                </button>
                <button
                  disabled={logsData.logs.length < 20}
                  onClick={() => setPage((p) => p + 1)}
                  className="text-xs text-brand-blue disabled:text-surface-300 font-bold"
                >
                  Next →
                </button>
              </div>
            )}
          </div>
          {logsLoading ? (
            <div className="space-y-2">
              {[1, 2, 3].map((i) => <Skeleton key={i} className="h-16 rounded-xl" />)}
            </div>
          ) : (
            <IncomeLogList logs={logsData?.logs || []} />
          )}
        </div>
      </div>
    </div>
  );
}
