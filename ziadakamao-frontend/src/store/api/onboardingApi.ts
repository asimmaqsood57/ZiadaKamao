import { baseApi } from './baseApi';

interface OnboardingPayload {
  primarySkill: string;
  additionalSkills: string[];
  jobTitle: string;
  yearsExperience?: number;
  monthlyIncomeTargetPkr: number;
  freeHoursPerWeek: number;
  riskTolerance: string;
  startupCapitalPkr: number;
}

export const onboardingApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getOnboardingProfile: builder.query<OnboardingPayload, void>({
      query: () => '/onboarding',
      transformResponse: (res: { data: OnboardingPayload }) => res.data,
      providesTags: ['OnboardingProfile'],
    }),

    submitOnboarding: builder.mutation<OnboardingPayload, OnboardingPayload>({
      query: (body) => ({ url: '/onboarding', method: 'POST', body }),
      transformResponse: (res: { data: OnboardingPayload }) => res.data,
      invalidatesTags: ['OnboardingProfile', 'Recommendations', 'User'],
    }),

    updateOnboarding: builder.mutation<OnboardingPayload, Partial<OnboardingPayload>>({
      query: (body) => ({ url: '/onboarding', method: 'PATCH', body }),
      transformResponse: (res: { data: OnboardingPayload }) => res.data,
      invalidatesTags: ['OnboardingProfile', 'Recommendations'],
    }),
  }),
});

export const { useGetOnboardingProfileQuery, useSubmitOnboardingMutation, useUpdateOnboardingMutation } =
  onboardingApi;
