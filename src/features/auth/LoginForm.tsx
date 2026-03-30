import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useAuthStore } from '@/store/authStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';

const loginSchema = z.object({
  email: z.string().email('E-mail inválido.').min(1, 'E-mail é obrigatório.'),
  password: z.string().min(6, 'A senha deve ter no mínimo 6 caracteres.'),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const login = useAuthStore((state) => state.login);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormValues) => {
    setIsLoading(true);

    // Mock API call delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const mockToken = btoa(JSON.stringify({ id: '1', role: 'user' }));
    const emailPrefix = data.email.split('@')[0];
    const friendlyName = emailPrefix.charAt(0).toUpperCase() + emailPrefix.slice(1);

    const user = {
      id: String(Date.now()),
      name: friendlyName || 'Usuário',
      email: data.email,
    };
    
    login(user, mockToken);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="space-y-2">
        <label htmlFor="email" className="text-xs font-bold uppercase tracking-widest text-text-secondary ml-1">
          E-mail <span className="text-danger">*</span>
        </label>
        <Input
          id="email"
          placeholder="exemplo@onda.finance"
          type="email"
          autoComplete="email"
          disabled={isLoading}
          icon={<Mail size={18} />}
          error={errors.email?.message}
          {...register('email')}
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="password" className="text-xs font-bold uppercase tracking-widest text-text-secondary ml-1">
          Senha <span className="text-danger">*</span>
        </label>
        <Input
          id="password"
          type={showPassword ? 'text' : 'password'}
          disabled={isLoading}
          icon={<Lock size={18} />}
          placeholder="••••••••"
          rightIcon={
            showPassword ? (
              <EyeOff size={18} onClick={() => setShowPassword(false)} />
            ) : (
              <Eye size={18} onClick={() => setShowPassword(true)} />
            )
          }
          error={errors.password?.message}
          {...register('password')}
        />
      </div>

      <Button 
        type="submit" 
        size="xl" 
        isLoading={isLoading}
      >
        Entrar na conta
      </Button>
    </form>
  );
}
