'use client';

import { useEffect } from 'react';
import confetti from 'canvas-confetti';

interface Props {
  onClose: () => void;
}

export function FirstPkrCelebration({ onClose }: Props) {
  useEffect(() => {
    const fire = (particleRatio: number, opts: confetti.Options) => {
      confetti({ origin: { y: 0.7 }, ...opts, particleCount: Math.floor(200 * particleRatio) });
    };
    fire(0.25, { spread: 26, startVelocity: 55 });
    fire(0.2, { spread: 60 });
    fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
    fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
    fire(0.1, { spread: 120, startVelocity: 45 });
  }, []);

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl p-8 max-w-sm w-full text-center space-y-5 shadow-2xl">
        <div className="text-6xl">🎉</div>
        <div>
          <h2 className="text-2xl font-black text-brand-navy">First Earning!</h2>
          <p className="text-surface-600 text-sm mt-2 leading-relaxed">
            Congratulations! You have logged your first income through{' '}
            <strong className="text-income-green">ZiadaKamao</strong>. This is only the beginning.
          </p>
        </div>
        <div className="bg-income-lgreen rounded-2xl p-4">
          <p className="text-income-green font-black">🏆 First Earning Milestone Unlocked!</p>
        </div>
        <button
          onClick={onClose}
          className="w-full py-3.5 bg-gradient-to-r from-brand-blue to-brand-electric text-white font-bold rounded-xl hover:opacity-90 transition"
        >
          View Income Dashboard →
        </button>
      </div>
    </div>
  );
}
