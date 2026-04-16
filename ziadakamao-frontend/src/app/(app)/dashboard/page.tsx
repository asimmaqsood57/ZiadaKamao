'use client';

import { motion } from 'framer-motion';
import { useAppSelector } from '@/store/hooks';
import { selectCurrentUser } from '@/store/slices/auth.slice';
import { useGetIncomeStatsQuery } from '@/store/api/incomeApi';
import { useGetStreakQuery } from '@/store/api/streaksApi';
import { useGetTodaysTasksQuery } from '@/store/api/tasksApi';
import { GoalProgressBar } from '@/components/income/GoalProgressBar';
import { formatPkr } from '@/lib/utils/formatPkr';
import Link from 'next/link';
import { ArrowRight, CheckSquare, TrendingUp, Flame, Trophy } from 'lucide-react';

export default function DashboardPage() {
  const user = useAppSelector(selectCurrentUser);
  const { data: income } = useGetIncomeStatsQuery();
  const { data: streak } = useGetStreakQuery();
  const { data: tasks } = useGetTodaysTasksQuery();

  const completedTasks = tasks?.filter((t) => t.isCompleted).length || 0;
  const totalTasks = tasks?.length || 0;
  const firstName = user?.fullName?.split(' ')[0] || 'there';

  const stats = [
    {
      icon: CheckSquare,
      label: 'Tasks Today',
      value: `${completedTasks}/${totalTasks}`,
      sub: 'completed',
      color: 'text-brand-blue',
      bg: 'bg-brand-light',
      iconColor: 'text-brand-blue',
    },
    {
      icon: Flame,
      label: 'Current Streak',
      value: `${streak?.currentStreak || 0}`,
      sub: 'days',
      color: 'text-streak-fire',
      bg: 'bg-streak-lfire',
      iconColor: 'text-streak-fire',
    },
    {
      icon: TrendingUp,
      label: 'This Month',
      value: formatPkr(income?.totalPkr || 0, true),
      sub: 'earned',
      color: 'text-income-green',
      bg: 'bg-income-lgreen',
      iconColor: 'text-income-green',
    },
    {
      icon: Trophy,
      label: 'Total Points',
      value: `${(streak?.totalPoints || 0).toLocaleString()}`,
      sub: 'points',
      color: 'text-brand-electric',
      bg: 'bg-brand-light',
      iconColor: 'text-brand-electric',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <p className="text-surface-400 text-sm font-medium">Good day,</p>
          <h1 className="text-brand-navy text-3xl font-black tracking-tight">{firstName}</h1>
          {streak && streak.currentStreak >= 3 && (
            <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 bg-streak-lfire text-streak-fire rounded-full mt-2">
              🔥 {streak.currentStreak}-day streak — keep it up!
            </span>
          )}
        </div>
        <div className="text-right hidden sm:block">
          <div className="text-income-green font-black text-2xl">{formatPkr(income?.totalPkr || 0, true)}</div>
          <div className="text-surface-400 text-xs mt-0.5">earned this month</div>
        </div>
      </div>

      {/* Goal progress */}
      {income && (
        <GoalProgressBar current={income.totalPkr} target={income.targetPkr} progress={income.goalProgress} />
      )}

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
            className="bg-white rounded-2xl p-5 border border-surface-200 shadow-sm"
          >
            <div className={`w-9 h-9 rounded-xl ${stat.bg} flex items-center justify-center mb-3`}>
              <stat.icon className={`w-4.5 h-4.5 ${stat.iconColor}`} strokeWidth={2} />
            </div>
            <div className={`font-black text-2xl ${stat.color}`}>{stat.value}</div>
            <div className="text-surface-400 text-xs mt-0.5 font-medium">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Two-column section on desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* AI Insight */}
        <div className="bg-gradient-to-br from-brand-navy to-[#0D3380] rounded-2xl p-5">
          <div className="flex gap-3">
            <div className="w-9 h-9 bg-white/10 rounded-xl flex items-center justify-center shrink-0">
              <span className="text-lg">🤖</span>
            </div>
            <div>
              <p className="text-brand-light text-xs font-bold mb-1.5 uppercase tracking-wider">AI Weekly Analysis</p>
              <p className="text-white/80 text-sm leading-relaxed">
                You are{' '}
                <strong className="text-income-green">{income?.growthPercent || 0}% ahead</strong>{' '}
                of your income target. Maintain this pace to{' '}
                <strong className="text-streak-fire">exceed your monthly goal</strong>. 🎯
              </p>
            </div>
          </div>
        </div>

        {/* Quick actions */}
        <div className="grid grid-cols-2 gap-3">
          <Link
            href="/daily"
            className="bg-white rounded-2xl p-4 border border-surface-200 hover:border-brand-blue hover:shadow-sm transition-all group"
          >
            <CheckSquare className="w-5 h-5 text-brand-blue mb-2" />
            <p className="text-brand-navy font-bold text-sm">Daily Tasks</p>
            <p className="text-surface-400 text-xs mt-0.5">
              {completedTasks}/{totalTasks} done
            </p>
            <ArrowRight className="w-3.5 h-3.5 text-surface-300 group-hover:text-brand-blue mt-2 transition" />
          </Link>
          <Link
            href="/income/log"
            className="bg-white rounded-2xl p-4 border border-surface-200 hover:border-income-green hover:shadow-sm transition-all group"
          >
            <TrendingUp className="w-5 h-5 text-income-green mb-2" />
            <p className="text-brand-navy font-bold text-sm">Log Income</p>
            <p className="text-surface-400 text-xs mt-0.5">Record earnings</p>
            <ArrowRight className="w-3.5 h-3.5 text-surface-300 group-hover:text-income-green mt-2 transition" />
          </Link>
        </div>
      </div>
    </div>
  );
}
