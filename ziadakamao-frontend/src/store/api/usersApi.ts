import { baseApi } from './baseApi';
import type { User, UserStats } from '@/types/user.types';

export const usersApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getMe: builder.query<User, void>({
      query: () => '/users/me',
      transformResponse: (res: { data: User }) => res.data,
      providesTags: ['User'],
    }),

    getMyStats: builder.query<UserStats, void>({
      query: () => '/users/me/stats',
      transformResponse: (res: { data: UserStats }) => res.data,
      providesTags: ['User', 'Streak', 'IncomeStats'],
    }),

    updateMe: builder.mutation<
      User,
      Partial<{ fullName: string; city: string; phone: string; isPublicProfile: boolean; avatarUrl: string }>
    >({
      query: (body) => ({ url: '/users/me', method: 'PATCH', body }),
      transformResponse: (res: { data: User }) => res.data,
      invalidatesTags: ['User'],
    }),
  }),
});

export const { useGetMeQuery, useGetMyStatsQuery, useUpdateMeMutation } = usersApi;
