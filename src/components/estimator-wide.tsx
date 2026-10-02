import { i18n } from '../i18n/hu';
import { formatNumber } from '../utils/format';

interface Props {
  sharePriceEur: string;
  eurHufRate: string;
  estimatedValue: number | null;
  onSharePriceChange: (v: string) => void;
  onEurHufRateChange: (v: string) => void;
}

export default function EstimatorWide({ sharePriceEur, eurHufRate, estimatedValue, onSharePriceChange, onEurHufRateChange }: Props) {
  return (
    <div className="hidden sm:flex items-center gap-3">
      <span className="estimator-label shrink-0">{i18n.summary.estimatedValue}</span>
      <div className="input-float w-36">
        <input type="number" placeholder=" " value={sharePriceEur} onChange={(e) => onSharePriceChange(e.target.value)} />
        <label>{i18n.summary.currentSharePrice}</label>
      </div>
      <div className="input-float w-36">
        <input type="number" placeholder=" " value={eurHufRate} onChange={(e) => onEurHufRateChange(e.target.value)} />
        <label>{i18n.summary.currentRate}</label>
      </div>
      <span className="estimator-value ml-auto shrink-0">{estimatedValue !== null ? `${formatNumber(estimatedValue)} Ft` : '—'}</span>
    </div>
  );
}
