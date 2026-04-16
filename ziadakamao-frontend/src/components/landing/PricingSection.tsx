'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Check } from 'lucide-react';

const plans = [
  {
    name: 'Free',
    price: 0,
    desc: 'Everything you need to get started',
    features: [
      '5 daily tasks per day',
      'PKR income tracking',
      'Streak system & points',
      'Community feed access',
      '1 AI recommendation per month',
    ],
    cta: 'Start for Free',
    href: '/register',
    highlight: false,
  },
  {
    name: 'Pro',
    price: 999,
    desc: 'For serious side-income builders',
    features: [
      'Unlimited daily tasks',
      'Weekly AI recommendations',
      'AI-generated 30-day action plan',
      'Priority WhatsApp reminders',
      'Monthly leaderboard visibility',
      'Public share card',
    ],
    cta: 'Upgrade to Pro',
    href: '/register?plan=pro',
    highlight: true,
  },
];

export function PricingSection() {
  return (
    <section className="px-6 py-16 lg:py-20 bg-surface-50">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-brand-navy font-black text-3xl lg:text-4xl mb-3">Simple Pricing</h2>
          <p className="text-surface-400 text-lg">Affordable for Pakistan&apos;s professionals</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-2xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`rounded-2xl p-7 border shadow-sm ${
                plan.highlight
                  ? 'bg-brand-navy border-brand-electric relative'
                  : 'bg-white border-surface-200'
              }`}
            >
              {plan.highlight && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-brand-electric text-white text-xs font-black px-4 py-1 rounded-full">
                  Most Popular
                </span>
              )}

              <div className="mb-6">
                <p className={`font-black text-2xl mb-1 ${plan.highlight ? 'text-white' : 'text-brand-navy'}`}>
                  {plan.name}
                </p>
                <p className={`text-sm mb-4 ${plan.highlight ? 'text-white/60' : 'text-surface-400'}`}>
                  {plan.desc}
                </p>
                <div className="flex items-baseline gap-1">
                  <span className={`font-black text-4xl ${plan.highlight ? 'text-brand-electric' : 'text-brand-navy'}`}>
                    {plan.price === 0 ? 'Free' : `₨${plan.price}`}
                  </span>
                  {plan.price > 0 && (
                    <span className={`text-sm ${plan.highlight ? 'text-white/50' : 'text-surface-400'}`}>/month</span>
                  )}
                </div>
              </div>

              <ul className="space-y-2.5 mb-7">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-income-green shrink-0 mt-0.5" />
                    <span className={`text-sm ${plan.highlight ? 'text-white/80' : 'text-surface-600'}`}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <Link
                href={plan.href}
                className={`block w-full text-center font-black py-3.5 rounded-xl text-sm transition ${
                  plan.highlight
                    ? 'bg-brand-electric text-white hover:bg-[#1E68C0]'
                    : 'bg-brand-navy text-white hover:bg-[#0D2B6E]'
                }`}
              >
                {plan.cta}
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
