import { useState } from 'react';

import { useStore } from '../data/store';
import type { Purchase } from '../types';

export function useEditPurchase(onRefresh: () => void) {
  const store = useStore();
  const [editingPurchase, setEditingPurchase] = useState<Purchase | null>(null);
  const [busy, setBusy] = useState(false);

  async function handleSavePurchase(data: Omit<Purchase, 'id'>) {
    if (!editingPurchase) return;
    setBusy(true);
    try {
      await store.updatePurchase({ ...data, id: editingPurchase.id });
      onRefresh();
    } finally {
      setEditingPurchase(null);
      setBusy(false);
    }
  }

  return { editingPurchase, setEditingPurchase, handleSavePurchase, busy };
}
