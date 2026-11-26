import { useEffect, useState } from 'react';
import { useStore } from '../data/store';
import type { Purchase, Sale } from '../types';

export function useTransactionData() {
  const store = useStore();
  const [purchases, setPurchases] = useState<Purchase[]>([]);
  const [sales, setSales] = useState<Sale[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  async function load() {
    setLoading(true);
    const [p, s] = await Promise.all([store.readPurchases(), store.readSales()]);
    setPurchases(p);
    setSales(s);
    setLoading(false);
  }

  async function handleRefresh() {
    setRefreshing(true);
    const [p, s] = await Promise.all([store.readPurchases(true), store.readSales(true)]);
    setPurchases(p);
    setSales(s);
    setRefreshing(false);
  }

  async function handleRefreshCurrent() {
    const [p, s] = await Promise.all([store.readPurchases(), store.readSales()]);
    setPurchases(p);
    setSales(s);
  }

  useEffect(() => {
    load();
  }, [store]);

  return { purchases, sales, loading, refreshing, handleRefresh, handleRefreshCurrent };
}
