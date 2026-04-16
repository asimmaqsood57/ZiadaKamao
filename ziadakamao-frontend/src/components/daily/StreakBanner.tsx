import { Flame } from 'lucide-react';

interface Props {
  currentStreak: number;
  totalPoints: number;
}

export function StreakBanner({ currentStreak, totalPoints }: Props) {
  const message =
    currentStreak === 0
      ? 'Complete your first task to start a streak'
      : currentStreak < 3
      ? 'Great start! Keep going to build your streak.'
      : 'Excellent! Don\'t break your streak now.';

  return (
    <div className="bg-gradient-to-r from-brand-navy to-[#0D3380] rounded-2xl p-5 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 bg-streak-lfire rounded-xl flex items-center justify-center shrink-0">
          <Flame className="w-6 h-6 text-streak-fire" />
        </div>
        <div>
          <p className="text-white font-black text-xl leading-none">{currentStreak}-Day Streak</p>
          <p className="text-white/60 text-xs mt-1">{message}</p>
        </div>
      </div>
      <div className="text-right">
        <div className="text-streak-fire font-black text-lg">{totalPoints.toLocaleString()}</div>
        <div className="text-white/50 text-xs">total pts</div>
      </div>
    </div>
  );
}
