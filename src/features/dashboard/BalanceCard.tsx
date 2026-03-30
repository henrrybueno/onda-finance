import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBalance } from '@/hooks/useBalance';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Eye, EyeOff, SendHorizontal, TrendingUp, TrendingDown, ArrowRightLeft } from 'lucide-react';
import { cn } from '@/lib/utils';

export function BalanceCard() {
  const { formattedBalance } = useBalance();
  const [isVisible, setIsVisible] = useState(true);
  const navigate = useNavigate();

  return (
    <Card elevation="hero" className="w-full mb-8 p-6 sm:p-8 relative overflow-hidden group">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-[0.05] transition-opacity pointer-events-none">
        <SendHorizontal size={180} />
      </div>

      <div className="relative z-10">
        <div className="flex flex-col gap-1 mb-8">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-widest text-brand-primary font-bold">Saldo disponível</span>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-text-muted hover:text-text-primary hover:bg-white/5 rounded-full"
              onClick={() => setIsVisible(!isVisible)}
            >
              {isVisible ? <EyeOff size={16} /> : <Eye size={16} />}
            </Button>
          </div>
          <div className="flex items-baseline gap-2">
             <h2 className={cn(
               "text-4xl sm:text-5xl font-bold tabular-nums transition-all duration-300",
               !isVisible && "blur-md select-none opacity-50"
             )}>
               {isVisible ? formattedBalance : 'R$ 00.000,00'}
             </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-success/10 flex items-center justify-center">
              <TrendingUp size={14} className="text-success" />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] uppercase text-text-muted font-bold tracking-wider">Entradas</span>
              <span className="text-sm font-semibold text-success tabular-nums">+ R$ 4.250,00</span>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-danger/10 flex items-center justify-center">
              <TrendingDown size={14} className="text-danger" />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] uppercase text-text-muted font-bold tracking-wider">Saídas</span>
              <span className="text-sm font-semibold text-danger tabular-nums">- R$ 1.120,40</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-brand-primary/10 flex items-center justify-center">
              <ArrowRightLeft size={14} className="text-brand-primary" />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] uppercase text-text-muted font-bold tracking-wider">Transações</span>
              <span className="text-sm font-semibold text-text-primary tabular-nums">24 este mês</span>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row gap-3">
           <Button onClick={() => navigate('/transfer')} className="flex-1 gap-2" size="lg">
             <SendHorizontal size={18} />
             Nova Transferência
           </Button>
           <Button variant="outline" className="flex-1 gap-2" size="lg">
             Depositar
           </Button>
        </div>
      </div>
    </Card>
  );
}
