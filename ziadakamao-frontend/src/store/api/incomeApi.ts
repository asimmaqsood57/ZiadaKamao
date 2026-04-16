import { baseApi } from './baseApi';
import type { IncomeLog, IncomeStats } from '@/types/income.types';

interface LogIncomeRequest {
  amountPkr: number;
  source: string;
  description?: string;
  clientName?: string;
  earnedDate: string;
  incomeStreamId?: string;
}

export const incomeApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getIncomeStats: builder.query<IncomeStats, void>({
      query: () => '/income/stats',
      transformResponse: (res: { data: IncomeStats }) => res.data,
      providesTags: ['IncomeStats'],
    }),

    getIncomeLogs: builder.query<{ logs: IncomeLog[]; meta: { total: number } }, { page?: number; limit?: number }>({
      query: ({ page = 1, limit = 20 } = {}) => `/income?page=${page}&limit=${limit}`,
      transformResponse: (res: { data: { logs: IncomeLog[]; meta: { total: number } } }) => res.data,
      providesTags: ['IncomeLogs'],
    }),

    getPlatformTotal: builder.query<{ totalPkr: number }, void>({
      query: () => '/income/platform-total',
      transformResponse: (res: { data: { totalPkr: number } }) => res.data,
    }),

    getMilestones: builder.query<{ type: string; amountPkr?: number; achievedAt: string }[], void>({
      query: () => '/income/milestones',
      transformResponse: (res: { data: { type: string; amountPkr?: number; achievedAt: string }[] }) =>
        res.data,
    }),

    logIncome: builder.mutation<IncomeLog, LogIncomeRequest>({
      query: (body) => ({ url: '/income/log', method: 'POST', body }),
      transformResponse: (res: { data: IncomeLog }) => res.data,
      invalidatesTags: ['IncomeStats', 'IncomeLogs', 'Streak'],
    }),

    deleteIncomeLog: builder.mutation<void, string>({
      query: (id) => ({ url: `/income/${id}`, method: 'DELETE' }),
      invalidatesTags: ['IncomeStats', 'IncomeLogs'],
    }),
  }),
});

export const {
  useGetIncomeStatsQuery,
  useGetIncomeLogsQuery,
  useGetPlatformTotalQuery,
  useGetMilestonesQuery,
  useLogIncomeMutation,
  useDeleteIncomeLogMutation,
} = incomeApi;
