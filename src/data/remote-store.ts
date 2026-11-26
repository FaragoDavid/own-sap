import { addDoc, collection, deleteDoc, doc, getDocs, orderBy, query, updateDoc } from 'firebase/firestore';

import { db } from '../services/firebase';
import type { Purchase, Sale } from '../types';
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
        const cached = readCache<Purchase>(PURCHASES_CACHE_KEY);
        if (cached) return cached;
      }
      try {
        const snapshot = await getDocs(query(collection(db, 'purchases'), orderBy('date', 'asc')));
        const items = snapshot.docs.map((d) => {
          const data = d.data();
          return { id: d.id, ...data, date: dateFromFirestore(data.date) } as Purchase;
        });
        writeCache(PURCHASES_CACHE_KEY, items);
        return items;
      } catch (error) {
        console.error('Failed to read purchases from Firestore:', error);
        return [];
      }
    },

    async addPurchase(purchase): Promise<string> {
      const data = { ...purchase, date: purchase.date.getTime() };
      const docRef = await addDoc(collection(db, 'purchases'), data);
      const cached = readCache<Purchase>(PURCHASES_CACHE_KEY) ?? [];
      writeCache(
        PURCHASES_CACHE_KEY,
        [...cached, { ...purchase, id: docRef.id }].sort((a, b) => a.date.getTime() - b.date.getTime()),
      );
      return docRef.id;
    },

    async updatePurchase(purchase): Promise<void> {
      const data = { ...purchase, date: purchase.date.getTime() };
      await updateDoc(doc(db, 'purchases', purchase.id), data);
      const cached = readCache<Purchase>(PURCHASES_CACHE_KEY) ?? [];
      writeCache(
        PURCHASES_CACHE_KEY,
        cached.map((r) => (r.id === purchase.id ? purchase : r)),
      );
    },

    async deletePurchase(id): Promise<void> {
      await deleteDoc(doc(db, 'purchases', id));
      const cached = readCache<Purchase>(PURCHASES_CACHE_KEY) ?? [];
      writeCache(
        PURCHASES_CACHE_KEY,
        cached.filter((r) => r.id !== id),
      );
    },

    async readSales({ skipCache }: { skipCache: boolean }): Promise<Sale[]> {
      if (!skipCache) {
        const cached = readCache<Sale>(SALES_CACHE_KEY);
        if (cached) return cached;
      }
      try {
        const snapshot = await getDocs(query(collection(db, 'sales'), orderBy('date', 'asc')));
        const items = snapshot.docs.map((d) => {
          const data = d.data();
          return { id: d.id, ...data, date: dateFromFirestore(data.date) } as Sale;
        });
        writeCache(SALES_CACHE_KEY, items);
        return items;
      } catch (error) {
        console.error('Failed to read sales from Firestore:', error);
        return [];
      }
    },

    async addSale(sale): Promise<string> {
      const data = { ...sale, date: sale.date.getTime() };
      const docRef = await addDoc(collection(db, 'sales'), data);
      const cached = readCache<Sale>(SALES_CACHE_KEY) ?? [];
      writeCache(
        SALES_CACHE_KEY,
        [...cached, { ...sale, id: docRef.id }].sort((a, b) => a.date.getTime() - b.date.getTime()),
      );
      return docRef.id;
    },

    async updateSale(sale): Promise<void> {
      const data = { ...sale, date: sale.date.getTime() };
      await updateDoc(doc(db, 'sales', sale.id), data);
      const cached = readCache<Sale>(SALES_CACHE_KEY) ?? [];
      writeCache(
        SALES_CACHE_KEY,
        cached.map((r) => (r.id === sale.id ? sale : r)),
      );
    },

    async deleteSale(id): Promise<void> {
      await deleteDoc(doc(db, 'sales', id));
      const cached = readCache<Sale>(SALES_CACHE_KEY) ?? [];
      writeCache(
        SALES_CACHE_KEY,
        cached.filter((r) => r.id !== id),
      );
    },
  };
}
