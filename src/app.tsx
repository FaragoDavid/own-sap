import { useState } from 'react';

import { Plus, RefreshCw } from 'lucide-react';

import ConfirmDialog from './components/confirm-dialog';
import Estimator from './components/estimator';
import FabMenu from './components/fab-menu';
import HeaderStats from './components/header-stats';
import Login from './components/login';
import PurchaseDialog from './components/purchase-dialog';
import SaleDialog from './components/sale-dialog';
import TransactionTable from './components/transaction-table';
import { useDataStore } from './data/data-store';
import { useTransactionStore } from './data/transaction-store';
import { useNarrow } from './hooks/use-narrow';
import { i18n } from './i18n/hu';
import { useAuth } from './services/auth';
import type { TransactionRow } from './types';

function App() {
  const user = useAuth();
  const isNarrow = useNarrow();
  const dataStore = useDataStore();
  const { transactions, loading, refreshing, busy, handleRefresh, addPurchase, addSale, updatePurchase, updateSale, deleteTransaction } =
    useTransactionStore(dataStore);

  const [addingKind, setAddingKind] = useState<'purchase' | 'sale' | null>(null);
  const [editingRow, setEditingRow] = useState<TransactionRow | null>(null);
  const [deletingRow, setDeletingRow] = useState<TransactionRow | null>(null);

  if (user === null) return <Login />;

  return (
    <div className="page">
      <div className="page-inner">
        <div className="page-header">
          <div className="flex items-center gap-3">
            <h1 className="page-title text-lg sm:text-2xl">{i18n.appTitle}</h1>
            {!loading && (
              <>
                <span className="header-divider" />
                <HeaderStats transactions={transactions} />
              </>
            )}
          </div>
          <div className="header-actions">
            <button onClick={handleRefresh} disabled={refreshing} className="btn-refresh" data-tooltip={i18n.actions.refresh}>
              <RefreshCw size={16} />
            </button>
            {!isNarrow && (
              <>
                <button onClick={() => setAddingKind('purchase')} className="btn-primary" disabled={refreshing}>
                  <Plus size={16} />
                  {i18n.actions.newPurchase}
                </button>
                <button onClick={() => setAddingKind('sale')} className="btn-primary" disabled={refreshing}>
                  <Plus size={16} />
                  {i18n.actions.newSale}
                </button>
              </>
            )}
          </div>
        </div>

        {isNarrow && (
          <FabMenu disabled={refreshing} onNewPurchase={() => setAddingKind('purchase')} onNewSale={() => setAddingKind('sale')} />
        )}

        {loading ? (
          <div className="text-center py-12">{i18n.loading}</div>
        ) : (
          <>
            <Estimator transactions={transactions} />
            <TransactionTable transactions={transactions} onEditRow={setEditingRow} onDeleteRow={setDeletingRow} busy={busy} />
          </>
        )}
      </div>

      {addingKind === 'purchase' && (
        <PurchaseDialog
          onSave={async (data) => {
            await addPurchase(data);
            setAddingKind(null);
          }}
          onCancel={() => setAddingKind(null)}
        />
      )}
      {addingKind === 'sale' && (
        <SaleDialog
          onSave={async (data) => {
            await addSale(data);
            setAddingKind(null);
          }}
          onCancel={() => setAddingKind(null)}
        />
      )}
      {editingRow?.kind === 'purchase' && (
        <PurchaseDialog
          initial={editingRow}
          onSave={async (data) => {
            await updatePurchase({ ...data, id: editingRow.id });
            setEditingRow(null);
          }}
          onCancel={() => setEditingRow(null)}
        />
      )}
      {editingRow?.kind === 'sale' && (
        <SaleDialog
          initial={editingRow}
          onSave={async (data) => {
            await updateSale({ ...data, id: editingRow.id });
            setEditingRow(null);
          }}
          onCancel={() => setEditingRow(null)}
        />
      )}
      {deletingRow && (
        <ConfirmDialog
          message={deletingRow.kind === 'purchase' ? i18n.confirm.deletePurchaseMessage : i18n.confirm.deleteSaleMessage}
          onConfirm={async () => {
            await deleteTransaction(deletingRow);
            setDeletingRow(null);
          }}
          onCancel={() => setDeletingRow(null)}
        />
      )}
    </div>
  );
}

export default App;
