import { useState } from 'react';

import type { TransactionRow } from '../types';
import EstimatorNarrow from './estimator-narrow';
import EstimatorWide from './estimator-wide';

interface Props {
  transactions: TransactionRow[];
}

export default function Estimator({ transactions }: Props) {
  const [sharePriceEur, setSharePriceEur] = useState('');
  const [eurHufRate, setEurHufRate] = useState('');

  const sharesHeld = transactions.reduce((sum, transaction) => {
    switch (transaction.kind) {
      case 'purchase':
        return sum + transaction.shares;
      case 'sale':
        return sum - transaction.shares;
    }
  }, 0);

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
