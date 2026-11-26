import { useState } from 'react';

import { useStore } from '../data/store';
import type { Sale } from '../types';

export function useAddSale() {
  const store = useStore();
  const [addingSale, setAddingSale] = useState(false);

  async function handleAddSale(data: Omit<Sale, 'id'>) {
    await store.addTransaction({ kind: 'sale', ...data });
    setAddingSale(false);
  }

  return { addingSale, setAddingSale, handleAddSale };
}
