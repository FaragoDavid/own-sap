import { createContext, useContext } from 'react';

import type { Purchase, Sale, TransactionRow } from '../types';

export const PURCHASES_CACHE_KEY = 'own-sap_purchases';
export const SALES_CACHE_KEY = 'own-sap_sales';

export interface Store {
  readPurchases(options: { skipCache: boolean }): Promise<Purchase[]>;
  readSales(options: { skipCache: boolean }): Promise<Sale[]>;

  addTransaction(row: Omit<TransactionRow, 'id'>): Promise<string>;
  updateTransaction(row: TransactionRow): Promise<void>;
  deleteTransaction(row: TransactionRow): Promise<void>;
}

const StoreContext = createContext<Store | null>(null);

export function StoreProvider({ store, children }: { store: Store; children: React.ReactNode }) {
  return <StoreContext.Provider value={store}>{children}</StoreContext.Provider>;
}

export function useStore(): Store {
  const store = useContext(StoreContext);
  if (!store) throw new Error('useStore must be used within a StoreProvider');
  return store;
}
