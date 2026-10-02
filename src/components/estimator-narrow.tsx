import { i18n } from '../i18n/hu';
import { formatNumber } from '../utils/format';

interface Props {
  sharePriceEur: string;
  eurHufRate: string;
  estimatedValue: number | null;
  onSharePriceChange: (v: string) => void;
  onEurHufRateChange: (v: string) => void;
}

export default function EstimatorNarrow({ sharePriceEur, eurHufRate, estimatedValue, onSharePriceChange, onEurHufRateChange }: Props) {
  return (
    <div className="sm:hidden grid grid-rows-3 gap-2">
      <span className="estimator-label">{i18n.summary.estimatedValue}</span>
      <div className="grid grid-cols-2 gap-2">
        <div className="input-float">
          <input type="number" placeholder=" " value={sharePriceEur} onChange={(e) => onSharePriceChange(e.target.value)} />
          <label>{i18n.summary.currentSharePrice}</label>
        </div>
        <div className="input-float">
          <input type="number" placeholder=" " value={eurHufRate} onChange={(e) => onEurHufRateChange(e.target.value)} />
          <label>{i18n.summary.currentRate}</label>
        </div>
      </div>
      <span className="estimator-value">{estimatedValue !== null ? `${formatNumber(estimatedValue)} Ft` : '—'}</span>
    </div>
  );
}
