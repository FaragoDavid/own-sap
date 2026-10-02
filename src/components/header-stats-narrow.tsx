import { BarChart2, Layers } from 'lucide-react';
import { i18n } from '../i18n/hu';
import { formatCompact, formatShares } from '../utils/format';

interface Props {
  sharesHeld: number;
  totalInvested: number;
  realisedGain: number;
  open: boolean;
  onToggle: () => void;
}

export default function HeaderStatsNarrow({ sharesHeld, totalInvested, realisedGain, open, onToggle }: Props) {
  return (
    <div className="relative sm:hidden">
      {open && <div className="fixed inset-0 z-10" onClick={onToggle} />}
      <button className="btn-stats-icon" onClick={onToggle}>
        <BarChart2 size={16} />
      </button>
      {open && (
        <div className="stats-popover">
          <div className="stats-popover-row">
            <span className="stats-popover-label">{i18n.summary.sharesHeld}</span>
            <span className="header-stat inline-flex items-center gap-1">
              {formatShares(sharesHeld)} <Layers size={12} />
            </span>
          </div>
          <div className="stats-popover-row">
            <span className="stats-popover-label">{i18n.summary.totalInvested}</span>
            <span className="header-stat header-stat-loss">{formatCompact(-totalInvested)} Ft</span>
          </div>
          <div className="stats-popover-row">
            <span className="stats-popover-label">{i18n.summary.realisedGain}</span>
            <span className={`header-stat ${realisedGain >= 0 ? 'header-stat-gain' : 'header-stat-loss'}`}>
              {formatCompact(realisedGain)} Ft
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
