import { Header } from '@/features/dashboard/Header';
import { BalanceCard } from '@/features/dashboard/BalanceCard';
import { TransactionsList } from '@/features/dashboard/TransactionsList';

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-background flex flex-col pt-16 mt-[-4rem]">
      <Header />
      <main className="flex-1 w-full max-w-[1200px] mx-auto px-4 sm:px-6 py-8 animate-fade-up">
        <div className="max-w-3xl mx-auto">
          <BalanceCard />
          <TransactionsList />
        </div>
      </main>
    </div>
  );
}
