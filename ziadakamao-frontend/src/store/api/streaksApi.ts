import { baseApi } from './baseApi';
import type { Streak } from '@/types/income.types';
import type { LeaderboardEntry } from '@/types/community.types';

export const streaksApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getStreak: builder.query<Streak, void>({
      query: () => '/streaks',
      transformResponse: (res: { data: Streak }) => res.data,
      providesTags: ['Streak'],
    }),

    getLeaderboard: builder.query<LeaderboardEntry[], string | undefined>({
      query: (city) => (city ? `/streaks/leaderboard/${city}` : '/streaks/leaderboard'),
      transformResponse: (res: { data: LeaderboardEntry[] }) => res.data,
      providesTags: ['Leaderboard'],
    }),
  }),
});

export const { useGetStreakQuery, useGetLeaderboardQuery } = streaksApi;
