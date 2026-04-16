import { baseApi } from './baseApi';
import type { ShareCardData } from '@/types/user.types';

export const shareCardApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getMyShareCard: builder.query<ShareCardData, void>({
      query: () => '/share-card',
      transformResponse: (res: { data: ShareCardData }) => res.data,
      providesTags: ['ShareCard'],
    }),

    getPublicShareCard: builder.query<ShareCardData, string>({
      query: (userId) => `/share-card/public/${userId}`,
      transformResponse: (res: { data: ShareCardData }) => res.data,
    }),

    trackShare: builder.mutation<void, { platform: string }>({
      query: (body) => ({ url: '/share-card/track', method: 'POST', body }),
    }),
  }),
});

export const { useGetMyShareCardQuery, useGetPublicShareCardQuery, useTrackShareMutation } = shareCardApi;
