'use client';

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import type { IncomeSource } from '@/types/income.types';
import { formatPkr } from '@/lib/utils/formatPkr';

const COLORS = ['#1D4ED8', '#10B981', '#F59E0B', '#8B5CF6', '#EF4444', '#06B6D4', '#EC4899', '#6366F1'];

const SOURCE_LABELS: Record<string, string> = {
  bookkeeping: 'Bookkeeping',
  tax_filing: 'Tax Filing',
  training: 'Training',
  freelancing: 'Freelancing',
  consulting: 'Consulting',
  selling: 'Selling',
  investment_return: 'Investment',
  other: 'Other',
};

interface Props {
  bySource: Partial<Record<IncomeSource, number>>;
}

export function IncomeChart({ bySource }: Props) {
  const data = Object.entries(bySource)
    .filter(([, v]) => v && v > 0)
    .map(([source, value]) => ({
      name: SOURCE_LABELS[source] || source,
      value: value!,
    }));

  if (data.length === 0) {
    return (
      <div className="bg-white rounded-2xl p-6 border border-surface-200 text-center">
        <p className="text-surface-400 text-sm">Abhi tak koi income log nahi ki</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl p-4 border border-surface-200">
      <p className="text-sm font-bold text-surface-600 mb-3">Source ke mutabiq</p>
      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie data={data} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={4} dataKey="value">
            {data.map((_, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip formatter={(v) => formatPkr(Number(v))} />
          <Legend formatter={(value) => <span className="text-xs text-surface-600">{value}</span>} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
