import { Header } from '@/features/dashboard/Header';
import { TransactionsList } from '@/features/dashboard/TransactionsList';
import { ChevronRight, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Input } from '@/components/ui/input';

export default function History() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background flex flex-col pt-16 mt-[-4rem]">
      <Header />
      <main className="flex-1 w-full max-w-[1200px] mx-auto px-4 sm:px-6 py-8 animate-fade-up">
        <div className="max-w-3xl mx-auto">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 mb-8 text-sm font-medium text-text-muted">
            <button 
              onClick={() => navigate('/dashboard')} 
              className="hover:text-text-primary transition-colors flex items-center gap-1"
            >
              Dashboard
            </button>
            <ChevronRight size={14} />
            <span className="text-text-primary">Extrato Detalhado</span>
          </nav>

          <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div className="space-y-1">
              <h1 className="text-3xl font-bold tracking-tight text-text-primary">Seu extrato</h1>
              <p className="text-text-secondary">Acompanhe todas as suas movimentações financeiras.</p>
            </div>
            
            <div className="w-full sm:w-72">
              <Input 
                placeholder="Buscar transação..." 
                icon={<Search size={18} />}
                className="bg-surface/50 border-white/5"
              />
            </div>
          </div>

          <TransactionsList />
        </div>
      </main>
    </div>
  );
}
