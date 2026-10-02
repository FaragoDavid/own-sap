import { useEffect, useState } from 'react';
import { Plus, X } from 'lucide-react';
import { i18n } from '../i18n/hu';

interface Props {
  disabled?: boolean;
  onNewPurchase: () => void;
  onNewSale: () => void;
}

export default function FabMenu({ disabled, onNewPurchase, onNewSale }: Props) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [open]);

  return (
    <>
      {open && <div className="fab-backdrop" onClick={() => setOpen(false)} />}
      <div className="fab-container">
        <div className={`fab-options${open ? ' fab-options-open' : ''}`}>
          <button
            className="fab-option"
            disabled={disabled}
            onClick={() => {
              setOpen(false);
              onNewSale();
            }}
          >
            <span className="fab-option-label">{i18n.actions.newSale}</span>
          </button>
          <button
            className="fab-option"
            disabled={disabled}
            onClick={() => {
              setOpen(false);
              onNewPurchase();
            }}
          >
            <span className="fab-option-label">{i18n.actions.newPurchase}</span>
          </button>
        </div>
        <button className="btn-fab" disabled={disabled} onClick={() => setOpen((v) => !v)}>
          {open ? <X size={18} /> : <Plus size={18} />}
        </button>
      </div>
    </>
  );
}
