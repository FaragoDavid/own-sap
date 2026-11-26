import { useState } from 'react';

import { useStore } from '../data/store';
import type { TransactionRow } from '../types';

export function useDeleteTransaction() {
  const store = useStore();
  const [deletingRow, setDeletingRow] = useState<TransactionRow | null>(null);
  const [busy, setBusy] = useState(false);

  async function handleDelete() {
    if (!deletingRow) return;
    setBusy(true);
    try {
      await store.deleteTransaction(deletingRow);
    } finally {
      setDeletingRow(null);
      setBusy(false);
    }
  }

  return { deletingRow, setDeletingRow, handleDelete, busy };
}
