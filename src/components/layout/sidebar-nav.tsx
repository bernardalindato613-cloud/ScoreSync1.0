
"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Calendar, 
  Trophy, 
  ShieldCheck, 
  Leaf, 
  LogOut, 
  ChevronRight,
  UserCircle,
  LogIn,
  Search
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useMockStore } from '@/hooks/use-mock-store';
import { Button } from '@/components/ui/button';

export function SidebarNav() {
  const pathname = usePathname();
  const { currentUser, logout, login } = useMockStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const routes = [
    {
      label: 'Dashboard',
      icon: LayoutDashboard,
      href: '/',
      active: pathname === '/',
    },
    {
      label: 'Events',
      icon: Calendar,
      href: '/events',
      active: pathname === '/events' || pathname.startsWith('/events/'),
    },
    {
      label: 'Tabulation',
      icon: Trophy,
      href: '/results',
      active: pathname === '/results',
    },
    {
      label: 'Sustainability',
      icon: Leaf,
      href: '/sustainability',
      active: pathname === '/sustainability',
    },
    {
      label: 'Blockchain',
      icon: ShieldCheck,
      href: '/blockchain',
      active: pathname === '/blockchain',
    },
  ];

  if (!mounted) return null;

  return (
    <div className="flex flex-col h-full bg-card border-r border-border w-64 fixed left-0 top-0 z-40">
      <div className="p-8">
        <div className="flex items-center gap-3 mb-12">
          <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center glow-primary">
            <ShieldCheck className="text-white w-7 h-7" />
          </div>
          <span className="text-2xl font-headline font-bold tracking-tighter text-white">CloudTab</span>
        </div>

        <nav className="space-y-2">
          {routes.map((route) => (
            <Link
              key={route.href}
              href={route.href}
              className={cn(
                "group flex items-center justify-between px-4 py-3 text-sm font-bold rounded-xl transition-all duration-300",
                route.active 
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20 translate-x-1" 
                  : "text-muted-foreground hover:text-white hover:bg-secondary hover:translate-x-1"
              )}
            >
              <div className="flex items-center gap-4">
                <route.icon className={cn("w-5 h-5 transition-transform group-hover:scale-110", route.active ? "text-white" : "text-primary")} />
                {route.label}
              </div>
              {route.active && <ChevronRight className="w-4 h-4" />}
            </Link>
          ))}
        </nav>
      </div>

      <div className="mt-auto p-8 space-y-4">
        {currentUser ? (
          <div className="space-y-4 animate-in slide-in-from-bottom-2 duration-300">
            <div className="flex items-center gap-4 p-4 rounded-2xl bg-secondary/50 border border-white/5">
              <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center border-2 border-primary/20 shadow-inner">
                <UserCircle className="w-7 h-7 text-primary" />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-sm font-bold truncate text-white">{currentUser.name}</span>
                <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-black">
                  {currentUser.role}
                </span>
              </div>
            </div>
            
            <Button 
              variant="outline" 
              className="w-full justify-start gap-4 h-12 rounded-xl border-white/10 hover:bg-destructive/10 hover:text-destructive hover:border-destructive/20 transition-all font-bold group"
              onClick={logout}
            >
              <LogOut className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              Sign Out
            </Button>
          </div>
        ) : (
          <Button 
            className="w-full justify-center gap-4 bg-primary hover:bg-primary/90 text-white font-bold h-12 rounded-xl shadow-lg shadow-primary/20"
            onClick={() => login('admin')}
          >
            <LogIn className="w-5 h-5" />
            Quick Access
          </Button>
        )}
      </div>
    </div>
  );
}
