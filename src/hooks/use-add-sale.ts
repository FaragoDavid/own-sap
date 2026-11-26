import { useState } from 'react';
import { useStore } from '../data/store';
import type { Sale } from '../types';

export function useAddSale(onRefresh: () => void) {
  const store = useStore();
  const [addingSale, setAddingSale] = useState(false);

  async function handleAddSale(data: Omit<Sale, 'id'>) {
    await store.addSale(data);
    setAddingSale(false);
    onRefresh();
  }

  return { addingSale, setAddingSale, handleAddSale };
}
