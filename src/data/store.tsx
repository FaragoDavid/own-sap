import { createContext, useContext } from 'react';

import type { Purchase, Sale } from '../types';

export const PURCHASES_CACHE_KEY = 'own-sap_purchases';
export const SALES_CACHE_KEY = 'own-sap_sales';

export interface Store {
  readPurchases(options: { skipCache: boolean }): Promise<Purchase[]>;
  addPurchase(purchase: Omit<Purchase, 'id'>): Promise<string>;
  updatePurchase(purchase: Purchase): Promise<void>;
  deletePurchase(id: string): Promise<void>;

  readSales(options: { skipCache: boolean }): Promise<Sale[]>;
  addSale(sale: Omit<Sale, 'id'>): Promise<string>;
  updateSale(sale: Sale): Promise<void>;
  deleteSale(id: string): Promise<void>;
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
