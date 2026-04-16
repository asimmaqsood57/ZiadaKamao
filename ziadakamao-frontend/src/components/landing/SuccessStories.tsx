'use client';

import { motion } from 'framer-motion';
import { formatPkr } from '@/lib/utils/formatPkr';

const stories = [
  {
    name: 'Ahmed Raza',
    city: 'Lahore',
    role: 'Accountant → Freelance Bookkeeper',
    earned: 85000,
    streak: 45,
    quote: 'ZiadaKamao helped me realise the earning potential of my existing skills. I earned ₨85K in my first month through bookkeeping clients.',
  },
  {
    name: 'Sara Khan',
    city: 'Karachi',
    role: 'Teacher → Online Trainer',
    earned: 120000,
    streak: 67,
    quote: 'The AI recommendations showed me how to package my teaching skills as online courses. Now earning ₨1.2L monthly alongside my regular job.',
  },
  {
    name: 'Bilal Ahmed',
    city: 'Islamabad',
    role: 'Student → Tax Consultant',
    earned: 45000,
    streak: 30,
    quote: 'The daily task system kept me on track. I never missed a day — the streak feature is genuinely motivating.',
  },
];

export function SuccessStories() {
  return (
    <section className="px-6 py-16 lg:py-20">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-brand-navy font-black text-3xl lg:text-4xl mb-3">Real Results</h2>
          <p className="text-surface-400 text-lg">Pakistani professionals already earning more</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {stories.map((story, i) => (
            <motion.div
              key={story.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-2xl p-6 border border-surface-200 shadow-sm flex flex-col"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-11 h-11 rounded-full bg-brand-electric text-white flex items-center justify-center font-black text-lg shrink-0">
                  {story.name.charAt(0)}
                </div>
                <div>
                  <p className="text-brand-navy font-black text-sm">{story.name}</p>
                  <p className="text-surface-400 text-xs">{story.city}</p>
                </div>
              </div>
              <p className="text-xs font-bold text-brand-blue bg-brand-light px-2.5 py-1 rounded-full w-fit mb-4">
                {story.role}
              </p>
              <p className="text-surface-600 text-sm leading-relaxed flex-1 italic">
                &ldquo;{story.quote}&rdquo;
              </p>
              <div className="flex justify-between mt-4 pt-4 border-t border-surface-100">
                <div>
                  <p className="text-income-green font-black text-sm">{formatPkr(story.earned, true)}</p>
                  <p className="text-surface-400 text-xs">monthly</p>
                </div>
                <div className="text-right">
                  <p className="text-streak-fire font-black text-sm">🔥 {story.streak} days</p>
                  <p className="text-surface-400 text-xs">streak</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
