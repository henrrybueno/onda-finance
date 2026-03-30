import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { mockApi } from '@/mocks/data';
import type { Transaction } from '@/types';

const TRANSACTIONS_KEY = ['transactions'] as const;

/**
 * Custom hook that encapsulates all transaction-related queries and mutations.
 * Abstracts React Query logic from UI components.
 */
export function useTransactions() {
  const { data: transactions, isLoading, isError } = useQuery({
    queryKey: TRANSACTIONS_KEY,
    queryFn: mockApi.getTransactions,
  });

  return { transactions, isLoading, isError };
}

/**
 * Custom hook for adding a new transaction via mutation.
 * Automatically invalidates the transactions cache on success.
 */
export function useAddTransaction(
  onSuccess?: (tx: Transaction) => void,
  onError?: () => void
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (tx: Omit<Transaction, 'id' | 'date' | 'status'>) =>
      mockApi.addTransaction(tx),
    onSuccess: (newTx) => {
      queryClient.invalidateQueries({ queryKey: TRANSACTIONS_KEY });
      onSuccess?.(newTx);
    },
    onError,
  });
}
