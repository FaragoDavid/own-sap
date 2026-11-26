import { useState } from 'react';

import { useStore } from '../data/store';
import type { Purchase } from '../types';

export function useAddPurchase() {
  const store = useStore();
  const [addingPurchase, setAddingPurchase] = useState(false);

  async function handleAddPurchase(data: Omit<Purchase, 'id'>) {
    await store.addPurchase(data);
    setAddingPurchase(false);
  }

  return { addingPurchase, setAddingPurchase, handleAddPurchase };
}
