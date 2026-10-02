import { useState } from 'react';
import { format } from 'date-fns';
import type { Purchase } from '../types';
import { i18n } from '../i18n/hu';
import { useEscape } from '../hooks/use-escape';

interface Props {
  initial?: Purchase;
  onSave: (data: Omit<Purchase, 'id'>) => void;
  onCancel: () => void;
}

export default function PurchaseDialog({ initial, onSave, onCancel }: Props) {
  const [date, setDate] = useState(initial ? format(initial.date, 'yyyy-MM-dd') : format(new Date(), 'yyyy-MM-dd'));
  const [employeeContribution, setEmployeeContribution] = useState(initial?.employeeContribution.toString() ?? '');
  const [sapContribution, setSapContribution] = useState(initial?.sapContribution.toString() ?? '');
  const [sharePrice, setSharePrice] = useState(initial?.sharePrice.toString() ?? '');
  const [eurHufRate, setEurHufRate] = useState(initial?.eurHufRate.toString() ?? '');
  const [shares, setShares] = useState(initial?.shares.toString() ?? '');

  useEscape(onCancel);

  const isValid =
    date &&
    employeeContribution &&
    sapContribution &&
    sharePrice &&
    eurHufRate &&
    shares &&
    !isNaN(Number(employeeContribution)) &&
    !isNaN(Number(sapContribution)) &&
    !isNaN(Number(sharePrice)) &&
    !isNaN(Number(eurHufRate)) &&
    !isNaN(Number(shares));

  function handleSave() {
    if (!isValid) return;
    onSave({
      date: new Date(date),
      employeeContribution: Number(employeeContribution),
      sapContribution: Number(sapContribution),
      sharePrice: Number(sharePrice),
      eurHufRate: Number(eurHufRate),
      shares: Number(shares),
    });
  }

  return (
    <div className="overlay" onClick={onCancel}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2 className="modal-title">{initial ? i18n.purchaseDialog.editTitle : i18n.purchaseDialog.addTitle}</h2>

        <div className="form-field">
          <label className="form-label">{i18n.purchaseDialog.date}</label>
          <input type="date" className="form-input" value={date} onChange={(e) => setDate(e.target.value)} />
        </div>
        <div className="form-field">
          <label className="form-label">{i18n.purchaseDialog.employeeContribution}</label>
          <input
            type="number"
            className="form-input"
            value={employeeContribution}
            onChange={(e) => setEmployeeContribution(e.target.value)}
          />
        </div>
        <div className="form-field">
          <label className="form-label">{i18n.purchaseDialog.sapContribution}</label>
          <input type="number" className="form-input" value={sapContribution} onChange={(e) => setSapContribution(e.target.value)} />
        </div>
        <div className="form-field">
          <label className="form-label">{i18n.purchaseDialog.sharePrice}</label>
          <input type="number" step="0.01" className="form-input" value={sharePrice} onChange={(e) => setSharePrice(e.target.value)} />
        </div>
        <div className="form-field">
          <label className="form-label">{i18n.purchaseDialog.eurHufRate}</label>
          <input type="number" step="0.01" className="form-input" value={eurHufRate} onChange={(e) => setEurHufRate(e.target.value)} />
        </div>
        <div className="form-field">
          <label className="form-label">{i18n.purchaseDialog.shares}</label>
          <input type="number" step="0.0001" className="form-input" value={shares} onChange={(e) => setShares(e.target.value)} />
        </div>

        <div className="modal-actions">
          <button className="btn-secondary" onClick={onCancel}>
            {i18n.actions.cancel}
          </button>
          <button className="btn-primary" onClick={handleSave} disabled={!isValid}>
            {i18n.actions.save}
          </button>
        </div>
      </div>
    </div>
  );
}
