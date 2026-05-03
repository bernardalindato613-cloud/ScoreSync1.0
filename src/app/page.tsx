
"use client";

import { useState, useEffect } from 'react';
import { SidebarNav } from '@/components/layout/sidebar-nav';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useMockStore } from '@/hooks/use-mock-store';
import { 
  Calendar, 
  Trophy, 
  ShieldCheck, 
  Activity, 
  Users,
  ArrowUpRight,
  Leaf,
  LogIn,
  LayoutDashboard
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export default function DashboardPage() {
  const { events, results, scores, currentUser, login } = useMockStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  if (!currentUser) {
    return (
      <div className="flex min-h-screen bg-background items-center justify-center p-4">
        <Card className="max-w-md w-full border-border bg-card shadow-2xl">
          <CardHeader className="text-center">
            <div className="mx-auto w-16 h-16 rounded-2xl bg-primary flex items-center justify-center glow-primary mb-4">
              <ShieldCheck className="text-white w-10 h-10" />
            </div>
            <CardTitle className="text-3xl font-headline font-bold text-white">CloudTab</CardTitle>
            <CardDescription className="text-lg">Sustainable Event Management & Tabulation</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 pt-4">
            <p className="text-center text-muted-foreground mb-8">
              Welcome back. Please select a role to access the municipal competition dashboard.
            </p>
            <div className="grid grid-cols-1 gap-3">
              <Button onClick={() => login('admin')} className="h-12 bg-primary hover:bg-primary/90 gap-2 font-bold">
                <ShieldCheck className="w-5 h-5" />
                Login as Administrator
              </Button>
              <Button onClick={() => login('organizer')} variant="outline" className="h-12 border-white/10 gap-2">
                <Users className="w-5 h-5" />
                Login as Organizer
              </Button>
              <Button onClick={() => login('judge')} variant="outline" className="h-12 border-white/10 gap-2">
                <Trophy className="w-5 h-5" />
                Login as Judge
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const stats = [
    { label: 'Active Events', value: events.length, icon: Calendar, color: 'text-primary' },
    { label: 'Total Judges', value: '12', icon: Users, color: 'text-accent' },
    { label: 'Verified Results', value: results.filter(r => r.onChainHash).length, icon: ShieldCheck, color: 'text-green-400' },
    { label: 'Score Entries', value: scores.length, icon: Activity, color: 'text-blue-400' },
  ];

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <SidebarNav />
      
      <main className="flex-1 ml-64 p-8">
        <header className="mb-10">
          <h1 className="text-4xl font-headline font-bold text-white mb-2 tracking-tight">
            Dashboard
          </h1>
          <p className="text-muted-foreground text-lg">
            Monitor real-time event status and system integrity.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {stats.map((stat) => (
            <Card key={stat.label} className="border-border bg-card shadow-lg hover:border-primary/50 transition-all overflow-hidden group">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={stat.color}>
                    <stat.icon className="w-8 h-8 opacity-80 group-hover:scale-110 transition-transform" />
                  </div>
                  <Badge variant="secondary" className="bg-secondary text-xs">Real-time</Badge>
                </div>
                <div>
                  <h3 className="text-muted-foreground text-sm font-medium mb-1 uppercase tracking-wider">{stat.label}</h3>
                  <div className="text-3xl font-bold font-headline">{stat.value}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <Card className="border-border bg-card">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="text-xl">Upcoming Municipal Competitions</CardTitle>
                  <CardDescription>Scheduled events requiring tabulation</CardDescription>
                </div>
                <Button asChild variant="link" className="text-primary hover:text-accent p-0">
                  <Link href="/events">View all events <ArrowUpRight className="ml-1 w-4 h-4" /></Link>
                </Button>
              </CardHeader>
              <CardContent className="p-0 border-t">
                {events.map((event, idx) => (
                  <div key={event.id} className={cn(
                    "p-6 flex items-center justify-between transition-colors hover:bg-secondary/20",
                    idx !== events.length - 1 && "border-b"
                  )}>
                    <div className="flex gap-4 items-center">
                      <div className="w-12 h-12 rounded-lg bg-secondary flex flex-col items-center justify-center border border-white/5">
                        <span className="text-xs font-bold text-primary leading-none">{event.date.split('-')[1]}</span>
                        <span className="text-lg font-bold leading-none">{event.date.split('-')[2]}</span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-white">{event.name}</h4>
                        <div className="flex gap-2 items-center text-xs text-muted-foreground mt-1">
                          <Badge variant="outline" className="text-[10px] h-4 border-primary/30 text-primary">{event.category}</Badge>
                          <span>•</span>
                          <span>{event.location}</span>
                        </div>
                      </div>
                    </div>
                    <Button asChild size="sm" className="bg-primary hover:bg-primary/80">
                      <Link href={`/events/${event.id}`}>Manage</Link>
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle>System Activity</CardTitle>
                <CardDescription>Recent actions recorded on the platform</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {scores.slice(0, 4).map((score, i) => (
                    <div key={i} className="flex gap-4 items-start">
                      <div className="mt-1 w-2 h-2 rounded-full bg-accent glow-accent" />
                      <div className="flex-1">
                        <p className="text-sm text-foreground">
                          Judge <span className="text-primary font-bold">{score.judgeName || 'Anonymous'}</span> submitted a score of <span className="font-headline font-bold">{score.score}</span> for {events.find(e => e.id === score.eventId)?.name}.
                        </p>
                        <span className="text-xs text-muted-foreground">
                          {new Date(score.createdAt).toLocaleTimeString()}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-8">
            <Card className="border-border bg-card overflow-hidden">
              <div className="h-2 bg-accent glow-accent" />
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Leaf className="w-5 h-5 text-accent" />
                  Sustainability Corner
                </CardTitle>
                <CardDescription>Environmental impact of your competitions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="p-4 rounded-xl bg-accent/5 border border-accent/20 mb-6 text-center">
                  <div className="text-4xl font-headline font-bold text-accent mb-1">82%</div>
                  <div className="text-sm font-medium text-accent">Eco-Efficiency Score</div>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Most events are now 100% paperless through automated tabulation. Suggested improvement: Reduce attendee travel footprint by offering hybrid participation.
                </p>
                <Button className="w-full mt-6 bg-accent hover:bg-accent/80 text-accent-foreground font-bold" asChild>
                  <Link href="/sustainability">Generate Report</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-primary">
                  <ShieldCheck className="w-5 h-5" />
                  Blockchain Status
                </CardTitle>
                <CardDescription>Audit trail health</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">Network</span>
                    <span className="font-mono text-xs text-primary">Ethereum Sepolia</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">Smart Contract</span>
                    <span className="font-mono text-xs text-white truncate max-w-[120px]">0x71C...435a</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">Last Audit</span>
                    <span className="text-xs text-white">2 hours ago</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
