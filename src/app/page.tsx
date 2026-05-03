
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
  LayoutDashboard,
  CheckCircle2,
  Clock,
  Plus,
  BarChart3,
  ExternalLink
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
              Welcome to the municipal competition dashboard. Please select your role to proceed.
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

  // Common stats for all (customized later)
  const commonStats = [
    { label: 'Active Events', value: events.length, icon: Calendar, color: 'text-primary' },
    { label: 'Verified Results', value: results.filter(r => r.onChainHash).length, icon: ShieldCheck, color: 'text-accent' },
  ];

  const renderAdminDashboard = () => (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[...commonStats, 
          { label: 'Total Judges', value: '12', icon: Users, color: 'text-blue-400' },
          { label: 'System Health', value: '99.9%', icon: Activity, color: 'text-green-400' }
        ].map((stat) => (
          <Card key={stat.label} className="border-border bg-card shadow-lg hover:border-primary/50 transition-all group">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={stat.color}><stat.icon className="w-8 h-8 group-hover:scale-110 transition-transform" /></div>
                <Badge variant="secondary" className="bg-secondary text-xs">Admin</Badge>
              </div>
              <h3 className="text-muted-foreground text-sm font-medium mb-1 uppercase tracking-wider">{stat.label}</h3>
              <div className="text-3xl font-bold font-headline">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 border-border bg-card">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>System Activity</CardTitle>
              <CardDescription>Recent cross-platform audit logs</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {scores.slice(0, 5).map((score, i) => (
              <div key={i} className="flex gap-4 items-start">
                <div className="mt-1 w-2 h-2 rounded-full bg-primary glow-primary" />
                <div className="flex-1">
                  <p className="text-sm text-foreground">
                    Judge <span className="text-primary font-bold">{score.judgeName}</span> submitted a score of <span className="font-bold">{score.score}</span>.
                  </p>
                  <span className="text-xs text-muted-foreground">{new Date(score.createdAt).toLocaleTimeString()}</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardHeader><CardTitle>Blockchain Health</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between text-sm"><span className="text-muted-foreground">Network</span><span className="text-primary">Sepolia</span></div>
            <div className="flex justify-between text-sm"><span className="text-muted-foreground">Sync State</span><span className="text-accent">Live</span></div>
            <Button variant="outline" className="w-full border-white/10 gap-2" asChild>
              <Link href="/blockchain"><ExternalLink className="w-4 h-4" /> View Audit Trail</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderOrganizerDashboard = () => (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'My Events', value: events.length, icon: Calendar, color: 'text-primary' },
          { label: 'Attendees', value: '165+', icon: Users, color: 'text-accent' },
          { label: 'Reports', value: '3', icon: BarChart3, color: 'text-blue-400' },
          { label: 'Eco-Score', value: '82', icon: Leaf, color: 'text-green-400' }
        ].map((stat) => (
          <Card key={stat.label} className="border-border bg-card shadow-lg hover:border-primary/50 transition-all group">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={stat.color}><stat.icon className="w-8 h-8 group-hover:scale-110 transition-transform" /></div>
                <Badge variant="secondary" className="bg-secondary text-xs">Organizer</Badge>
              </div>
              <h3 className="text-muted-foreground text-sm font-medium mb-1 uppercase tracking-wider">{stat.label}</h3>
              <div className="text-3xl font-bold font-headline">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="border-border bg-card">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Management</CardTitle>
            <Button className="bg-primary hover:bg-primary/80 gap-2"><Plus className="w-4 h-4" /> New Event</Button>
          </CardHeader>
          <CardContent className="p-0 border-t">
            {events.map((e, idx) => (
              <div key={e.id} className={cn("p-6 flex items-center justify-between", idx !== events.length - 1 && "border-b")}>
                <div>
                  <h4 className="font-bold text-white">{e.name}</h4>
                  <p className="text-xs text-muted-foreground">{e.category} • {e.location}</p>
                </div>
                <Button variant="ghost" size="sm" asChild><Link href={`/events/${e.id}`}>Details</Link></Button>
              </div>
            ))}
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardHeader><CardTitle>Sustainability</CardTitle></CardHeader>
          <CardContent className="flex flex-col items-center text-center py-8">
            <Leaf className="w-16 h-16 text-accent mb-4 animate-bounce" />
            <h3 className="text-2xl font-bold mb-2">Paperless Champion</h3>
            <p className="text-muted-foreground mb-6">Your events have saved approximately 4,200 sheets of paper this month.</p>
            <Button className="bg-accent text-accent-foreground font-bold" asChild><Link href="/sustainability">Analyze Impact</Link></Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderJudgeDashboard = () => (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Pending', value: '2', icon: Clock, color: 'text-yellow-400' },
          { label: 'Completed', value: scores.filter(s => s.judgeId === currentUser.uid).length, icon: CheckCircle2, color: 'text-green-400' },
          { label: 'Avg Score Given', value: '88.5', icon: Activity, color: 'text-primary' }
        ].map((stat) => (
          <Card key={stat.label} className="border-border bg-card shadow-lg hover:border-primary/50 transition-all group">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={stat.color}><stat.icon className="w-8 h-8 group-hover:scale-110 transition-transform" /></div>
                <Badge variant="secondary" className="bg-secondary text-xs">Judge</Badge>
              </div>
              <h3 className="text-muted-foreground text-sm font-medium mb-1 uppercase tracking-wider">{stat.label}</h3>
              <div className="text-3xl font-bold font-headline">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>
      <Card className="border-border bg-card">
        <CardHeader><CardTitle>Upcoming Assignments</CardTitle></CardHeader>
        <CardContent className="p-0 border-t">
          {events.map((e, idx) => (
            <div key={e.id} className={cn("p-6 flex items-center justify-between", idx !== events.length - 1 && "border-b")}>
              <div>
                <h4 className="font-bold text-white">{e.name}</h4>
                <div className="flex gap-2 items-center mt-1">
                  <Badge variant="outline" className="text-[10px]">{e.category}</Badge>
                  <span className="text-xs text-muted-foreground italic">Scheduled for: {new Date(e.date).toLocaleDateString()}</span>
                </div>
              </div>
              <Button className="bg-primary hover:bg-primary/80" asChild><Link href={`/events/${e.id}`}>Open Scoring Sheet</Link></Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <SidebarNav />
      <main className="flex-1 ml-64 p-8">
        <header className="mb-10">
          <h1 className="text-4xl font-headline font-bold text-white mb-2 tracking-tight">
            Welcome back, {currentUser.name}
          </h1>
          <p className="text-muted-foreground text-lg">
            {currentUser.role === 'admin' ? 'Global system monitoring and municipal oversight.' :
             currentUser.role === 'organizer' ? 'Manage your events and track sustainability impact.' :
             'Score assignments and track your judging history.'}
          </p>
        </header>

        {currentUser.role === 'admin' && renderAdminDashboard()}
        {currentUser.role === 'organizer' && renderOrganizerDashboard()}
        {currentUser.role === 'judge' && renderJudgeDashboard()}
      </main>
    </div>
  );
}
