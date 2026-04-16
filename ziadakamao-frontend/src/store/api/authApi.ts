import { baseApi } from './baseApi';
import type { User } from '@/types/user.types';

interface AuthResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
}

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    register: builder.mutation<
      AuthResponse,
      { email: string; password: string; fullName: string; phone?: string; referralCode?: string }
    >({
      query: (body) => ({ url: '/auth/register', method: 'POST', body }),
      transformResponse: (res: { data: AuthResponse }) => res.data,
    }),

    login: builder.mutation<AuthResponse, { email: string; password: string }>({
      query: (body) => ({ url: '/auth/login', method: 'POST', body }),
      transformResponse: (res: { data: AuthResponse }) => res.data,
    }),

    logoutApi: builder.mutation<void, void>({
      query: () => ({ url: '/auth/logout', method: 'POST' }),
      invalidatesTags: ['User', 'Recommendations', 'DailyTasks', 'IncomeStats'],
    }),
  }),
});

export const { useRegisterMutation, useLoginMutation, useLogoutApiMutation } = authApi;
