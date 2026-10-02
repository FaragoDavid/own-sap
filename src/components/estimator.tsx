import { useState } from 'react';
import type { Purchase, Sale } from '../types';
import EstimatorNarrow from './estimator-narrow';
import EstimatorWide from './estimator-wide';

interface Props {
  purchases: Purchase[];
  sales: Sale[];
}

export default function Estimator({ purchases, sales }: Props) {
  const [sharePriceEur, setSharePriceEur] = useState('');
  const [eurHufRate, setEurHufRate] = useState('');

  const sharesBought = purchases.reduce((sum, p) => sum + p.shares, 0);
  const sharesSold = sales.reduce((sum, s) => sum + s.shares, 0);
  const sharesHeld = sharesBought - sharesSold;

  const priceNum = parseFloat(sharePriceEur);
  const rateNum = parseFloat(eurHufRate);
  const estimatedValue = sharesHeld > 0 && priceNum > 0 && rateNum > 0 ? sharesHeld * priceNum * rateNum : null;

  return (
    <div className="card mb-6">
      <EstimatorNarrow
        sharePriceEur={sharePriceEur}
        eurHufRate={eurHufRate}
        estimatedValue={estimatedValue}
        onSharePriceChange={setSharePriceEur}
        onEurHufRateChange={setEurHufRate}
      />
      <EstimatorWide
        sharePriceEur={sharePriceEur}
        eurHufRate={eurHufRate}
        estimatedValue={estimatedValue}
        onSharePriceChange={setSharePriceEur}
        onEurHufRateChange={setEurHufRate}
      />
    </div>
  );
}
