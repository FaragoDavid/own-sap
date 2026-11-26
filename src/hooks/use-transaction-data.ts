import { useEffect, useState } from 'react';

import { useStore } from '../data/store';
import type { Purchase, Sale } from '../types';

export function useTransactionData() {
  const store = useStore();
  const [purchases, setPurchases] = useState<Purchase[]>([]);
  const [sales, setSales] = useState<Sale[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  async function syncFromCache() {
    const [fetchedPurchases, fetchedSales] = await Promise.all([
      store.readPurchases({ skipCache: false }),
      store.readSales({ skipCache: false }),
    ]);
    setPurchases(fetchedPurchases);
    setSales(fetchedSales);
  }

  async function handleRefresh() {
    setRefreshing(true);
    const [fetchedPurchases, fetchedSales] = await Promise.all([
      store.readPurchases({ skipCache: true }),
      store.readSales({ skipCache: true }),
    ]);
    setPurchases(fetchedPurchases);
    setSales(fetchedSales);
    setRefreshing(false);
  }

  useEffect(() => {
    setLoading(true);
    syncFromCache().finally(() => setLoading(false));
  }, [store]);

  return { purchases, sales, loading, refreshing, handleRefresh, syncFromCache };
}
