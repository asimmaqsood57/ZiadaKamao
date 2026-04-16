'use client';

import { motion } from 'framer-motion';

const steps = [
  {
    step: '01',
    icon: '🎯',
    title: 'Set Your Skills & Target',
    desc: 'Tell us your professional skills, years of experience, and monthly income target. Takes under 3 minutes.',
  },
  {
    step: '02',
    icon: '🤖',
    title: 'Get AI Recommendations',
    desc: 'Claude AI analyses your profile and recommends the highest-potential income streams for you — bookkeeping, consulting, freelancing, and more.',
  },
  {
    step: '03',
    icon: '✅',
    title: 'Complete Daily Tasks',
    desc: 'Receive specific, actionable daily tasks based on your chosen path. Complete them, earn points, and build a streak.',
  },
  {
    step: '04',
    icon: '💰',
    title: 'Track Every Rupee',
    desc: 'Log each earning in PKR. Monitor goal progress, view income by source, and share your results with the community.',
  },
];

export function HowItWorks() {
  return (
    <section className="px-6 py-16 lg:py-20 bg-surface-50">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-brand-navy font-black text-3xl lg:text-4xl mb-3">How It Works</h2>
          <p className="text-surface-400 text-lg max-w-lg mx-auto">
            Four steps from profile to your first side income
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {steps.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-2xl p-6 border border-surface-200 shadow-sm flex gap-5"
            >
              <div className="flex-shrink-0">
                <div className="w-11 h-11 rounded-xl bg-brand-light flex items-center justify-center text-brand-blue font-black text-sm">
                  {step.step}
                </div>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xl">{step.icon}</span>
                  <h3 className="text-brand-navy font-black text-base">{step.title}</h3>
                </div>
                <p className="text-surface-500 text-sm leading-relaxed">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
