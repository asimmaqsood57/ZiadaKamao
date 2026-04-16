import { IncomeSource } from '@prisma/client';
export declare class LogIncomeDto {
    amountPkr: number;
    source: IncomeSource;
    description?: string;
    clientName?: string;
    earnedDate: string;
    incomeStreamId?: string;
}
