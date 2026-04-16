'use client';

import { useGetStreakQuery } from '@/store/api/streaksApi';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export function WeekDots() {
  const { data: streak } = useGetStreakQuery();
  const today = new Date().getDay();
  const todayIndex = today === 0 ? 6 : today - 1;

  return (
    <div className="bg-white rounded-2xl p-4 border border-surface-200">
      <p className="text-xs font-bold text-surface-400 mb-3 uppercase tracking-wider">This Week</p>
      <div className="flex justify-between">
        {DAYS.map((day, i) => {
          const isPast = i < todayIndex;
          const isToday = i === todayIndex;
          const isActive = isPast && streak && streak.currentStreak > 0;

          return (
            <div key={day} className="flex flex-col items-center gap-1.5">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                isToday
                  ? 'bg-brand-blue text-white ring-2 ring-brand-blue ring-offset-2'
                  : isActive
                  ? 'bg-income-green text-white'
                  : isPast
                  ? 'bg-surface-200 text-surface-400'
                  : 'bg-surface-100 text-surface-300'
              }`}>
                {isActive ? '✓' : isToday ? '•' : ''}
              </div>
              <span className={`text-[10px] font-semibold ${isToday ? 'text-brand-blue' : 'text-surface-400'}`}>
                {day}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
