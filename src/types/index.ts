export interface Purchase {
  id: string;
  date: Date;
  employeeContribution: number;
  sapContribution: number;
  sharePrice: number;
  eurHufRate: number;
  shares: number;
}

export interface Sale {
  id: string;
  date: Date;
  shares: number;
  sharePrice: number;
  eurHufRate: number;
  proceeds: number;
}

export type TransactionRow = ({ kind: 'purchase' } & Purchase) | ({ kind: 'sale' } & Sale);
