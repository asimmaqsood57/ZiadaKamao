import Image from 'next/image';
import { formatPkr } from '@/lib/utils/formatPkr';

// Public share card page — no auth required
// Data fetched server-side directly from API

interface ShareCardPageProps {
  params: { userId: string };
}

async function getPublicShareCard(userId: string) {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api/v1';
  try {
    const res = await fetch(`${apiUrl}/share-card/public/${userId}`, {
      next: { revalidate: 300 }, // 5 min cache
    });
    if (!res.ok) return null;
    const json = await res.json();
    return json.data;
  } catch {
    return null;
  }
}

export default async function PublicShareCardPage({ params }: ShareCardPageProps) {
  const card = await getPublicShareCard(params.userId);

  if (!card) {
    return (
      <div className="min-h-screen bg-brand-navy flex items-center justify-center p-6">
        <div className="text-center text-white">
          <p className="text-4xl mb-4">😕</p>
          <p className="font-black text-xl">Share card nahi mila</p>
          <p className="text-surface-400 text-sm mt-2">Ya toh profile private hai, ya link galat hai</p>
        </div>
      </div>
    );
  }

  const { user, stats, chosenStream, milestones } = card;

  const progressPct = stats.monthlyTargetPkr > 0
    ? Math.min(100, Math.round((stats.monthlyIncomePkr / stats.monthlyTargetPkr) * 100))
    : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-navy via-[#0D2B6E] to-[#0D1B3E] flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        {/* Card */}
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-6 space-y-5">
          {/* Header */}
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-brand-electric flex items-center justify-center text-white font-black text-3xl mx-auto mb-3">
              {user.fullName.charAt(0)}
            </div>
            <h1 className="text-white font-black text-2xl">{user.fullName}</h1>
            {user.city && <p className="text-surface-400 text-sm">{user.city}</p>}
            {user.jobTitle && <p className="text-brand-electric text-xs font-bold mt-1">{user.jobTitle}</p>}
            <p className="text-surface-400 text-xs mt-1">{user.daysSinceJoined} days on ZiadaKamao</p>
          </div>

          {/* Main income stat */}
          <div className="bg-income-green/10 border border-income-green/30 rounded-2xl p-4 text-center">
            <p className="text-income-green text-xs font-bold uppercase tracking-wider mb-1">Is Mahine Ki Kamaai</p>
            <p className="text-income-green font-black text-4xl">{formatPkr(stats.monthlyIncomePkr, true)}</p>
          </div>

          {/* Goal progress */}
          {stats.monthlyTargetPkr > 0 && (
            <div>
              <div className="flex justify-between text-xs text-surface-400 mb-1.5">
                <span>Goal Progress</span>
                <span className="text-income-green font-bold">{progressPct}%</span>
              </div>
              <div className="bg-white/10 rounded-full h-2">
                <div
                  className="bg-income-green h-2 rounded-full transition-all"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <p className="text-surface-400 text-xs mt-1 text-right">
                Target: {formatPkr(stats.monthlyTargetPkr, true)}
              </p>
            </div>
          )}

          {/* Stats grid */}
          <div className="grid grid-cols-3 gap-3">
            <div className="text-center">
              <p className="text-streak-fire font-black text-xl">{stats.currentStreak}</p>
              <p className="text-surface-400 text-xs">Day Streak</p>
            </div>
            <div className="text-center">
              <p className="text-brand-electric font-black text-xl">{stats.totalPoints.toLocaleString()}</p>
              <p className="text-surface-400 text-xs">Points</p>
            </div>
            <div className="text-center">
              <p className="text-white font-black text-xl">{formatPkr(stats.totalEarnedPkr, true)}</p>
              <p className="text-surface-400 text-xs">Total Earned</p>
            </div>
          </div>

          {/* Chosen stream */}
          {chosenStream && (
            <div className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 flex items-center gap-2">
              <span className="text-lg">💼</span>
              <div>
                <p className="text-white text-xs font-bold">{chosenStream.name}</p>
                <p className="text-surface-400 text-xs">{chosenStream.category}</p>
              </div>
            </div>
          )}

          {/* Milestones */}
          {milestones && milestones.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {milestones.slice(0, 4).map((m: { type: string; amountPkr?: number; achievedAt: string }, i: number) => (
                <span
                  key={i}
                  className="text-xs bg-white/10 text-white font-bold px-3 py-1 rounded-full"
                >
                  {m.type === 'first_earning' ? '🎉 First Rs.' : m.type === 'monthly_target' ? '🎯 Target Hit' : `⭐ ${formatPkr(m.amountPkr || 0, true)}`}
                </span>
              ))}
            </div>
          )}

          {/* CTA */}
          <div className="text-center pt-2 border-t border-white/10">
            <p className="text-surface-400 text-xs mb-3">Aap bhi start karein!</p>
            <a href="/" className="inline-block">
              <Image
                src="/horizontal-logo.png"
                alt="ZiadaKamao"
                width={160}
                height={40}
                className="h-8 w-auto mx-auto brightness-0 invert"
              />
            </a>
          </div>
        </div>

        {/* Watermark */}
        <p className="text-center text-white/30 text-xs mt-4">
          Pakistan&apos;s AI Freelance Income Tracker
        </p>
      </div>
    </div>
  );
}
