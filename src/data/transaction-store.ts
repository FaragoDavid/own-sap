import { useEffect, useState } from 'react';

import { useDataStore } from './data-store';
import type { Purchase, Sale, TransactionRow } from '../types';

export function useTransactionStore() {
  const dataStore = useDataStore();
  const [purchases, setPurchases] = useState<Purchase[]>([]);
  const [sales, setSales] = useState<Sale[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [busy, setBusy] = useState(false);

  async function handleRefresh() {
    setRefreshing(true);
    const { purchases: synced, sales: syncedSales } = await dataStore.sync();
    setPurchases(synced);
    setSales(syncedSales);
    setRefreshing(false);
  }

  useEffect(() => {
    setLoading(true);
    dataStore
      .sync()
      .then(({ purchases: synced, sales: syncedSales }) => {
        setPurchases(synced);
        setSales(syncedSales);
      })
      .finally(() => setLoading(false));
  }, [dataStore]);

  async function addPurchase(data: Omit<Purchase, 'id'>): Promise<void> {
    setBusy(true);
    try {
      const id = await dataStore.addTransaction({ kind: 'purchase', ...data });
      setPurchases((prev) =>
        [...prev, { ...data, id }].sort(({ date: firstDate }, { date: secondDate }) => firstDate.getTime() - secondDate.getTime()),
      );
    } finally {
      setBusy(false);
    }
  }

  async function addSale(data: Omit<Sale, 'id'>): Promise<void> {
    setBusy(true);
    try {
      const id = await dataStore.addTransaction({ kind: 'sale', ...data });
      setSales((prev) =>
        [...prev, { ...data, id }].sort(({ date: firstDate }, { date: secondDate }) => firstDate.getTime() - secondDate.getTime()),
      );
    } finally {
      setBusy(false);
    }
  }

  async function updatePurchase(purchase: Purchase): Promise<void> {
    setBusy(true);
    try {
      await dataStore.updateTransaction({ kind: 'purchase', ...purchase });
      setPurchases((prev) =>
        prev
          .map((stored) => (stored.id === purchase.id ? purchase : stored))
          .sort(({ date: firstDate }, { date: secondDate }) => firstDate.getTime() - secondDate.getTime()),
      );
    } finally {
      setBusy(false);
    }
  }

  async function updateSale(sale: Sale): Promise<void> {
    setBusy(true);
    try {
      await dataStore.updateTransaction({ kind: 'sale', ...sale });
      setSales((prev) =>
        prev
          .map((stored) => (stored.id === sale.id ? sale : stored))
          .sort(({ date: firstDate }, { date: secondDate }) => firstDate.getTime() - secondDate.getTime()),
      );
    } finally {
      setBusy(false);
    }
  }

  async function deleteTransaction(row: TransactionRow): Promise<void> {
    setBusy(true);
    try {
      await dataStore.deleteTransaction(row);
      if (row.kind === 'purchase') {
        setPurchases((prev) => prev.filter(({ id }) => id !== row.id));
      } else {
        setSales((prev) => prev.filter(({ id }) => id !== row.id));
      }
    } finally {
      setBusy(false);
    }
  }

  const transactions: TransactionRow[] = [
    ...purchases.map((purchase) => ({ kind: 'purchase' as const, ...purchase })),
    ...sales.map((sale) => ({ kind: 'sale' as const, ...sale })),
  ].sort(({ date: firstDate }, { date: secondDate }) => firstDate.getTime() - secondDate.getTime());

  return {
    transactions,
    loading,
    refreshing,
    busy,
    handleRefresh,
    addPurchase,
    addSale,
    updatePurchase,
    updateSale,
    deleteTransaction,
  };
}
