import { baseApi } from './baseApi';
import type { Recommendation } from '@/types/recommendation.types';

export const recommendationsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getRecommendations: builder.query<Recommendation[], void>({
      query: () => '/recommendations',
      transformResponse: (res: { data: Recommendation[] }) => res.data,
      providesTags: ['Recommendations'],
    }),

    generateRecommendations: builder.mutation<Recommendation[], void>({
      query: () => ({ url: '/recommendations/generate', method: 'POST' }),
      transformResponse: (res: { data: Recommendation[] }) => res.data,
      invalidatesTags: ['Recommendations'],
    }),

    chooseRecommendation: builder.mutation<Recommendation, string>({
      query: (id) => ({ url: `/recommendations/${id}/choose`, method: 'POST' }),
      transformResponse: (res: { data: Recommendation }) => res.data,
      invalidatesTags: ['Recommendations', 'DailyTasks', 'User'],
    }),

    getActionPlan: builder.query<Recommendation, string>({
      query: (id) => `/recommendations/${id}/action-plan`,
      transformResponse: (res: { data: Recommendation }) => res.data,
      providesTags: (_result, _error, id) => [{ type: 'Recommendations', id }],
    }),
  }),
});

export const {
  useGetRecommendationsQuery,
  useGenerateRecommendationsMutation,
  useChooseRecommendationMutation,
  useGetActionPlanQuery,
} = recommendationsApi;
