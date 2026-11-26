import type { TransactionRow } from '../types';

export interface TransactionStats {
  sharesHeld: number;
  totalInvested: number;
  realisedGain: number;
}

export function computeTransactionStats(transactions: TransactionRow[]): TransactionStats {
  let sharesHeld = 0;
  let totalInvested = 0;
  let totalProceeds = 0;
  for (const transaction of transactions) {
    switch (transaction.kind) {
      case 'purchase':
        sharesHeld += transaction.shares;
        totalInvested += transaction.employeeContribution;
        break;
      case 'sale':
        sharesHeld -= transaction.shares;
        totalProceeds += transaction.proceeds;
        break;
    }
  }
  return { sharesHeld, totalInvested, realisedGain: totalProceeds - totalInvested };
}
