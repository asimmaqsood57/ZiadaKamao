'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { selectCurrentUser, logout } from '@/store/slices/auth.slice';
import { useGetStreakQuery } from '@/store/api/streaksApi';
import { LayoutDashboard, CheckSquare, TrendingUp, Users, Settings, LogOut, Zap, Star } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { useRouter } from 'next/navigation';

const nav = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/daily', icon: CheckSquare, label: 'Daily Tasks' },
  { href: '/income', icon: TrendingUp, label: 'Income' },
  { href: '/recommendations', icon: Star, label: 'AI Recommendations' },
  { href: '/community', icon: Users, label: 'Community' },
  { href: '/settings', icon: Settings, label: 'Settings' },
];

export function Sidebar() {
  const pathname = usePathname();
  const dispatch = useAppDispatch();
  const router = useRouter();
  const user = useAppSelector(selectCurrentUser);
  const { data: streak } = useGetStreakQuery();

  const handleLogout = () => {
    dispatch(logout());
    router.replace('/login');
  };

  return (
    <aside className="hidden lg:flex flex-col w-64 min-h-screen bg-white border-r border-surface-200 fixed top-0 left-0 z-40">
      {/* Logo */}
      <div className="px-6 py-5 border-b border-surface-100">
        <Link href="/dashboard">
          <Image
            src="/horizontal-logo.png"
            alt="ZiadaKamao"
            width={160}
            height={40}
            className="h-9 w-auto"
            priority
          />
        </Link>
      </div>

      {/* Streak badge */}
      {streak && streak.currentStreak >= 1 && (
        <div className="mx-4 mt-4 flex items-center gap-2 bg-streak-lfire text-streak-fire text-xs font-bold px-3 py-2 rounded-xl">
          <Zap className="w-3.5 h-3.5 shrink-0" />
          <span>{streak.currentStreak} day streak · {streak.totalPoints.toLocaleString()} pts</span>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-0.5">
        {nav.map(({ href, icon: Icon, label }) => {
          const active = pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all',
                active
                  ? 'bg-brand-light text-brand-blue'
                  : 'text-surface-600 hover:bg-surface-100 hover:text-brand-navy',
              )}
            >
              <Icon className={cn('w-4.5 h-4.5 shrink-0', active ? 'text-brand-blue' : 'text-surface-400')} strokeWidth={active ? 2.5 : 1.8} />
              {label}
            </Link>
          );
        })}
      </nav>

      {/* User section */}
      <div className="border-t border-surface-100 p-4 space-y-3">
        <div className="flex items-center gap-3 px-1">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-blue to-brand-electric flex items-center justify-center text-white text-sm font-black shrink-0">
            {user?.fullName?.charAt(0).toUpperCase() || 'U'}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-brand-navy font-bold text-sm truncate">{user?.fullName}</p>
            <p className="text-surface-400 text-xs truncate">{user?.email}</p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-semibold text-surface-500 hover:bg-red-50 hover:text-red-500 transition"
        >
          <LogOut className="w-4 h-4" />
          Sign Out
        </button>
      </div>
    </aside>
  );
}
