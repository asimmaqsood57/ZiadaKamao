'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, CheckSquare, TrendingUp, Users, Settings } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

const nav = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Home' },
  { href: '/daily', icon: CheckSquare, label: 'Tasks' },
  { href: '/income', icon: TrendingUp, label: 'Income' },
  { href: '/community', icon: Users, label: 'Community' },
  { href: '/settings', icon: Settings, label: 'Settings' },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-surface-200 pb-safe">
      <div className="flex items-center justify-around h-16 max-w-lg mx-auto px-2">
        {nav.map(({ href, icon: Icon, label }) => {
          const active = pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex flex-col items-center gap-0.5 px-3 py-2 rounded-xl transition-colors',
                active ? 'text-brand-blue' : 'text-surface-400 hover:text-surface-600',
              )}
            >
              <Icon
                className={cn('w-5 h-5', active && 'stroke-[2.5]')}
                strokeWidth={active ? 2.5 : 1.8}
              />
              <span className={cn('text-[10px] font-semibold', active && 'font-bold')}>
                {label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
