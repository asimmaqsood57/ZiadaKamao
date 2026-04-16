'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { X } from 'lucide-react';
import { useLogIncomeMutation } from '@/store/api/incomeApi';
import { logIncomeSchema, type LogIncomeForm } from '@/lib/validations/income.schema';
import { toDateInput } from '@/lib/utils/formatDate';

const SOURCES = [
  { value: 'freelancing', label: 'Freelancing' },
  { value: 'bookkeeping', label: 'Bookkeeping' },
  { value: 'tax_filing', label: 'Tax Filing' },
  { value: 'training', label: 'Training / Teaching' },
  { value: 'consulting', label: 'Consulting' },
  { value: 'selling', label: 'Product Sales' },
  { value: 'investment_return', label: 'Investment Return' },
  { value: 'other', label: 'Other' },
];

interface Props {
  onClose: () => void;
  onFirstEarning?: () => void;
}

export function LogIncomeForm({ onClose, onFirstEarning }: Props) {
  const [logIncome, { isLoading }] = useLogIncomeMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LogIncomeForm>({
    resolver: zodResolver(logIncomeSchema),
    defaultValues: { earnedDate: toDateInput(), source: 'freelancing' },
  });

  const onSubmit = async (data: LogIncomeForm) => {
    try {
      const result = await logIncome(data).unwrap();
      if (result.isFirstEarning && onFirstEarning) {
        onFirstEarning();
      } else {
        toast.success(`₨ ${data.amountPkr.toLocaleString()} logged successfully!`);
        onClose();
      }
    } catch (err: any) {
      toast.error(err?.data?.error?.message || 'Could not log income. Please try again.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-end lg:items-center justify-center p-0 lg:p-6">
      <div className="w-full max-w-lg bg-white rounded-t-3xl lg:rounded-3xl p-6 space-y-5 max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-black text-brand-navy">Log Income</h2>
            <p className="text-surface-400 text-sm mt-0.5">Record a new earning</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-surface-100 transition text-surface-400"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Amount */}
          <div>
            <label className="block text-sm font-semibold text-surface-600 mb-1.5">Amount (PKR)</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-surface-400 font-bold text-sm">₨</span>
              <input
                {...register('amountPkr', { valueAsNumber: true })}
                type="number"
                placeholder="25,000"
                className="w-full pl-9 pr-4 py-3 rounded-xl border border-surface-200 focus:border-brand-blue focus:ring-2 focus:ring-brand-light outline-none transition"
              />
            </div>
            {errors.amountPkr && <p className="text-red-500 text-xs mt-1">{errors.amountPkr.message}</p>}
          </div>

          {/* Source */}
          <div>
            <label className="block text-sm font-semibold text-surface-600 mb-1.5">Income Source</label>
            <select
              {...register('source')}
              className="w-full px-4 py-3 rounded-xl border border-surface-200 focus:border-brand-blue outline-none transition bg-white text-surface-800"
            >
              {SOURCES.map(({ value, label }) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
          </div>

          {/* Date */}
          <div>
            <label className="block text-sm font-semibold text-surface-600 mb-1.5">Date Earned</label>
            <input
              {...register('earnedDate')}
              type="date"
              className="w-full px-4 py-3 rounded-xl border border-surface-200 focus:border-brand-blue outline-none transition"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-semibold text-surface-600 mb-1.5">Description <span className="text-surface-400 font-normal">(optional)</span></label>
            <input
              {...register('description')}
              type="text"
              placeholder="e.g. Monthly bookkeeping for ABC Trading"
              className="w-full px-4 py-3 rounded-xl border border-surface-200 focus:border-brand-blue outline-none transition"
            />
          </div>

          {/* Client */}
          <div>
            <label className="block text-sm font-semibold text-surface-600 mb-1.5">Client Name <span className="text-surface-400 font-normal">(optional)</span></label>
            <input
              {...register('clientName')}
              type="text"
              placeholder="e.g. Ahmed Khan"
              className="w-full px-4 py-3 rounded-xl border border-surface-200 focus:border-brand-blue outline-none transition"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3.5 bg-gradient-to-r from-income-green to-[#059669] text-white font-bold rounded-xl shadow-lg disabled:opacity-60 transition"
          >
            {isLoading ? 'Saving...' : 'Log Income'}
          </button>
        </form>
      </div>
    </div>
  );
}
