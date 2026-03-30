export type TransactionType = 'pix' | 'ted' | 'transferência internacional' | 'recebimento';
export type TransactionStatus = 'concluída' | 'pendente';

export interface Transaction {
  id: string;
  type: TransactionType;
  description: string;
  amount: number;
  date: string; // ISO date string
  status: TransactionStatus;
}
