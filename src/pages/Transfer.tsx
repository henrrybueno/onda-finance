import { Header } from '@/features/dashboard/Header';
import { TransferForm } from '@/features/transfer/TransferForm';
import { ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Transfer() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background flex flex-col pt-16 mt-[-4rem]">
      <Header />
      <main className="flex-1 w-full max-w-[1200px] mx-auto px-4 sm:px-6 py-8 animate-fade-up">
        <div className="max-w-2xl mx-auto">
          <nav className="flex items-center gap-2 mb-8 text-sm font-medium text-text-muted">
            <button 
              onClick={() => navigate('/dashboard')} 
              className="hover:text-text-primary transition-colors flex items-center gap-1"
            >
              Dashboard
            </button>
            <ChevronRight size={14} />
            <span className="text-text-primary">Nova Transferência</span>
          </nav>

          <div className="mb-10">
            <h1 className="text-3xl font-bold tracking-tight text-text-primary mb-2">Enviar dinheiro</h1>
            <p className="text-text-secondary">Selecione o destinatário e o valor da sua transferência.</p>
          </div>

          <TransferForm />
        </div>
      </main>
    </div>
  );
}
