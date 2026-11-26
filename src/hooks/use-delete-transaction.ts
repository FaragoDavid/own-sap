import { useState } from 'react';

import { useStore } from '../data/store';
import type { TransactionRow } from '../types';

export function useDeleteTransaction(onRefresh: () => void) {
  const store = useStore();
  const [deletingRow, setDeletingRow] = useState<TransactionRow | null>(null);
  const [busy, setBusy] = useState(false);

  async function handleDelete() {
    if (!deletingRow) return;
    setBusy(true);
    try {
      if (deletingRow.kind === 'purchase') {
        await store.deletePurchase(deletingRow.id);
      } else {
        await store.deleteSale(deletingRow.id);
      }
      onRefresh();
    } finally {
      setDeletingRow(null);
      setBusy(false);
    }
  }

  return { deletingRow, setDeletingRow, handleDelete, busy };
}
