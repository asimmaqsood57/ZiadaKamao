import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from '../index';

interface OnboardingData {
  primarySkill: string;
  additionalSkills: string[];
  jobTitle: string;
  yearsExperience?: number;
  monthlyIncomeTargetPkr: number;
  freeHoursPerWeek: number;
  riskTolerance: 'very_low' | 'low' | 'medium' | 'high';
  startupCapitalPkr: number;
}

interface OnboardingState {
  currentStep: number;
  totalSteps: number;
  data: Partial<OnboardingData>;
  isSubmitting: boolean;
}

const initialState: OnboardingState = {
  currentStep: 1,
  totalSteps: 4,
  data: {},
  isSubmitting: false,
};

const onboardingSlice = createSlice({
  name: 'onboarding',
  initialState,
  reducers: {
    nextStep: (state) => {
      if (state.currentStep < state.totalSteps) state.currentStep += 1;
    },
    prevStep: (state) => {
      if (state.currentStep > 1) state.currentStep -= 1;
    },
    goToStep: (state, action: PayloadAction<number>) => {
      state.currentStep = action.payload;
    },
    updateData: (state, action: PayloadAction<Partial<OnboardingData>>) => {
      state.data = { ...state.data, ...action.payload };
    },
    setSubmitting: (state, action: PayloadAction<boolean>) => {
      state.isSubmitting = action.payload;
    },
    resetOnboarding: () => initialState,
  },
});

export const { nextStep, prevStep, goToStep, updateData, setSubmitting, resetOnboarding } =
  onboardingSlice.actions;
export const onboardingReducer = onboardingSlice.reducer;

export const selectCurrentStep = (state: RootState) => state.onboarding.currentStep;
export const selectTotalSteps = (state: RootState) => state.onboarding.totalSteps;
export const selectOnboardingData = (state: RootState) => state.onboarding.data;
export const selectIsSubmitting = (state: RootState) => state.onboarding.isSubmitting;
