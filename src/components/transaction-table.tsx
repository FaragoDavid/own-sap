import { format } from 'date-fns';
import { hu } from 'date-fns/locale';
import { Pencil, Trash2 } from 'lucide-react';

import { useContributionTooltip } from '../hooks/use-contribution-tooltip';
import { useDeleteTransaction } from '../hooks/use-delete-transaction';
import { useEditPurchase } from '../hooks/use-edit-purchase';
import { useEditSale } from '../hooks/use-edit-sale';
import { useNarrow } from '../hooks/use-narrow';
import { i18n } from '../i18n/hu';
import type { Purchase, Sale, TransactionRow } from '../types';
import { formatNumber } from '../utils/format';
import ConfirmDialog from './confirm-dialog';
import PurchaseDialog from './purchase-dialog';
import SaleDialog from './sale-dialog';

interface Props {
  purchases: Purchase[];
  sales: Sale[];
  onRefresh: () => void;
}

export default function TransactionTable({ purchases, sales, onRefresh }: Props) {
  const isNarrow = useNarrow();
  const { editingPurchase, setEditingPurchase, handleSavePurchase, busy: editPurchaseBusy } = useEditPurchase();
  const { editingSale, setEditingSale, handleSaveSale, busy: editSaleBusy } = useEditSale();
  const { deletingRow, setDeletingRow, handleDelete, busy: deleteBusy } = useDeleteTransaction();
  const { tooltipState, showContributionTooltip, hideContributionTooltip } = useContributionTooltip();

  const busy = editPurchaseBusy || editSaleBusy || deleteBusy;

  const rows: TransactionRow[] = [
    ...purchases.map((p) => ({ kind: 'purchase' as const, ...p })),
    ...sales.map((s) => ({ kind: 'sale' as const, ...s })),
  ].sort((a, b) => a.date.getTime() - b.date.getTime());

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

      {tooltipState && (
        <div className="cell-tooltip" style={{ left: tooltipState.x, top: tooltipState.y }}>
          <div>Saját: −{formatNumber(tooltipState.employeeContribution)} Ft</div>
          <div>SAP: −{formatNumber(tooltipState.sapContribution)} Ft</div>
        </div>
      )}

      {editingPurchase && (
        <PurchaseDialog
          initial={editingPurchase}
          onSave={async (data) => {
            await handleSavePurchase(data);
            onRefresh();
          }}
          onCancel={() => setEditingPurchase(null)}
        />
      )}
      {editingSale && (
        <SaleDialog
          initial={editingSale}
          onSave={async (data) => {
            await handleSaveSale(data);
            onRefresh();
          }}
          onCancel={() => setEditingSale(null)}
        />
      )}
      {deletingRow && (
        <ConfirmDialog
          message={deletingRow.kind === 'purchase' ? i18n.confirm.deletePurchaseMessage : i18n.confirm.deleteSaleMessage}
          onConfirm={async () => {
            await handleDelete();
            onRefresh();
          }}
          onCancel={() => setDeletingRow(null)}
        />
      )}
    </>
  );
}
