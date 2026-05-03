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
  LogIn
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

  return (
    <div className="flex flex-col h-full bg-card border-r border-border w-64 fixed left-0 top-0 z-40">
      <div className="p-6">
        <div className="flex items-center gap-2 mb-8">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center glow-primary">
            <ShieldCheck className="text-white w-6 h-6" />
          </div>
          <span className="text-xl font-headline font-bold tracking-tight text-white">CloudTab</span>
        </div>

        <nav className="space-y-1">
          {routes.map((route) => (
            <Link
              key={route.href}
              href={route.href}
              className={cn(
                "group flex items-center justify-between px-3 py-2.5 text-sm font-medium rounded-lg transition-all duration-200",
                route.active 
                  ? "bg-primary text-primary-foreground" 
                  : "text-muted-foreground hover:text-white hover:bg-secondary"
              )}
            >
              <div className="flex items-center gap-3">
                <route.icon className={cn("w-5 h-5", route.active ? "text-white" : "text-primary")} />
                {route.label}
              </div>
              {route.active && <ChevronRight className="w-4 h-4" />}
            </Link>
          ))}
        </nav>
      </div>

      <div className="mt-auto p-6 space-y-4">
        {mounted && currentUser ? (
          <>
            <div className="flex items-center gap-3 p-3 rounded-xl bg-secondary/50 border border-white/5">
              <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center border border-primary/20">
                <UserCircle className="w-6 h-6 text-primary" />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-sm font-semibold truncate text-white">{currentUser.name}</span>
                <span className="text-xs text-muted-foreground uppercase tracking-wider font-bold">
                  {currentUser.role}
                </span>
              </div>
            </div>
            
            <Button 
              variant="outline" 
              className="w-full justify-start gap-3 border-white/10 hover:bg-destructive/10 hover:text-destructive hover:border-destructive/20 transition-all"
              onClick={logout}
            >
              <LogOut className="w-4 h-4" />
              Logout
            </Button>
          </>
        ) : (
          mounted && (
            <Button 
              className="w-full justify-start gap-3 bg-primary hover:bg-primary/90 text-white transition-all"
              onClick={() => login('admin')}
            >
              <LogIn className="w-4 h-4" />
              Login as Admin
            </Button>
          )
        )}
      </div>
    </div>
  );
}