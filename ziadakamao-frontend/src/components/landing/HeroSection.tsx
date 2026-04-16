'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';

export function HeroSection() {
  return (
    <section className="bg-gradient-to-br from-brand-navy via-[#0D2B6E] to-brand-navy text-white px-6 py-20 lg:py-28">
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block bg-income-green/20 text-income-green text-xs font-black px-3 py-1.5 rounded-full mb-6 uppercase tracking-wider">
            Pakistan&apos;s #1 AI Income Tracker
          </span>

          <h1 className="text-4xl lg:text-5xl font-black leading-tight mb-5">
            Earn more after{' '}
            <span className="text-brand-electric">9 to 5</span>{' '}
            with AI guidance
          </h1>

          <p className="text-white/70 text-lg leading-relaxed mb-8">
            ZiadaKamao uses Claude AI to recommend the best freelance income streams for
            your skills, tracks your PKR earnings, and keeps you accountable with daily
            tasks and streaks.
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/register"
              className="bg-brand-electric text-white font-black px-8 py-4 rounded-2xl text-base hover:bg-[#1A4FA0] transition text-center"
            >
              Start for Free →
            </Link>
            <Link
              href="/login"
              className="bg-white/10 border border-white/20 text-white font-bold px-8 py-4 rounded-2xl text-base hover:bg-white/20 transition text-center"
            >
              Sign In
            </Link>
          </div>

          <p className="text-white/40 text-xs mt-4">
            No credit card required · Free tier always available
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="flex flex-col items-center"
        >
          <Image
            src="/vertical-logo.png"
            alt="ZiadaKamao"
            width={260}
            height={260}
            className="w-56 lg:w-64 h-auto drop-shadow-2xl mb-8"
          />
          <div className="grid grid-cols-3 gap-3 w-full max-w-xs">
            {[
              { label: 'Active Users', value: '2,400+', icon: '👥' },
              { label: 'PKR Earned', value: '₨12M+', icon: '💰' },
              { label: 'Avg Streak', value: '21 days', icon: '🔥' },
            ].map((stat) => (
              <div key={stat.label} className="bg-white/5 border border-white/10 rounded-2xl p-3 text-center">
                <span className="text-xl block mb-1">{stat.icon}</span>
                <p className="text-white font-black text-sm">{stat.value}</p>
                <p className="text-white/50 text-xs">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
