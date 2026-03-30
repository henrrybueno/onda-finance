import type { Transaction } from '@/types';

// Mocked memory storage for transactions
let transactions: Transaction[] = [
  {
    id: 'tx_1',
    description: 'Bitecoin Exchange',
    amount: -1500.00,
    date: new Date('2023-10-15T09:30:00Z').toISOString(),
    type: 'pix',
    status: 'concluída',
  },
  {
    id: 'tx_2',
    description: 'Salário Onda',
    amount: 15400.00,
    date: new Date('2023-10-05T12:00:00Z').toISOString(),
    type: 'recebimento',
    status: 'concluída',
  },
  {
    id: 'tx_3',
    description: 'Transferência Binance',
    amount: -2500.00,
    date: new Date('2023-10-18T14:45:00Z').toISOString(),
    type: 'transferência internacional',
    status: 'pendente',
  },
  {
    id: 'tx_4',
    description: 'Restaurante Sabor',
    amount: -85.50,
    date: new Date('2023-10-19T20:15:00Z').toISOString(),
    type: 'pix',
    status: 'concluída',
  },
  {
    id: 'tx_5',
    description: 'Rendimento CDI',
    amount: 120.45,
    date: new Date('2023-10-01T00:00:00Z').toISOString(),
    type: 'recebimento',
    status: 'concluída',
  },
  {
    id: 'tx_6',
    description: 'Pagamento Cartão',
    amount: -3200.00,
    date: new Date('2023-10-10T10:00:00Z').toISOString(),
    type: 'ted',
    status: 'concluída',
  },
  {
    id: 'tx_7',
    description: 'Assinatura Streaming',
    amount: -49.90,
    date: new Date('2023-10-12T05:00:00Z').toISOString(),
    type: 'pix',
    status: 'concluída',
  },
  {
    id: 'tx_8',
    description: 'Cashback Compras',
    amount: 55.00,
    date: new Date('2023-10-20T16:20:00Z').toISOString(),
    type: 'recebimento',
    status: 'concluída',
  },
];

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const mockApi = {
  getTransactions: async (): Promise<Transaction[]> => {
    await delay(600);
    // Return cloned ordered by date desc
    return [...transactions].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  },
  addTransaction: async (tx: Omit<Transaction, 'id' | 'date' | 'status'>): Promise<Transaction> => {
    await delay(800);
    const newTx: Transaction = {
      ...tx,
      id: `tx_${Math.random().toString(36).substr(2, 9)}`,
      date: new Date().toISOString(),
      status: 'concluída',
    };
    transactions = [newTx, ...transactions];
    return newTx;
  }
};
