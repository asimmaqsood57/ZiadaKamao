'use client';

import { useDeleteIncomeLogMutation } from '@/store/api/incomeApi';
import { formatPkr } from '@/lib/utils/formatPkr';
import { formatDate } from '@/lib/utils/formatDate';
import { Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import type { IncomeLog } from '@/types/income.types';

const SOURCE_LABELS: Record<string, string> = {
  bookkeeping: 'Bookkeeping',
  tax_filing: 'Tax Filing',
  training: 'Training',
  freelancing: 'Freelancing',
  consulting: 'Consulting',
  selling: 'Selling',
  investment_return: 'Investment Return',
  other: 'Other',
};

interface Props {
  logs: IncomeLog[];
}

export function IncomeLogList({ logs }: Props) {
  const [deleteLog] = useDeleteIncomeLogMutation();

  const handleDelete = async (id: string) => {
    try {
      await deleteLog(id).unwrap();
      toast.success('Transaction removed');
    } catch {
      toast.error('Could not delete transaction. Please try again.');
    }
  };

  if (logs.length === 0) {
    return (
      <div className="bg-white rounded-2xl p-8 border border-surface-200 text-center">
        <p className="text-3xl mb-2">💸</p>
        <p className="text-surface-400 text-sm">No transactions recorded yet</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-surface-200 overflow-hidden">
      <div className="px-5 py-3.5 border-b border-surface-100 flex items-center justify-between">
        <p className="text-sm font-bold text-surface-600">Transactions</p>
        <p className="text-xs text-surface-400">{logs.length} records</p>
      </div>
      <div className="divide-y divide-surface-100">
        {logs.map((log) => (
          <div key={log.id} className="flex items-center gap-4 px-5 py-3.5 hover:bg-surface-50 transition">
            <div className="w-9 h-9 rounded-xl bg-brand-light flex items-center justify-center shrink-0">
              <span className="text-sm">💰</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-brand-navy text-sm font-semibold truncate">
                {log.description || SOURCE_LABELS[log.source] || log.source}
              </p>
              <p className="text-surface-400 text-xs">
                {formatDate(log.earnedDate)}{log.clientName ? ` · ${log.clientName}` : ''}
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <span className="text-income-green font-black text-sm">{formatPkr(log.amountPkr, true)}</span>
              <button
                onClick={() => handleDelete(log.id)}
                className="p-1.5 rounded-lg hover:bg-red-50 hover:text-red-500 text-surface-300 transition"
                title="Delete transaction"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
