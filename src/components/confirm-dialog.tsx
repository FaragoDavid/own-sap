import { useEscape } from '../hooks/use-escape';
import { i18n } from '../i18n/hu';

interface Props {
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ConfirmDialog({ message, onConfirm, onCancel }: Props) {
  useEscape(onCancel);

  return (
    <div className="overlay" onClick={onCancel}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2 className="modal-title">{i18n.confirm.deleteTitle}</h2>
        <p className="text-sm mb-4">{message}</p>
        <div className="modal-actions">
          <button className="btn-secondary" onClick={onCancel}>
            {i18n.actions.cancel}
          </button>
          <button className="btn-primary" style={{ backgroundColor: 'var(--color-danger)' }} onClick={onConfirm}>
            {i18n.actions.delete}
          </button>
        </div>
      </div>
    </div>
  );
}
