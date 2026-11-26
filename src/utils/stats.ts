import type { Purchase, Sale } from '../types';

export interface TransactionStats {
  sharesHeld: number;
  totalInvested: number;
  realisedGain: number;
}

export function computeTransactionStats(purchases: Purchase[], sales: Sale[]): TransactionStats {
  const sharesBought = purchases.reduce((sum, p) => sum + p.shares, 0);
  const sharesSold = sales.reduce((sum, s) => sum + s.shares, 0);
  const totalInvested = purchases.reduce((sum, p) => sum + p.employeeContribution, 0);
  const totalProceeds = sales.reduce((sum, s) => sum + s.proceeds, 0);
  return {
    sharesHeld: sharesBought - sharesSold,
    totalInvested,
    realisedGain: totalProceeds - totalInvested,
  };
}
