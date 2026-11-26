import { useState } from 'react';

import { useStore } from '../data/store';
import type { Purchase } from '../types';

export function useEditPurchase() {
  const store = useStore();
  const [editingPurchase, setEditingPurchase] = useState<Purchase | null>(null);
  const [busy, setBusy] = useState(false);

  async function handleSavePurchase(data: Omit<Purchase, 'id'>) {
    if (!editingPurchase) return;
    setBusy(true);
    try {
      await store.updateTransaction({ kind: 'purchase', ...data, id: editingPurchase.id });
    } finally {
      setEditingPurchase(null);
      setBusy(false);
    }
  }

  return { editingPurchase, setEditingPurchase, handleSavePurchase, busy };
}
