import { Layers } from 'lucide-react';
import { i18n } from '../i18n/hu';
import { formatCompact, formatShares } from '../utils/format';

interface Props {
  sharesHeld: number;
  totalInvested: number;
  realisedGain: number;
}

export default function HeaderStatsWide({ sharesHeld, totalInvested, realisedGain }: Props) {
  return (
    <div className="hidden sm:flex items-center gap-6">
      <span className="header-stat inline-flex items-center gap-1" data-tooltip={i18n.summary.sharesHeld}>
        {formatShares(sharesHeld)} <Layers size={14} />
      </span>
      <span className="header-stat header-stat-loss" data-tooltip={i18n.summary.totalInvested}>
        {formatCompact(-totalInvested)} Ft
      </span>
      <span
        className={`header-stat ${realisedGain >= 0 ? 'header-stat-gain' : 'header-stat-loss'}`}
        data-tooltip={i18n.summary.realisedGain}
      >
        {formatCompact(realisedGain)} Ft
      </span>
    </div>
  );
}
