import { useState } from 'react';
import { format } from 'date-fns';
import type { Sale } from '../types';
import { i18n } from '../i18n/hu';
import { useEscape } from '../hooks/use-escape';

interface Props {
  initial?: Sale;
  onSave: (data: Omit<Sale, 'id'>) => void;
  onCancel: () => void;
}

export default function SaleDialog({ initial, onSave, onCancel }: Props) {
  const [date, setDate] = useState(initial ? format(initial.date, 'yyyy-MM-dd') : format(new Date(), 'yyyy-MM-dd'));
  const [shares, setShares] = useState(initial?.shares.toString() ?? '');
  const [sharePrice, setSharePrice] = useState(initial?.sharePrice.toString() ?? '');
  const [eurHufRate, setEurHufRate] = useState(initial?.eurHufRate.toString() ?? '');
  const [proceeds, setProceeds] = useState(initial?.proceeds.toString() ?? '');

  useEscape(onCancel);

  const isValid =
    date &&
    shares &&
    sharePrice &&
    eurHufRate &&
    proceeds &&
    !isNaN(Number(shares)) &&
    !isNaN(Number(sharePrice)) &&
    !isNaN(Number(eurHufRate)) &&
    !isNaN(Number(proceeds));

  function handleSave() {
    if (!isValid) return;
    onSave({
      date: new Date(date),
      shares: Number(shares),
      sharePrice: Number(sharePrice),
      eurHufRate: Number(eurHufRate),
      proceeds: Number(proceeds),
    });
  }

  return (
    <div className="overlay" onClick={onCancel}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2 className="modal-title">{initial ? i18n.saleDialog.editTitle : i18n.saleDialog.addTitle}</h2>

        <div className="form-field">
          <label className="form-label">{i18n.saleDialog.date}</label>
          <input type="date" className="form-input" value={date} onChange={(e) => setDate(e.target.value)} />
        </div>
        <div className="form-field">
          <label className="form-label">{i18n.saleDialog.shares}</label>
          <input type="number" step="0.0001" className="form-input" value={shares} onChange={(e) => setShares(e.target.value)} />
        </div>
        <div className="form-field">
          <label className="form-label">{i18n.saleDialog.sharePrice}</label>
          <input type="number" step="0.01" className="form-input" value={sharePrice} onChange={(e) => setSharePrice(e.target.value)} />
        </div>
        <div className="form-field">
          <label className="form-label">{i18n.saleDialog.eurHufRate}</label>
          <input type="number" step="0.01" className="form-input" value={eurHufRate} onChange={(e) => setEurHufRate(e.target.value)} />
        </div>
        <div className="form-field">
          <label className="form-label">{i18n.saleDialog.proceeds}</label>
          <input type="number" className="form-input" value={proceeds} onChange={(e) => setProceeds(e.target.value)} />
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
