'use client';

import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { toast } from 'sonner';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
  selectCurrentStep,
  selectTotalSteps,
  selectOnboardingData,
  setSubmitting,
} from '@/store/slices/onboarding.slice';
import { setUser } from '@/store/slices/auth.slice';
import { useSubmitOnboardingMutation } from '@/store/api/onboardingApi';
import { Step1Skills } from './steps/Step1Skills';
import { Step2Goal } from './steps/Step2Goal';
import { Step3Time } from './steps/Step3Time';
import { Step4Risk } from './steps/Step4Risk';

export function OnboardingWizard() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const currentStep = useAppSelector(selectCurrentStep);
  const totalSteps = useAppSelector(selectTotalSteps);
  const data = useAppSelector(selectOnboardingData);
  const [submitOnboarding] = useSubmitOnboardingMutation();

  const handleFinalSubmit = async () => {
    if (!data.primarySkill || !data.jobTitle || !data.monthlyIncomeTargetPkr || !data.freeHoursPerWeek) {
      toast.error('Please complete all required fields before continuing.');
      return;
    }

    dispatch(setSubmitting(true));
    try {
      await submitOnboarding({
        primarySkill: data.primarySkill,
        additionalSkills: data.additionalSkills || [],
        jobTitle: data.jobTitle,
        yearsExperience: data.yearsExperience,
        monthlyIncomeTargetPkr: data.monthlyIncomeTargetPkr,
        freeHoursPerWeek: data.freeHoursPerWeek,
        riskTolerance: data.riskTolerance || 'low',
        startupCapitalPkr: data.startupCapitalPkr || 0,
      }).unwrap();

      toast.success('Profile saved! AI is preparing your recommendations.');
      router.push('/recommendations');
    } catch (err: any) {
      toast.error(err?.data?.error?.message || 'Could not save profile. Please try again.');
    } finally {
      dispatch(setSubmitting(false));
    }
  };

  const progress = (currentStep / totalSteps) * 100;

  const stepTitles = [
    'Your Skills',
    'Income Goal',
    'Availability',
    'Risk Profile',
  ];

  return (
    <div className="min-h-screen bg-surface-50 flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-surface-200 px-6 py-4">
        <div className="max-w-xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <Image
              src="/horizontal-logo.png"
              alt="ZiadaKamao"
              width={140}
              height={36}
              className="h-8 w-auto"
            />
            <p className="text-xs font-bold text-surface-400 uppercase tracking-wider">
              Step {currentStep} of {totalSteps} — {stepTitles[currentStep - 1]}
            </p>
          </div>
          {/* Progress bar */}
          <div className="h-1.5 bg-surface-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-brand-blue to-brand-electric rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Step content */}
      <div className="flex-1 max-w-xl mx-auto w-full px-4 py-8">
        {currentStep === 1 && <Step1Skills />}
        {currentStep === 2 && <Step2Goal />}
        {currentStep === 3 && <Step3Time />}
        {currentStep === 4 && <Step4Risk onSubmit={handleFinalSubmit} />}
      </div>
    </div>
  );
}
