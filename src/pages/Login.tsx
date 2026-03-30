import { LoginForm } from '@/features/auth/LoginForm';
import { Globe, ShieldCheck, Zap } from 'lucide-react';

export default function Login() {
  return (
    <div className="flex min-h-screen bg-background">
      {/* Left Panel - Branding (Desktop only) */}
      <div className="hidden lg:flex lg:w-[40%] relative overflow-hidden bg-brand-gradient flex-col justify-between p-12 overflow-y-auto">
        {/* Decorative elements */}
        <div className="absolute inset-0 opacity-10" style={{ 
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '32px 32px'
        }} />
        
        <div className="relative z-10 animate-fade-up">
          <div className="flex items-center gap-2 mb-12">
            <div className="w-10 h-10 bg-white rounded-md flex items-center justify-center">
               <Zap className="text-brand-primary fill-brand-primary" size={24} />
            </div>
            <span className="text-2xl font-bold text-white tracking-tight">Onda Finance</span>
          </div>

          <h2 className="text-4xl font-bold text-white leading-tight mb-6">
            Pagamentos globais <br /> sem fronteiras
          </h2>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center mt-1">
                <Zap size={14} className="text-white" />
              </div>
              <div>
                <h4 className="text-white font-semibold">Transferências em segundos</h4>
                <p className="text-white/60 text-sm">Velocidade global para suas operações financeiras.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center mt-1">
                <Globe size={14} className="text-white" />
              </div>
              <div>
                <h4 className="text-white font-semibold">Suporte a Multi-moedas</h4>
                <p className="text-white/60 text-sm">Cripto e moedas fiduciárias em um só lugar.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center mt-1">
                <ShieldCheck size={14} className="text-white" />
              </div>
              <div>
                <h4 className="text-white font-semibold">Segurança nível bancário</h4>
                <p className="text-white/60 text-sm">Sua conta protegida pelos mais altos padrões.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 mt-auto opacity-50 flex items-center gap-2 text-xs text-white">
          <ShieldCheck size={14} />
          <span>Plataforma Auditada e Segura</span>
        </div>
      </div>

      {/* Right Panel - Form */}
      <div className="flex-1 flex flex-col items-center justify-center p-6 sm:p-12 animate-fade-up" style={{ animationDelay: '100ms' }}>
        {/* Mobile Logo */}
        <div className="lg:hidden flex items-center gap-2 mb-12">
          <div className="w-10 h-10 bg-brand-gradient rounded-md flex items-center justify-center">
             <Zap className="text-white fill-white" size={24} />
          </div>
          <span className="text-2xl font-bold text-text-primary tracking-tight">Onda Finance</span>
        </div>

        <div className="w-full max-w-[420px]">
          <div className="mb-10 text-left">
            <h1 className="text-3xl font-bold text-text-primary mb-2">Bem-vindo de volta</h1>
            <p className="text-text-secondary">Acesse sua conta Onda Finance</p>
          </div>
          
          <LoginForm />

          <div className="mt-8 pt-8 border-t border-white/5 text-center">
            <p className="text-xs text-text-muted mb-4">Esqueceu sua senha? <span className="text-brand-primary cursor-pointer hover:underline">Recuperar</span></p>
            
            <div className="bg-surface/50 border border-white/5 rounded-xs p-3 inline-flex flex-col items-center gap-1">
               <span className="text-[10px] uppercase tracking-widest text-text-muted font-bold">Demo Access</span>
               <code className="text-xs text-text-secondary">henrry@onda.finance / 123456</code>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
