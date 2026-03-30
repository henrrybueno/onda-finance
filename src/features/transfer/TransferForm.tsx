import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from 'react-router-dom';
import { useBalance } from '@/hooks/useBalance';
import { useAddTransaction } from '@/hooks/useTransactions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Card } from '@/components/ui/card';
import { User, Key, Wallet, ArrowRight, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';

function buildSchema(balance: number) {
  return z.object({
    recipient: z.string().min(3, 'Nome deve ter no mínimo 3 caracteres.'),
    keyOrAccount: z.string().min(1, 'A chave PIX ou conta é obrigatória.'),
    amount: z
      .number({ message: 'O valor mínimo é R$ 1,00.' })
      .min(1, 'O valor mínimo é R$ 1,00.')
      .max(balance, 'Saldo insuficiente.'),
    description: z.string().optional(),
  });
}

type TransferFormValues = z.infer<ReturnType<typeof buildSchema>>;

export function TransferForm() {
  const { balance, formattedBalance, deductBalance } = useBalance();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [step, setStep] = useState(1); // 1: Recipient, 2: Amount, 3: Confirm

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    trigger,
    formState: { errors },
  } = useForm<TransferFormValues>({
    resolver: zodResolver(buildSchema(balance)),
    mode: 'onChange',
  });

  const values = watch();
  const [displayAmount, setDisplayAmount] = useState('');

  const formatCurrency = (value: string) => {
    const digits = value.replace(/\D/g, '');
    const numberValue = Number(digits) / 100;
    
    if (isNaN(numberValue) || numberValue === 0) return '';
    
    return new Intl.NumberFormat('pt-BR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(numberValue);
  };

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value.replace(/\D/g, '');
    const formatted = formatCurrency(rawValue);
    setDisplayAmount(formatted);
    
    const numericValue = Number(rawValue) / 100;
    setValue('amount', numericValue, { shouldValidate: true });
  };

  const mutation = useAddTransaction(
    (newTx) => {
      deductBalance(Math.abs(newTx.amount));
      toast({
        title: 'Transferência concluída',
        description: 'O valor já foi enviado!',
        variant: 'success',
      });
      navigate('/dashboard');
    }
  );

  const nextStep = async () => {
    let fieldsToValidate: (keyof TransferFormValues)[] = [];
    if (step === 1) fieldsToValidate = ['recipient', 'keyOrAccount'];
    if (step === 2) fieldsToValidate = ['amount'];

    const isStepValid = await trigger(fieldsToValidate);
    if (isStepValid) setStep(step + 1);
  };

  const onSubmit = (data: TransferFormValues) => {
    mutation.mutate({
      type: 'pix',
      amount: -data.amount,
      description: data.description || `Para: ${data.recipient}`,
    });
  };

  const handlePercentage = (p: number) => {
    const amount = (balance * p) / 100;
    const formatted = new Intl.NumberFormat('pt-BR', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(amount);
    
    setDisplayAmount(formatted);
    setValue('amount', Number(amount.toFixed(2)), { shouldValidate: true });
  };

  return (
    <div className="space-y-8">
      {/* ... existing code for step indicator ... */}
      <div className="flex items-center justify-between px-4 relative">
        <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white/5 -z-10" />
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex flex-col items-center gap-2 bg-background px-2">
            <div className={cn(
              "w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border transition-all duration-300",
              step === s ? "bg-brand-primary border-transparent text-white shadow-glow scale-110" : 
              step > s ? "bg-success border-transparent text-white" : "bg-surface border-white/10 text-text-muted"
            )}>
              {step > s ? <CheckCircle2 size={16} /> : s}
            </div>
            <span className={cn(
              "text-[10px] uppercase tracking-widest font-bold",
              step === s ? "text-brand-primary" : "text-text-muted"
            )}>
              {s === 1 ? 'Destinatário' : s === 2 ? 'Valor' : 'Confirmar'}
            </span>
          </div>
        ))}
      </div>

      <Card className="p-6 sm:p-8 overflow-hidden relative">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          {step === 1 && (
            <div className="space-y-6 animate-fade-up">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-text-secondary ml-1">Quem vai receber?</label>
                <Input
                  placeholder="Nome completo"
                  icon={<User size={18} />}
                  error={errors.recipient?.message}
                  {...register('recipient')}
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-text-secondary ml-1">Chave Pix ou Conta</label>
                <Input
                  placeholder="E-mail, CPF ou Telefone"
                  icon={<Key size={18} />}
                  error={errors.keyOrAccount?.message}
                  {...register('keyOrAccount')}
                />
              </div>
              <Button type="button" className="w-full h-12 gap-2" onClick={nextStep}>
                Continuar <ArrowRight size={18} />
              </Button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-8 animate-fade-up">
              <div className="text-center space-y-4">
                <label className="text-xs font-bold uppercase tracking-widest text-text-secondary">Qual o valor?</label>
                <div className="relative flex flex-col items-center">
                   <div className="flex items-center text-5xl font-bold text-text-primary tabular-nums">
                      <span className="text-brand-primary mr-2">R$</span>
                      <input 
                        type="text"
                        inputMode="numeric"
                        placeholder="0,00"
                        className="bg-transparent border-none focus:outline-none w-full max-w-[280px] text-center"
                        value={displayAmount}
                        onChange={handleAmountChange}
                        autoFocus
                      />
                   </div>
                   {errors.amount && <p className="text-xs text-danger mt-2 animate-shake">{errors.amount.message}</p>}
                </div>
                
                <div className="flex flex-col items-center gap-4">
                  <div className="flex gap-2">
                    {[25, 50, 75, 100].map(p => (
                      <button 
                        key={p}
                        type="button"
                        onClick={() => handlePercentage(p)}
                        className="px-3 py-1 rounded-sm border border-white/5 bg-white/5 text-[10px] font-bold text-text-secondary hover:text-text-primary hover:border-white/20 transition-all"
                      >
                        {p === 100 ? 'TUDO' : `${p}%`}
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-xs border border-white/5">
                    <Wallet size={14} className="text-brand-primary" />
                    <span className="text-xs font-medium text-text-muted">
                        Disponível: <span className="text-text-primary">{formattedBalance}</span>
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-text-secondary ml-1">Descrição (opcional)</label>
                <Input
                  placeholder="O que é esse pagamento?"
                  {...register('description')}
                />
              </div>

              <div className="flex gap-3">
                 <Button type="button" variant="ghost" className="flex-1" onClick={() => setStep(1)}>Voltar</Button>
                 <Button type="button" className="flex-[2] gap-2 h-12" onClick={nextStep}>Continuar <ArrowRight size={18} /></Button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-8 animate-fade-up">
               <div className="bg-white/5 rounded-md p-6 border border-white/5 space-y-4">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-brand-primary mb-4">Resumo da operação</h4>
                  
                  <div className="flex justify-between items-center py-3 border-b border-white/5">
                    <span className="text-sm text-text-secondary">Para</span>
                    <span className="text-sm font-bold text-text-primary">{values.recipient}</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-white/5">
                    <span className="text-sm text-text-secondary">Chave</span>
                    <span className="text-sm font-medium text-text-primary">{values.keyOrAccount}</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-white/5">
                    <span className="text-sm text-text-secondary">Taxa</span>
                    <span className="text-sm font-bold text-success tabular-nums">Grátis (R$ 0,00)</span>
                  </div>
                  <div className="flex justify-between items-center pt-4">
                    <span className="text-base font-bold text-text-primary">Total a enviar</span>
                    <span className="text-2xl font-bold text-brand-primary tabular-nums">
                       {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(values.amount)}
                    </span>
                  </div>
               </div>

               <div className="flex gap-3">
                 <Button type="button" variant="ghost" className="flex-1" onClick={() => setStep(2)} disabled={mutation.isPending}>Voltar</Button>
                 <Button type="submit" className="flex-[2] h-12" isLoading={mutation.isPending}>Enviar agora</Button>
              </div>
            </div>
          )}
        </form>
      </Card>
    </div>
  );
}
