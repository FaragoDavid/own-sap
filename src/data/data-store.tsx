import { createContext, useContext } from 'react';

import type { Purchase, Sale, TransactionRow } from '../types';

export const PURCHASES_CACHE_KEY = 'own-sap_purchases';
export const SALES_CACHE_KEY = 'own-sap_sales';

export interface DataStore {
  sync(): Promise<{ purchases: Purchase[]; sales: Sale[] }>;
  addTransaction(row: Omit<TransactionRow, 'id'>): Promise<string>;
  updateTransaction(row: TransactionRow): Promise<void>;
  deleteTransaction(row: TransactionRow): Promise<void>;
}

const DataStoreContext = createContext<DataStore | null>(null);

export function DataStoreProvider({ store, children }: { store: DataStore; children: React.ReactNode }) {
  return <DataStoreContext.Provider value={store}>{children}</DataStoreContext.Provider>;
}

export function useDataStore(): DataStore {
  const store = useContext(DataStoreContext);
  if (!store) throw new Error('useDataStore must be used within a DataStoreProvider');
  return store;
}
