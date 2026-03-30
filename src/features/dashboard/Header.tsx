import { useAuthStore } from '@/store/authStore';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { LogOut, Zap } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';

export function Header() {
  const { user, logout } = useAuthStore();
  const location = useLocation();
  const initials = user?.name ? user.name.slice(0, 2).toUpperCase() : 'US';

  const navItems = [
    { label: 'Dashboard', path: '/dashboard' },
    { label: 'Transferir', path: '/transfer' },
    { label: 'Histórico', path: '/history' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-surface/80 backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-8">
          <Link to="/dashboard" className="flex items-center gap-2 group transition-transform active:scale-95">
            <div className="w-8 h-8 bg-brand-gradient rounded-sm flex items-center justify-center shadow-glow">
               <Zap className="text-white fill-white" size={18} />
            </div>
            <span className="font-bold text-lg text-text-primary hidden md:inline-block">Onda Finance</span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "px-4 py-2 text-sm font-medium rounded-sm transition-colors",
                  location.pathname === item.path 
                    ? "bg-white/5 text-brand-primary" 
                    : "text-text-secondary hover:text-text-primary hover:bg-white/5"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        
        <div className="flex items-center gap-2 sm:gap-4">
          <div className="h-8 w-[1px] bg-white/5 mx-1 hidden sm:block" />

          <div className="flex items-center gap-3 pl-1">
            <div className="hidden sm:flex flex-col items-end text-sm">
              <span className="font-semibold text-text-primary leading-tight">{user?.name}</span>
              <span className="text-[10px] uppercase tracking-widest text-text-muted font-bold">Conta Digital</span>
            </div>
            <div className="relative group cursor-pointer">
              <Avatar className="h-9 w-9 border-2 border-transparent group-hover:border-brand-primary transition-all">
                <AvatarImage src={user?.avatarUrl} alt={user?.name} />
                <AvatarFallback className="bg-brand-gradient text-white font-bold text-xs">{initials}</AvatarFallback>
              </Avatar>
            </div>
            <Button variant="ghost" size="icon" className="text-text-muted hover:text-danger transition-colors" onClick={() => logout()}>
              <LogOut size={18} />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
