import { useState } from 'react';
import type { TransactionType } from '@/types';
import { useTransactions } from '@/hooks/useTransactions';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { 
  ArrowDownRight, 
  ArrowUpRight, 
  ArrowLeftRight, 
  Globe, 
  Clock, 
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Link, useLocation } from 'react-router-dom';

const TYPE_FILTERS: { label: string; value: TransactionType | 'all' }[] = [
  { label: 'Todas', value: 'all' },
  { label: 'Pix', value: 'pix' },
  { label: 'TED', value: 'ted' },
  { label: 'Internacional', value: 'transferência internacional' },
  { label: 'Recebimentos', value: 'recebimento' },
];

function getCategoryStyles(type: TransactionType) {
  switch (type) {
    case 'pix':
      return { icon: ArrowLeftRight, color: 'text-brand-primary', bg: 'bg-brand-primary/10' };
    case 'transferência internacional':
      return { icon: Globe, color: 'text-violet-400', bg: 'bg-violet-400/10' };
    case 'ted':
      return { icon: ArrowUpRight, color: 'text-indigo-400', bg: 'bg-indigo-400/10' };
    case 'recebimento':
      return { icon: ArrowDownRight, color: 'text-success', bg: 'bg-success/10' };
  }
}

export function TransactionsList() {
  const [filter, setFilter] = useState<TransactionType | 'all'>('all');
  const { transactions, isLoading, isError } = useTransactions();
  const location = useLocation();

  const isHistoryPage = location.pathname === '/history';

  const filtered = transactions?.filter(
    (t) => filter === 'all' || t.type === filter
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold text-text-primary">Histórico</h3>
        {!isHistoryPage && (
          <Link 
            to="/history" 
            className="text-sm font-medium text-brand-primary hover:underline transition-all active:scale-95"
          >
            Ver tudo
          </Link>
        )}
      </div>

      {/* Filters */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none no-scrollbar">
        {TYPE_FILTERS.map((f) => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={cn(
              "px-4 py-2 text-xs font-semibold whitespace-nowrap rounded-sm transition-all duration-200 border",
              filter === f.value
                ? "bg-brand-gradient text-white border-transparent shadow-button"
                : "bg-surface text-text-secondary border-white/5 hover:border-white/20 hover:text-text-primary"
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      <Card className="divide-y divide-white/5 overflow-hidden">
        {isLoading ? (
          <div className="p-4 space-y-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Skeleton className="h-10 w-10 rounded-full" />
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-32" />
                    <Skeleton className="h-3 w-20" />
                  </div>
                </div>
                <Skeleton className="h-4 w-16" />
              </div>
            ))}
          </div>
        ) : isError ? (
          <div className="p-12 text-center flex flex-col items-center gap-3">
            <AlertCircle className="text-danger" size={32} />
            <p className="text-text-secondary">Ocorreu um erro ao carregar as transações.</p>
          </div>
        ) : filtered?.length === 0 ? (
          <div className="p-12 text-center flex flex-col items-center gap-3">
             <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-text-muted">
                <Clock size={24} />
             </div>
             <p className="text-text-secondary">Nenhuma transação encontrada para este filtro.</p>
          </div>
        ) : (
          <div className="flex flex-col">
            {filtered?.map((tx) => {
              const isPositive = tx.amount > 0;
              const styles = getCategoryStyles(tx.type);
              const Icon = styles.icon;

              const formattedDate = new Intl.DateTimeFormat('pt-BR', {
                day: '2-digit',
                month: 'short',
                hour: '2-digit',
                minute: '2-digit',
              }).format(new Date(tx.date));

              const formattedAmount = new Intl.NumberFormat('pt-BR', {
                style: 'currency',
                currency: 'BRL',
              }).format(Math.abs(tx.amount));

              return (
                <div
                  key={tx.id}
                  className="flex items-center justify-between p-4 hover:bg-white/5 transition-all duration-150 group cursor-pointer"
                >
                  <div className="flex items-center gap-4">
                    <div className={cn(
                      "flex h-10 w-10 items-center justify-center rounded-full transition-transform group-hover:scale-110",
                      styles.bg,
                      styles.color
                    )}>
                      <Icon size={18} />
                    </div>
                    <div className="flex flex-col">
                      <span className="font-bold text-sm text-text-primary mb-0.5">
                        {tx.description}
                      </span>
                      <span className="text-[10px] text-text-muted uppercase font-bold tracking-wider flex items-center gap-1">
                        {formattedDate} • {tx.type}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-2">
                    <span className={cn(
                      "font-bold text-sm tabular-nums",
                      isPositive ? "text-success" : "text-danger"
                    )}>
                      {isPositive ? '+' : '-'} {formattedAmount}
                    </span>
                    
                    <Badge status={tx.status === 'concluída' ? 'success' : 'pending'} className="gap-1">
                      {tx.status === 'concluída' ? (
                        <CheckCircle2 size={10} />
                      ) : (
                        <Clock size={10} />
                      )}
                      <span className="capitalize">{tx.status}</span>
                    </Badge>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </Card>
    </div>
  );
}
