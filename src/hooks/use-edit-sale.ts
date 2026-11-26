import { useState } from 'react';

import { useStore } from '../data/store';
import type { Sale } from '../types';

export function useEditSale(onRefresh: () => void) {
  const store = useStore();
  const [editingSale, setEditingSale] = useState<Sale | null>(null);
  const [busy, setBusy] = useState(false);

  async function handleSaveSale(data: Omit<Sale, 'id'>) {
    if (!editingSale) return;
    setBusy(true);
    try {
      await store.updateSale({ ...data, id: editingSale.id });
      onRefresh();
    } finally {
      setEditingSale(null);
      setBusy(false);
    }
  }

  return { editingSale, setEditingSale, handleSaveSale, busy };
}
