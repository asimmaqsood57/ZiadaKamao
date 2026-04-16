import { z } from 'zod';

export const logIncomeSchema = z.object({
  amountPkr: z
    .number({ invalid_type_error: 'Amount likhein' })
    .min(1, 'Amount likhein')
    .max(10_000_000, 'Amount bohot zyada hai'),
  source: z.enum([
    'bookkeeping',
    'tax_filing',
    'training',
    'freelancing',
    'consulting',
    'selling',
    'investment_return',
    'other',
  ]),
  description: z.string().max(200).optional(),
  clientName: z.string().max(100).optional(),
  earnedDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Valid date chahiye'),
  incomeStreamId: z.string().uuid().optional(),
});

export type LogIncomeForm = z.infer<typeof logIncomeSchema>;
