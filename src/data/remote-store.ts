import { addDoc, collection, deleteDoc, doc, getDocs, orderBy, query, updateDoc } from 'firebase/firestore';

import { db } from '../services/firebase';
import type { Purchase, Sale, TransactionRow } from '../types';
import { PURCHASES_CACHE_KEY, SALES_CACHE_KEY, type Store } from './store';

function dateFromFirestore(value: unknown): Date {
  if (typeof value === 'number') return new Date(value);
  if (value && typeof (value as any).toDate === 'function') return (value as any).toDate();
  return new Date(value as string);
}

function readCache<T extends { date: Date }>(key: string): T[] | null {
  const raw = localStorage.getItem(key);
  if (!raw) return null;

  return (JSON.parse(raw) as Array<Record<string, unknown>>).map((r) => ({ ...r, date: new Date(r.date as number) })) as T[];
}

function writeCache<T extends { date: Date }>(key: string, items: T[]): void {
  localStorage.setItem(key, JSON.stringify(items.map((r) => ({ ...r, date: r.date.getTime() }))));
}

export function createRemoteStore(): Store {
  return {
    async readPurchases({ skipCache }: { skipCache: boolean }): Promise<Purchase[]> {
      if (!skipCache) {
        const purchases = readCache<Purchase>(PURCHASES_CACHE_KEY);
        if (purchases) return purchases;
      }
      try {
        const snapshot = await getDocs(query(collection(db, 'purchases'), orderBy('date', 'asc')));
        const purchases = snapshot.docs.map((docSnap) => {
          const data = docSnap.data();
          return { id: docSnap.id, ...data, date: dateFromFirestore(data.date) } as Purchase;
        });
        writeCache(PURCHASES_CACHE_KEY, purchases);
        return purchases;
      } catch (error) {
        console.error('Failed to read purchases from Firestore:', error);
        return [];
      }
    },

    async readSales({ skipCache }: { skipCache: boolean }): Promise<Sale[]> {
      if (!skipCache) {
        const sales = readCache<Sale>(SALES_CACHE_KEY);
        if (sales) return sales;
      }
      try {
        const snapshot = await getDocs(query(collection(db, 'sales'), orderBy('date', 'asc')));
        const sales = snapshot.docs.map((docSnap) => {
          const data = docSnap.data();
          return { id: docSnap.id, ...data, date: dateFromFirestore(data.date) } as Sale;
        });
        writeCache(SALES_CACHE_KEY, sales);
        return sales;
      } catch (error) {
        console.error('Failed to read sales from Firestore:', error);
        return [];
      }
    },

    async addTransaction(row: Omit<TransactionRow, 'id'>): Promise<string> {
      switch (row.kind) {
        case 'purchase': {
          const data = { ...row, date: row.date.getTime() };
          const docRef = await addDoc(collection(db, 'purchases'), data);
          const purchases = readCache<Purchase>(PURCHASES_CACHE_KEY) ?? [];
          writeCache(
            PURCHASES_CACHE_KEY,
            [...purchases, { ...row, id: docRef.id }].sort((first, second) => first.date.getTime() - second.date.getTime()),
          );
          return docRef.id;
        }
        case 'sale': {
          const data = { ...row, date: row.date.getTime() };
          const docRef = await addDoc(collection(db, 'sales'), data);
          const sales = readCache<Sale>(SALES_CACHE_KEY) ?? [];
          writeCache(
            SALES_CACHE_KEY,
            [...sales, { ...row, id: docRef.id }].sort((first, second) => first.date.getTime() - second.date.getTime()),
          );
          return docRef.id;
        }
      }
    },

    async updateTransaction(row: TransactionRow): Promise<void> {
      switch (row.kind) {
        case 'purchase': {
          const data = { ...row, date: row.date.getTime() };
          await updateDoc(doc(db, 'purchases', row.id), data);
          const purchases = readCache<Purchase>(PURCHASES_CACHE_KEY) ?? [];
          writeCache(
            PURCHASES_CACHE_KEY,
            purchases.map((stored) => (stored.id === row.id ? row : stored)),
          );
          break;
        }
        case 'sale': {
          const data = { ...row, date: row.date.getTime() };
          await updateDoc(doc(db, 'sales', row.id), data);
          const sales = readCache<Sale>(SALES_CACHE_KEY) ?? [];
          writeCache(
            SALES_CACHE_KEY,
            sales.map((stored) => (stored.id === row.id ? row : stored)),
          );
          break;
        }
      }
    },

    async deleteTransaction(row: TransactionRow): Promise<void> {
      switch (row.kind) {
        case 'purchase': {
          await deleteDoc(doc(db, 'purchases', row.id));
          const purchases = readCache<Purchase>(PURCHASES_CACHE_KEY) ?? [];
          writeCache(
            PURCHASES_CACHE_KEY,
            purchases.filter(({ id }) => id !== row.id),
          );
          break;
        }
        case 'sale': {
          await deleteDoc(doc(db, 'sales', row.id));
          const sales = readCache<Sale>(SALES_CACHE_KEY) ?? [];
          writeCache(
            SALES_CACHE_KEY,
            sales.filter(({ id }) => id !== row.id),
          );
          break;
        }
      }
    },
  };
}
