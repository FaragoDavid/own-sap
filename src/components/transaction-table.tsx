import { useRef, useState } from 'react';
import { format } from 'date-fns';
import { hu } from 'date-fns/locale';
import { Pencil, Trash2 } from 'lucide-react';
import type { Purchase, Sale } from '../types';
import { i18n } from '../i18n/hu';
import PurchaseDialog from './purchase-dialog';
import SaleDialog from './sale-dialog';
import ConfirmDialog from './confirm-dialog';
import { useStore } from '../data/store';
import { useNarrow } from '../hooks/use-narrow';
import { formatNumber } from '../utils/format';

type Row = ({ kind: 'purchase' } & Purchase) | ({ kind: 'sale' } & Sale);

interface Props {
  purchases: Purchase[];
  sales: Sale[];
  onRefresh: () => void;
}

export default function TransactionTable({ purchases, sales, onRefresh }: Props) {
  const store = useStore();
  const isNarrow = useNarrow();
  const [editingPurchase, setEditingPurchase] = useState<Purchase | null>(null);
  const [editingSale, setEditingSale] = useState<Sale | null>(null);
  const [deletingRow, setDeletingRow] = useState<Row | null>(null);
  const [busy, setBusy] = useState(false);
  const tooltipRef = useRef<HTMLDivElement>(null);

  const rows: Row[] = [
    ...purchases.map((p) => ({ kind: 'purchase' as const, ...p })),
    ...sales.map((s) => ({ kind: 'sale' as const, ...s })),
  ].sort((a, b) => a.date.getTime() - b.date.getTime());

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

  function showContributionTooltip(e: React.MouseEvent<HTMLTableCellElement>, row: Row) {
    if (row.kind !== 'purchase' || !tooltipRef.current) return;
    const el = tooltipRef.current;
    el.innerHTML = `<div>Saját: −${formatNumber(row.employeeContribution)} Ft</div><div>SAP: −${formatNumber(row.sapContribution)} Ft</div>`;
    el.style.left = `${e.clientX + 14}px`;
    el.style.top = `${e.clientY + 14}px`;
    el.style.display = 'block';
  }

  function moveContributionTooltip(e: React.MouseEvent<HTMLTableCellElement>) {
    if (!tooltipRef.current || tooltipRef.current.style.display === 'none') return;
    tooltipRef.current.style.left = `${e.clientX + 14}px`;
    tooltipRef.current.style.top = `${e.clientY + 14}px`;
  }

  function hideContributionTooltip() {
    if (tooltipRef.current) tooltipRef.current.style.display = 'none';
  }

  if (rows.length === 0) {
    return (
      <div className="table-card">
        <div className="table-empty">{i18n.noData}</div>
      </div>
    );
  }

  return (
    <>
      <div className="table-card">
        <table>
          <thead>
            <tr className="table-header-row">
              <th className="table-header-cell">{i18n.transactionTable.date}</th>
              <th className="table-header-cell">{i18n.transactionTable.type}</th>
              <th className="table-header-cell">{i18n.transactionTable.sharePrice}</th>
              {!isNarrow && <th className="table-header-cell">{i18n.transactionTable.eurHufRate}</th>}
              <th className="table-header-cell">{i18n.transactionTable.shares}</th>
              {!isNarrow && <th className="table-header-cell">{i18n.transactionTable.employeeContribution}</th>}
              {!isNarrow && <th className="table-header-cell">{i18n.transactionTable.proceeds}</th>}
              <th className="table-header-cell"></th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={`${row.kind}-${row.id}`} className="table-row">
                <td className="table-cell-date">{format(row.date, isNarrow ? 'MMM d' : 'yyyy MMM d', { locale: hu })}</td>
                <td className={row.kind === 'purchase' ? 'table-cell table-cell-purchase' : 'table-cell table-cell-sale'}>
                  {row.kind === 'purchase' ? i18n.transactionTable.typePurchase : i18n.transactionTable.typeSale}
                </td>
                <td className="table-cell">{row.sharePrice.toFixed(2)} €</td>
                {!isNarrow && <td className="table-cell">{formatNumber(row.eurHufRate)}</td>}
                <td className="table-cell">{row.shares.toFixed(4)}</td>
                {!isNarrow && (
                  <td
                    className="table-cell table-cell-negative"
                    onMouseEnter={(e) => showContributionTooltip(e, row)}
                    onMouseMove={(e) => moveContributionTooltip(e)}
                    onMouseLeave={hideContributionTooltip}
                  >
                    {row.kind === 'purchase' ? `−${formatNumber(row.employeeContribution)} Ft` : ''}
                  </td>
                )}
                {!isNarrow && <td className="table-cell">{row.kind === 'sale' ? `${formatNumber(row.proceeds)} Ft` : ''}</td>}
                <td className="table-cell">
                  <div className="table-cell-actions">
                    <button
                      className="btn-edit"
                      disabled={busy}
                      onClick={() => (row.kind === 'purchase' ? setEditingPurchase(row) : setEditingSale(row))}
                    >
                      <Pencil size={14} />
                    </button>
                    <button className="btn-delete" disabled={busy} onClick={() => setDeletingRow(row)}>
                      <Trash2 size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div ref={tooltipRef} className="cell-tooltip" style={{ display: 'none' }} />

      {editingPurchase && (
        <PurchaseDialog initial={editingPurchase} onSave={handleSavePurchase} onCancel={() => setEditingPurchase(null)} />
      )}
      {editingSale && <SaleDialog initial={editingSale} onSave={handleSaveSale} onCancel={() => setEditingSale(null)} />}
      {deletingRow && (
        <ConfirmDialog
          message={deletingRow.kind === 'purchase' ? i18n.confirm.deletePurchaseMessage : i18n.confirm.deleteSaleMessage}
          onConfirm={handleDelete}
          onCancel={() => setDeletingRow(null)}
        />
      )}
    </>
  );
}
