'use client';

import { LogIncomeForm } from '@/components/income/LogIncomeForm';
import { FirstPkrCelebration } from '@/components/income/FirstPkrCelebration';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LogIncomePage() {
  const router = useRouter();
  const [showCelebration, setShowCelebration] = useState(false);

  return (
    <>
      <LogIncomeForm
        onClose={() => router.push('/income')}
        onFirstEarning={() => setShowCelebration(true)}
      />
      {showCelebration && (
        <FirstPkrCelebration onClose={() => router.push('/income')} />
      )}
    </>
  );
}
