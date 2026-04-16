'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  useGetCommunityFeedQuery,
  useGetMonthlyLeaderboardQuery,
  useCreatePostMutation,
  useLikePostMutation,
  useGetCommunityMilestonesQuery,
} from '@/store/api/communityApi';
import { Skeleton } from '@/components/ui/skeleton';
import { formatPkr } from '@/lib/utils/formatPkr';
import { toast } from 'sonner';
import { Heart, Trophy, Users, Send } from 'lucide-react';
import { formatDate } from '@/lib/utils/formatDate';

type Tab = 'feed' | 'wins' | 'leaderboard';

export default function CommunityPage() {
  const [tab, setTab] = useState<Tab>('feed');
  const [postContent, setPostContent] = useState('');

  const { data: feed, isLoading: feedLoading } = useGetCommunityFeedQuery({ page: 1 });
  const { data: milestones, isLoading: milestonesLoading } = useGetCommunityMilestonesQuery();
  const { data: leaderboard, isLoading: leaderboardLoading } = useGetMonthlyLeaderboardQuery();
  const [createPost, { isLoading: posting }] = useCreatePostMutation();
  const [likePost] = useLikePostMutation();

  const handlePost = async () => {
    if (!postContent.trim()) return;
    try {
      await createPost({ content: postContent.trim() }).unwrap();
      setPostContent('');
      toast.success('Post shared successfully!');
    } catch {
      toast.error('Could not share post. Please try again.');
    }
  };

  const handleLike = async (postId: string) => {
    try {
      await likePost(postId).unwrap();
    } catch { /* silent */ }
  };

  const tabs: { key: Tab; label: string; icon: React.ReactNode }[] = [
    { key: 'feed', label: 'Community Feed', icon: <Users className="w-4 h-4" /> },
    { key: 'wins', label: 'Milestones', icon: <Heart className="w-4 h-4" /> },
    { key: 'leaderboard', label: 'Leaderboard', icon: <Trophy className="w-4 h-4" /> },
  ];

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-black text-brand-navy">Community</h1>
        <p className="text-surface-400 text-sm mt-0.5">Connect with Pakistan&apos;s freelancing community</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-surface-100 p-1 rounded-xl w-fit">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition ${
              tab === t.key
                ? 'bg-white text-brand-navy shadow-sm'
                : 'text-surface-400 hover:text-surface-600'
            }`}
          >
            {t.icon}
            {t.label}
          </button>
        ))}
      </div>

      {/* Feed tab */}
      {tab === 'feed' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Create post */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-5 border border-surface-200 shadow-sm sticky top-6">
              <h3 className="text-brand-navy font-black mb-3">Share Your Progress</h3>
              <textarea
                value={postContent}
                onChange={(e) => setPostContent(e.target.value)}
                placeholder="Share a win, milestone, or tip with the community..."
                rows={4}
                maxLength={500}
                className="w-full resize-none text-sm text-brand-navy placeholder:text-surface-400 outline-none border border-surface-200 rounded-xl p-3 focus:border-brand-blue transition"
              />
              <div className="flex items-center justify-between mt-3">
                <span className="text-xs text-surface-400">{postContent.length}/500</span>
                <button
                  onClick={handlePost}
                  disabled={!postContent.trim() || posting}
                  className="flex items-center gap-2 bg-brand-electric text-white text-sm font-bold px-4 py-2 rounded-xl disabled:opacity-50 hover:bg-brand-blue transition"
                >
                  <Send className="w-3.5 h-3.5" />
                  Post
                </button>
              </div>
            </div>
          </div>

          {/* Posts */}
          <div className="lg:col-span-2 space-y-4">
            {feedLoading ? (
              <div className="space-y-3">
                {[1, 2, 3].map((i) => <Skeleton key={i} className="h-32 rounded-2xl" />)}
              </div>
            ) : !feed?.posts.length ? (
              <div className="text-center py-16 bg-white rounded-2xl border border-surface-200">
                <p className="text-4xl mb-3">💬</p>
                <p className="text-brand-navy font-bold">No posts yet</p>
                <p className="text-surface-400 text-sm mt-1">Be the first to share something!</p>
              </div>
            ) : (
              feed.posts.map((post, i) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="bg-white rounded-2xl p-5 border border-surface-200 shadow-sm"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-9 h-9 rounded-full bg-brand-light flex items-center justify-center text-brand-navy font-black text-sm shrink-0">
                      {post.user.fullName.charAt(0)}
                    </div>
                    <div>
                      <p className="text-brand-navy font-bold text-sm">{post.user.fullName}</p>
                      <p className="text-surface-400 text-xs">
                        {post.user.city && `${post.user.city} · `}{formatDate(post.createdAt)}
                      </p>
                    </div>
                    {post.isVerified && (
                      <span className="ml-auto text-xs bg-income-lgreen text-income-green font-bold px-2 py-0.5 rounded-full">
                        ✓ Verified
                      </span>
                    )}
                  </div>
                  <p className="text-brand-navy text-sm leading-relaxed">{post.content}</p>
                  <button
                    onClick={() => handleLike(post.id)}
                    className="flex items-center gap-1.5 mt-3 text-surface-400 hover:text-streak-fire transition text-xs font-bold"
                  >
                    <Heart className="w-4 h-4" />
                    {post.likesCount} likes
                  </button>
                </motion.div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Milestones tab */}
      {tab === 'wins' && (
        <div className="space-y-3">
          {milestonesLoading ? (
            <div className="space-y-3">
              {[1, 2, 3].map((i) => <Skeleton key={i} className="h-20 rounded-2xl" />)}
            </div>
          ) : !milestones?.milestones.length ? (
            <div className="text-center py-16 bg-white rounded-2xl border border-surface-200">
              <p className="text-4xl mb-3">🏆</p>
              <p className="text-brand-navy font-bold">No milestones yet</p>
              <p className="text-surface-400 text-sm mt-1">Log income to unlock milestones</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
              {milestones.milestones.map((m, i) => (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="bg-white rounded-2xl p-4 border border-surface-200 shadow-sm flex items-center gap-4"
                >
                  <div className="w-11 h-11 rounded-2xl bg-income-lgreen flex items-center justify-center text-xl shrink-0">
                    {m.type === 'first_earning' ? '🎉' : m.type === 'monthly_target' ? '🎯' : '⭐'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-brand-navy font-bold text-sm">{m.user.fullName}</p>
                    <p className="text-surface-400 text-xs">
                      {m.type === 'first_earning'
                        ? 'First earning milestone!'
                        : m.type === 'monthly_target'
                        ? 'Monthly target achieved!'
                        : m.amountPkr ? `${formatPkr(m.amountPkr)} milestone reached` : 'Achievement unlocked'}
                    </p>
                  </div>
                  <span className="text-xs text-surface-400 shrink-0">{formatDate(m.achievedAt)}</span>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Leaderboard tab */}
      {tab === 'leaderboard' && (
        <div className="space-y-3">
          <p className="text-surface-400 text-sm">Top earners this month</p>
          {leaderboardLoading ? (
            <div className="space-y-3">
              {[1, 2, 3].map((i) => <Skeleton key={i} className="h-16 rounded-2xl" />)}
            </div>
          ) : !leaderboard?.length ? (
            <div className="text-center py-16 bg-white rounded-2xl border border-surface-200">
              <p className="text-4xl mb-3">📊</p>
              <p className="text-brand-navy font-bold">No data yet</p>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-surface-200 shadow-sm overflow-hidden">
              {leaderboard.map((entry, i) => (
                <div
                  key={entry.user?.id || i}
                  className={`flex items-center gap-4 px-5 py-4 ${i < leaderboard.length - 1 ? 'border-b border-surface-100' : ''} ${entry.rank === 1 ? 'bg-streak-lfire/20' : ''}`}
                >
                  <span className={`text-lg font-black w-8 text-center ${
                    entry.rank === 1 ? 'text-streak-fire' : entry.rank === 2 ? 'text-surface-400' : entry.rank === 3 ? 'text-amber-600' : 'text-surface-300'
                  }`}>
                    {entry.rank <= 3 ? ['🥇', '🥈', '🥉'][entry.rank - 1] : `#${entry.rank}`}
                  </span>
                  <div className="w-9 h-9 rounded-full bg-brand-light flex items-center justify-center text-brand-navy font-black text-sm shrink-0">
                    {entry.user?.fullName.charAt(0) || '?'}
                  </div>
                  <div className="flex-1">
                    <p className="text-brand-navy font-bold text-sm">{entry.user?.fullName || 'Anonymous'}</p>
                    {entry.user?.city && <p className="text-surface-400 text-xs">{entry.user.city}</p>}
                  </div>
                  <p className="text-income-green font-black">{formatPkr(entry.monthlyIncomePkr, true)}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
