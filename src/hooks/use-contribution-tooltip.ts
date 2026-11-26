import type { MouseEvent } from 'react';
import { useState } from 'react';

import type { TransactionRow } from '../types';

export interface ContributionTooltipState {
  x: number;
  y: number;
  employeeContribution: number;
  sapContribution: number;
}

export function useContributionTooltip() {
  const [tooltipState, setTooltipState] = useState<ContributionTooltipState | null>(null);

  function showContributionTooltip(e: MouseEvent<HTMLTableCellElement>, row: TransactionRow) {
    if (row.kind !== 'purchase') return;
    setTooltipState({
      x: e.clientX + 14,
      y: e.clientY + 14,
      employeeContribution: row.employeeContribution,
      sapContribution: row.sapContribution,
    });
  }

  function hideContributionTooltip() {
    setTooltipState(null);
  }

  return { tooltipState, showContributionTooltip, hideContributionTooltip };
}
