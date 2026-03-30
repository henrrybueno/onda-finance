import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface BalanceState {
  balance: number;
  setBalance: (amount: number) => void;
  deductBalance: (amount: number) => void;
  addBalance: (amount: number) => void;
}

export const useBalanceStore = create<BalanceState>()(
  persist(
    (set) => ({
      balance: 12540.00, // Initial mocked balance
      setBalance: (amount) => set({ balance: amount }),
      deductBalance: (amount) => set((state) => ({ balance: state.balance - amount })),
      addBalance: (amount) => set((state) => ({ balance: state.balance + amount })),
    }),
    {
      name: 'balance-storage',
    }
  )
);
