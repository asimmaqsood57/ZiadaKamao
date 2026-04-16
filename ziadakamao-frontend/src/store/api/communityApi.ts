import { baseApi } from './baseApi';
import type { Post, Milestone, LeaderboardEntry } from '@/types/community.types';

export const communityApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getCommunityFeed: builder.query<{ posts: Post[]; meta: { total: number } }, { page?: number }>({
      query: ({ page = 1 } = {}) => `/community/feed?page=${page}`,
      transformResponse: (res: { data: { posts: Post[]; meta: { total: number } } }) => res.data,
      providesTags: ['Community'],
    }),

    getCommunityMilestones: builder.query<{ milestones: Milestone[]; meta: { total: number } }, void>({
      query: () => '/community/milestones',
      transformResponse: (res: { data: { milestones: Milestone[]; meta: { total: number } } }) =>
        res.data,
      providesTags: ['Community'],
    }),

    getMonthlyLeaderboard: builder.query<LeaderboardEntry[], void>({
      query: () => '/community/leaderboard',
      transformResponse: (res: { data: LeaderboardEntry[] }) => res.data,
      providesTags: ['Community'],
    }),

    createPost: builder.mutation<Post, { content: string }>({
      query: (body) => ({ url: '/community/posts', method: 'POST', body }),
      transformResponse: (res: { data: Post }) => res.data,
      invalidatesTags: ['Community'],
    }),

    likePost: builder.mutation<void, string>({
      query: (postId) => ({ url: `/community/posts/${postId}/like`, method: 'POST' }),
      invalidatesTags: ['Community'],
    }),
  }),
});

export const {
  useGetCommunityFeedQuery,
  useGetCommunityMilestonesQuery,
  useGetMonthlyLeaderboardQuery,
  useCreatePostMutation,
  useLikePostMutation,
} = communityApi;
