import { useState } from 'react';
import { BarChart2, Layers } from 'lucide-react';
import type { Purchase, Sale } from '../types';
import { i18n } from '../i18n/hu';
import { formatCompact, formatShares } from '../utils/format';
import { computeTransactionStats } from '../utils/stats';

interface Props {
  purchases: Purchase[];
  sales: Sale[];
}

export default function HeaderStats({ purchases, sales }: Props) {
  const [open, setOpen] = useState(false);
  const { sharesHeld, totalInvested, realisedGain } = computeTransactionStats(purchases, sales);

  return (
    <>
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

      <div className="relative sm:hidden">
        {open && <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />}
        <button className="btn-stats-icon" onClick={() => setOpen((v) => !v)}>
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
    </>
  );
}
