'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Zap } from 'lucide-react';
import { useAppSelector } from '@/store/hooks';
import { selectCurrentUser } from '@/store/slices/auth.slice';
import { useGetStreakQuery } from '@/store/api/streaksApi';

export function TopBar() {
  const user = useAppSelector(selectCurrentUser);
  const { data: streak } = useGetStreakQuery();

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-surface-200">
      <div className="flex items-center justify-between h-14 px-4">
        <Link href="/dashboard">
          <Image
            src="/horizontal-logo.png"
            alt="ZiadaKamao"
            width={140}
            height={36}
            priority
            className="h-7 w-auto"
          />
        </Link>

        <div className="flex items-center gap-3">
          {streak && streak.currentStreak >= 1 && (
            <div className="flex items-center gap-1 bg-streak-lfire text-streak-fire text-xs font-bold px-2.5 py-1 rounded-full">
              <Zap className="w-3 h-3" />
              {streak.currentStreak}
            </div>
          )}
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-blue to-brand-electric flex items-center justify-center text-white text-xs font-black">
            {user?.fullName?.charAt(0).toUpperCase() || 'U'}
          </div>
        </div>
      </div>
    </header>
  );
}
