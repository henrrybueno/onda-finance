import { useBalanceStore } from '@/store/balanceStore';

/**
 * Custom hook that encapsulates all balance-related state and actions.
 * Abstracts Zustand store access from UI components.
 */
export function useBalance() {
  const balance = useBalanceStore((state) => state.balance);
  const setBalance = useBalanceStore((state) => state.setBalance);
  const deductBalance = useBalanceStore((state) => state.deductBalance);
  const addBalance = useBalanceStore((state) => state.addBalance);

  const formattedBalance = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(balance);

  return { balance, formattedBalance, setBalance, deductBalance, addBalance };
}
