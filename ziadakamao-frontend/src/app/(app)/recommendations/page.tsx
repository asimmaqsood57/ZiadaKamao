'use client';

import { useGetRecommendationsQuery, useGenerateRecommendationsMutation } from '@/store/api/recommendationsApi';
import { RecommendationCard } from '@/components/recommendations/RecommendationCard';
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from 'sonner';
import { RefreshCw, Sparkles } from 'lucide-react';
import { useAppSelector } from '@/store/hooks';
import { selectSubscriptionTier } from '@/store/slices/auth.slice';

export default function RecommendationsPage() {
  const tier = useAppSelector(selectSubscriptionTier);
  const { data: recommendations, isLoading, isFetching } = useGetRecommendationsQuery();
  const [generate, { isLoading: isGenerating }] = useGenerateRecommendationsMutation();

  const handleRegenerate = async () => {
    try {
      await generate().unwrap();
      toast.success('New recommendations generated successfully.');
    } catch (err: any) {
      toast.error(err?.data?.error?.message || 'Could not regenerate — upgrade your plan to unlock this.');
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="h-8 bg-surface-100 rounded-xl animate-pulse w-48" />
        {[1, 2, 3].map((i) => <Skeleton key={i} className="h-64 rounded-3xl" />)}
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-brand-navy">AI Recommendations</h1>
          <p className="text-surface-400 text-sm mt-0.5">Personalized income paths based on your profile</p>
        </div>
        {tier !== 'free' && (
          <button
            onClick={handleRegenerate}
            disabled={isGenerating || isFetching}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-surface-200 hover:bg-surface-100 transition disabled:opacity-50 text-sm font-bold text-surface-600"
          >
            <RefreshCw className={`w-4 h-4 ${isGenerating ? 'animate-spin' : ''}`} />
            Regenerate
          </button>
        )}
      </div>

      {!recommendations?.length ? (
        <div className="text-center py-20 bg-white rounded-2xl border border-surface-200">
          <div className="w-16 h-16 bg-brand-light rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Sparkles className="w-8 h-8 text-brand-blue" />
          </div>
          <p className="text-brand-navy font-bold text-lg">Generating your recommendations...</p>
          <p className="text-surface-400 text-sm mt-2">Our AI is analysing your profile. This may take a moment.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
          {recommendations.map((rec) => (
            <RecommendationCard key={rec.id} recommendation={rec} />
          ))}
        </div>
      )}

      {tier === 'free' && (
        <div className="bg-gradient-to-br from-brand-navy to-[#0D3380] rounded-2xl p-6 text-center">
          <p className="text-white font-bold mb-1">🔒 Free Plan</p>
          <p className="text-white/60 text-sm mb-4">
            Upgrade to Pro to regenerate recommendations weekly and get detailed AI action plans.
          </p>
          <button className="bg-brand-electric text-white text-sm font-bold px-6 py-2.5 rounded-xl hover:bg-brand-blue transition">
            Upgrade to Pro →
          </button>
        </div>
      )}
    </div>
  );
}
