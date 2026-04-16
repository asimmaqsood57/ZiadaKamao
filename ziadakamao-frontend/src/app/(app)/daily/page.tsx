'use client';

import { motion } from 'framer-motion';
import { useGetTodaysTasksQuery, useCompleteTaskMutation } from '@/store/api/tasksApi';
import { useGetStreakQuery } from '@/store/api/streaksApi';
import { StreakBanner } from '@/components/daily/StreakBanner';
import { TaskCard } from '@/components/daily/TaskCard';
import { WeekDots } from '@/components/daily/WeekDots';
import { AiInsightCard } from '@/components/daily/AiInsightCard';
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from 'sonner';

export default function DailyPage() {
  const { data: tasks, isLoading } = useGetTodaysTasksQuery();
  const { data: streak } = useGetStreakQuery();
  const [completeTask] = useCompleteTaskMutation();

  const completedCount = tasks?.filter((t) => t.isCompleted).length || 0;
  const totalCount = tasks?.length || 0;
  const allDone = totalCount > 0 && completedCount === totalCount;

  const handleComplete = async (taskId: string) => {
    try {
      await completeTask(taskId).unwrap();
      toast.success('Task completed! Points added.');
    } catch {
      toast.error('Could not complete task. Please try again.');
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-20 rounded-2xl" />
        <Skeleton className="h-10 rounded-xl" />
        {[1, 2, 3].map((i) => <Skeleton key={i} className="h-24 rounded-2xl" />)}
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-brand-navy">Today&apos;s Tasks</h1>
          <p className="text-surface-400 text-sm mt-0.5">{completedCount} of {totalCount} completed</p>
        </div>
        {allDone && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="flex items-center gap-2 bg-income-lgreen text-income-green text-sm font-bold px-3 py-1.5 rounded-full"
          >
            🎉 All done!
          </motion.div>
        )}
      </div>

      {/* Streak banner */}
      {streak && (
        <StreakBanner currentStreak={streak.currentStreak} totalPoints={streak.totalPoints} />
      )}

      {/* Week dots */}
      <WeekDots />

      {/* Progress bar */}
      {totalCount > 0 && (
        <div className="bg-surface-100 rounded-full h-1.5">
          <motion.div
            className="bg-brand-electric h-1.5 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${(completedCount / totalCount) * 100}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
        </div>
      )}

      {/* All done banner */}
      {allDone && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-income-green/10 border border-income-green/30 rounded-2xl p-4 text-center"
        >
          <p className="text-income-green font-black text-lg">All tasks complete for today 🏆</p>
          <p className="text-surface-600 text-sm mt-1">Excellent work. See you tomorrow!</p>
        </motion.div>
      )}

      {/* Task list */}
      {!tasks?.length ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-surface-200">
          <p className="text-4xl mb-3">📋</p>
          <p className="text-brand-navy font-bold">No tasks yet</p>
          <p className="text-surface-400 text-sm mt-1">Your tasks for today will appear here</p>
        </div>
      ) : (
        <div className="space-y-3 lg:grid lg:grid-cols-2 lg:gap-3 lg:space-y-0">
          {tasks.map((task, i) => (
            <motion.div
              key={task.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <TaskCard task={task} onComplete={handleComplete} />
            </motion.div>
          ))}
        </div>
      )}

      {/* AI insight */}
      <AiInsightCard />
    </div>
  );
}
