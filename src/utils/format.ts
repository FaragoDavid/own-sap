const huHU = new Intl.NumberFormat('hu-HU', { maximumFractionDigits: 0 });

export function formatNumber(n: number): string {
  return huHU.format(n);
}

export function formatCompact(n: number): string {
  const abs = Math.abs(n);
  if (abs >= 1_000_000) return `${(n / 1_000_000).toFixed(2)}M`;
  if (abs >= 1_000) return `${(n / 1_000).toFixed(2)}k`;
  return huHU.format(n);
}

export function formatShares(n: number): string {
  return new Intl.NumberFormat('hu-HU', { minimumFractionDigits: 2, maximumFractionDigits: 4 }).format(n);
}
