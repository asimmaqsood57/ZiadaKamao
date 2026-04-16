'use client';

import { useAppSelector } from '@/store/hooks';
import { selectSubscriptionTier } from '@/store/slices/auth.slice';

interface Props {
  requiredTier: 'pro' | 'plus';
  children: React.ReactNode;
}

const TIER_RANK: Record<string, number> = { free: 0, pro: 1, plus: 2, b2b: 3 };

export function SubscriptionGate({ requiredTier, children }: Props) {
  const tier = useAppSelector(selectSubscriptionTier) || 'free';
  const hasAccess = TIER_RANK[tier] >= TIER_RANK[requiredTier];

  if (hasAccess) return <>{children}</>;

  return (
    <div className="relative">
      <div className="pointer-events-none select-none blur-sm opacity-50">{children}</div>
      <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/80 rounded-2xl p-4 text-center">
        <span className="text-3xl">🔒</span>
        <p className="text-brand-navy font-black mt-2">
          {requiredTier === 'pro' ? 'Pro' : 'Plus'} Feature
        </p>
        <p className="text-surface-400 text-xs mt-1">
          Upgrade karein yeh feature unlock karne ke liye
        </p>
        <button className="mt-3 bg-gradient-to-r from-brand-blue to-brand-electric text-white text-xs font-bold px-4 py-2 rounded-xl">
          Upgrade →
        </button>
      </div>
    </div>
  );
}
