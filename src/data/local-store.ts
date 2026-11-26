import type { Purchase, Sale, TransactionRow } from '../types';
import { PURCHASES_CACHE_KEY, SALES_CACHE_KEY, type DataStore } from './data-store';

const MOCK_PURCHASES: Purchase[] = [
  {
    id: 'mock-p1',
    date: new Date('2026-03-09'),
    employeeContribution: 124389,
    sapContribution: 57760,
    sharePrice: 212.4,
    eurHufRate: 405,
    shares: 0.87,
  },
  {
    id: 'mock-p2',
    date: new Date('2026-04-09'),
    employeeContribution: 124389,
    sapContribution: 57760,
    sharePrice: 198.6,
    eurHufRate: 402,
    shares: 0.92,
  },
  {
    id: 'mock-p3',
    date: new Date('2026-05-09'),
    employeeContribution: 124389,
    sapContribution: 57760,
    sharePrice: 221.3,
    eurHufRate: 408,
    shares: 0.83,
  },
  {
    id: 'mock-p4',
    date: new Date('2026-06-09'),
    employeeContribution: 124389,
    sapContribution: 57760,
    sharePrice: 235.8,
    eurHufRate: 411,
    shares: 0.78,
  },
  {
    id: 'mock-p5',
    date: new Date('2026-07-09'),
    employeeContribution: 124389,
    sapContribution: 57760,
    sharePrice: 219.1,
    eurHufRate: 406,
    shares: 0.84,
  },
  {
    id: 'mock-p6',
    date: new Date('2026-08-09'),
    employeeContribution: 124389,
    sapContribution: 57760,
    sharePrice: 183.5,
    eurHufRate: 398,
    shares: 0.99,
  },
  {
    id: 'mock-p7',
    date: new Date('2026-09-09'),
    employeeContribution: 124389,
    sapContribution: 57760,
    sharePrice: 187.2,
    eurHufRate: 401,
    shares: 0.97,
  },
];

const MOCK_SALES: Sale[] = [
  {
    id: 'mock-s1',
    date: new Date('2026-05-22'),
    shares: 1.79,
    sharePrice: 228.5,
    eurHufRate: 409,
    proceeds: 167287,
  },
  {
    id: 'mock-s2',
    date: new Date('2026-08-15'),
    shares: 1.62,
    sharePrice: 185.0,
    eurHufRate: 399,
    proceeds: 119580,
  },
];

function readCache<T extends { date: Date }>(key: string): T[] | null {
  const raw = localStorage.getItem(key);
  if (!raw) return null;
  return (JSON.parse(raw) as Array<Record<string, unknown>>).map((r) => ({
    ...r,
    date: new Date(r.date as number),
  })) as T[];
}

function writeCache<T extends { date: Date }>(key: string, items: T[]): void {
  localStorage.setItem(key, JSON.stringify(items.map((r) => ({ ...r, date: r.date.getTime() }))));
}

function sortByDate<T extends { date: Date }>(items: T[]): T[] {
  return [...items].sort(({ date: firstDate }, { date: secondDate }) => firstDate.getTime() - secondDate.getTime());
}

export function createLocalDataStore(): DataStore {
  if (!readCache<Purchase>(PURCHASES_CACHE_KEY)) writeCache(PURCHASES_CACHE_KEY, sortByDate(MOCK_PURCHASES));
  if (!readCache<Sale>(SALES_CACHE_KEY)) writeCache(SALES_CACHE_KEY, MOCK_SALES);

  return {
    async sync(): Promise<{ purchases: Purchase[]; sales: Sale[] }> {
      return {
        purchases: readCache<Purchase>(PURCHASES_CACHE_KEY) ?? [],
        sales: readCache<Sale>(SALES_CACHE_KEY) ?? [],
      };
    },

    async addTransaction(row: Omit<TransactionRow, 'id'>): Promise<string> {
      const id = crypto.randomUUID();
      switch (row.kind) {
        case 'purchase': {
          const purchases = readCache<Purchase>(PURCHASES_CACHE_KEY) ?? [];
          writeCache(PURCHASES_CACHE_KEY, sortByDate([...purchases, { ...row, id }]));
          break;
        }
        case 'sale': {
          const sales = readCache<Sale>(SALES_CACHE_KEY) ?? [];
          writeCache(SALES_CACHE_KEY, sortByDate([...sales, { ...row, id }]));
          break;
        }
      }
      return id;
    },

    async updateTransaction(row: TransactionRow): Promise<void> {
      switch (row.kind) {
        case 'purchase': {
          const purchases = readCache<Purchase>(PURCHASES_CACHE_KEY) ?? [];
          writeCache(PURCHASES_CACHE_KEY, sortByDate(purchases.map((stored) => (stored.id === row.id ? row : stored))));
          break;
        }
        case 'sale': {
          const sales = readCache<Sale>(SALES_CACHE_KEY) ?? [];
          writeCache(SALES_CACHE_KEY, sortByDate(sales.map((stored) => (stored.id === row.id ? row : stored))));
          break;
        }
      }
    },

    async deleteTransaction(row: TransactionRow): Promise<void> {
      switch (row.kind) {
        case 'purchase': {
          const purchases = readCache<Purchase>(PURCHASES_CACHE_KEY) ?? [];
          writeCache(
            PURCHASES_CACHE_KEY,
            purchases.filter(({ id }) => id !== row.id),
          );
          break;
        }
        case 'sale': {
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
