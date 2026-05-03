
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
  CheckCircle2,
  Clock,
  Plus,
  BarChart3,
  ExternalLink,
  Target,
  Sparkles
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
        <Card className="max-w-md w-full border-border bg-card shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-accent to-primary" />
          <CardHeader className="text-center pt-10">
            <div className="mx-auto w-16 h-16 rounded-2xl bg-primary flex items-center justify-center glow-primary mb-6">
              <ShieldCheck className="text-white w-10 h-10" />
            </div>
            <CardTitle className="text-3xl font-headline font-bold text-white tracking-tight">CloudTab</CardTitle>
            <CardDescription className="text-lg">Municipal Competition Infrastructure</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 pb-10">
            <p className="text-center text-muted-foreground mb-8">
              Authenticate to access the secure tabulation and event management portal.
            </p>
            <div className="grid grid-cols-1 gap-3">
              <Button onClick={() => login('admin')} className="h-12 bg-primary hover:bg-primary/90 gap-3 font-bold text-base">
                <ShieldCheck className="w-5 h-5" />
                Login as Administrator
              </Button>
              <Button onClick={() => login('organizer')} variant="outline" className="h-12 border-white/10 gap-3 font-medium text-base hover:bg-white/5">
                <Users className="w-5 h-5" />
                Login as Organizer
              </Button>
              <Button onClick={() => login('judge')} variant="outline" className="h-12 border-white/10 gap-3 font-medium text-base hover:bg-white/5 text-accent border-accent/20">
                <Trophy className="w-5 h-5" />
                Login as Judge
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const renderAdminDashboard = () => (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Live Sessions', value: events.length, icon: Activity, color: 'text-primary' },
          { label: 'On-Chain Audits', value: results.filter(r => r.onChainHash).length, icon: ShieldCheck, color: 'text-accent' },
          { label: 'Global Judges', value: '12', icon: Users, color: 'text-blue-400' },
          { label: 'Uptime', value: '99.9%', icon: ShieldCheck, color: 'text-green-400' }
        ].map((stat) => (
          <Card key={stat.label} className="border-border bg-card shadow-lg hover:border-primary/50 transition-all group overflow-hidden">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={cn("p-2 rounded-lg bg-white/5", stat.color)}><stat.icon className="w-6 h-6 group-hover:scale-110 transition-transform" /></div>
                <Badge variant="secondary" className="bg-secondary/50 text-[10px] uppercase font-bold tracking-widest">Admin</Badge>
              </div>
              <h3 className="text-muted-foreground text-xs font-bold mb-1 uppercase tracking-widest">{stat.label}</h3>
              <div className="text-3xl font-bold font-headline text-white">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 border-border bg-card">
          <CardHeader className="flex flex-row items-center justify-between border-b border-white/5">
            <div>
              <CardTitle className="text-xl">System Audit Trail</CardTitle>
              <CardDescription>Cryptographically verified judging activity</CardDescription>
            </div>
            <Button variant="ghost" size="sm" className="text-primary gap-1">View Full Logs <ArrowUpRight className="w-3 h-3" /></Button>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-white/5">
              {scores.slice(0, 6).map((score, i) => (
                <div key={i} className="flex gap-4 items-center p-6 hover:bg-white/[0.02] transition-colors">
                  <div className="w-2 h-2 rounded-full bg-primary glow-primary shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-foreground truncate">
                      Judge <span className="text-primary font-bold">{score.judgeName}</span> awarded <span className="font-bold text-white">{score.score}</span> for {events.find(e => e.id === score.eventId)?.name}.
                    </p>
                    <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">
                      {new Date(score.createdAt).toLocaleTimeString()}
                    </span>
                  </div>
                  <Badge variant="outline" className="border-white/10 text-[10px]">VERIFIED</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        <div className="space-y-8">
          <Card className="border-border bg-card overflow-hidden">
            <div className="h-1 bg-accent" />
            <CardHeader><CardTitle className="text-lg">Network Health</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between text-sm"><span className="text-muted-foreground">Layer-1 Protocol</span><span className="text-primary font-mono">Ethereum</span></div>
              <div className="flex justify-between text-sm"><span className="text-muted-foreground">Network ID</span><span className="text-white">Sepolia-Testnet</span></div>
              <div className="flex justify-between text-sm"><span className="text-muted-foreground">Sync Efficiency</span><span className="text-accent font-bold">100%</span></div>
              <Button variant="outline" className="w-full border-white/10 gap-2 mt-2" asChild>
                <Link href="/blockchain"><ExternalLink className="w-4 h-4" /> Verify Contract</Link>
              </Button>
            </CardContent>
          </Card>
          <Card className="border-border bg-card bg-primary/5 border-primary/20">
            <CardHeader><CardTitle className="text-lg text-primary">Admin Quick Tasks</CardTitle></CardHeader>
            <CardContent className="space-y-2">
              <Button className="w-full bg-primary hover:bg-primary/90 font-bold" size="sm">Freeze Tabulation</Button>
              <Button variant="outline" className="w-full border-primary/20 text-primary hover:bg-primary/10" size="sm">Export Master Audit</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );

  const renderOrganizerDashboard = () => (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Active Events', value: events.length, icon: Calendar, color: 'text-primary' },
          { label: 'Attendee Reach', value: '165', icon: Users, color: 'text-accent' },
          { label: 'Tabulated Results', value: results.length, icon: BarChart3, color: 'text-blue-400' },
          { label: 'Eco-Score', value: '82', icon: Leaf, color: 'text-green-400' }
        ].map((stat) => (
          <Card key={stat.label} className="border-border bg-card shadow-lg hover:border-primary/50 transition-all group overflow-hidden">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={cn("p-2 rounded-lg bg-white/5", stat.color)}><stat.icon className="w-6 h-6 group-hover:scale-110 transition-transform" /></div>
                <Badge variant="secondary" className="bg-secondary/50 text-[10px] uppercase font-bold tracking-widest">Organizer</Badge>
              </div>
              <h3 className="text-muted-foreground text-xs font-bold mb-1 uppercase tracking-widest">{stat.label}</h3>
              <div className="text-3xl font-bold font-headline text-white">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="border-border bg-card">
          <CardHeader className="flex flex-row items-center justify-between border-b border-white/5">
            <CardTitle>My Event Management</CardTitle>
            <Button className="bg-primary hover:bg-primary/80 gap-2 h-8 px-3 text-xs font-bold"><Plus className="w-3 h-3" /> New Session</Button>
          </CardHeader>
          <CardContent className="p-0">
            {events.map((e, idx) => (
              <div key={e.id} className={cn("p-5 flex items-center justify-between hover:bg-white/[0.02] transition-colors", idx !== events.length - 1 && "border-b border-white/5")}>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center font-bold text-primary">
                    {e.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm">{e.name}</h4>
                    <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">{e.category} • {e.location}</p>
                  </div>
                </div>
                <Button variant="ghost" size="sm" className="h-8 text-primary gap-1" asChild>
                  <Link href={`/events/${e.id}`}>Details <ArrowUpRight className="w-3 h-3" /></Link>
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>
        <Card className="border-border bg-card overflow-hidden">
          <div className="p-4 bg-accent/10 border-b border-accent/20 flex items-center justify-between">
            <span className="text-accent text-xs font-bold uppercase tracking-widest">Sustainability Dashboard</span>
            <Leaf className="w-4 h-4 text-accent" />
          </div>
          <CardContent className="flex flex-col items-center text-center py-10">
            <div className="w-20 h-20 rounded-full bg-accent/20 flex items-center justify-center mb-6 glow-accent">
              <Sparkles className="w-10 h-10 text-accent" />
            </div>
            <h3 className="text-2xl font-bold mb-2 text-white">Efficiency Hero</h3>
            <p className="text-sm text-muted-foreground mb-8 max-w-[280px] leading-relaxed">
              By using digital tabulation, you've saved an estimated 4,200 sheets of paper and reduced operational carbon by 12%.
            </p>
            <Button className="bg-accent text-accent-foreground font-bold h-11 px-8 shadow-lg shadow-accent/20" asChild>
              <Link href="/sustainability">Analyze Full Impact</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderJudgeDashboard = () => (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Assigned Sessions', value: '3', icon: Target, color: 'text-yellow-400' },
          { label: 'Verified Entries', value: scores.filter(s => s.judgeId === currentUser.uid).length, icon: CheckCircle2, color: 'text-green-400' },
          { label: 'Avg Awarded', value: '88.5', icon: Trophy, color: 'text-primary' }
        ].map((stat) => (
          <Card key={stat.label} className="border-border bg-card shadow-lg hover:border-primary/50 transition-all group overflow-hidden">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={cn("p-2 rounded-lg bg-white/5", stat.color)}><stat.icon className="w-6 h-6 group-hover:scale-110 transition-transform" /></div>
                <Badge variant="secondary" className="bg-secondary/50 text-[10px] uppercase font-bold tracking-widest">Judge</Badge>
              </div>
              <h3 className="text-muted-foreground text-xs font-bold mb-1 uppercase tracking-widest">{stat.label}</h3>
              <div className="text-3xl font-bold font-headline text-white">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 border-border bg-card">
          <CardHeader className="border-b border-white/5">
            <CardTitle className="text-xl">Active Judging Assignments</CardTitle>
            <CardDescription>Select a competition below to open your secure scoring sheet.</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-white/5">
              {events.map((e, idx) => {
                const isCompleted = scores.some(s => s.eventId === e.id && s.judgeId === currentUser.uid);
                return (
                  <div key={e.id} className="p-6 flex items-center justify-between hover:bg-white/[0.02] transition-colors">
                    <div className="flex items-center gap-5">
                      <div className={cn(
                        "w-12 h-12 rounded-xl flex items-center justify-center font-bold text-lg",
                        isCompleted ? "bg-green-500/10 text-green-500" : "bg-primary/10 text-primary"
                      )}>
                        {isCompleted ? <CheckCircle2 className="w-6 h-6" /> : <Clock className="w-6 h-6" />}
                      </div>
                      <div>
                        <h4 className="font-bold text-white text-base">{e.name}</h4>
                        <div className="flex gap-3 items-center mt-1">
                          <Badge variant="outline" className="text-[9px] font-bold uppercase tracking-widest">{e.category}</Badge>
                          <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">Deadline: {new Date(e.date).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>
                    <Button 
                      className={cn(
                        "font-bold h-10 px-6",
                        isCompleted ? "bg-secondary hover:bg-secondary/80 text-white" : "bg-primary hover:bg-primary/80"
                      )} 
                      asChild
                    >
                      <Link href={`/events/${e.id}`}>
                        {isCompleted ? "View Entry" : "Start Scoring"}
                      </Link>
                    </Button>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
        <Card className="border-border bg-card overflow-hidden">
          <CardHeader className="border-b border-white/5">
            <CardTitle className="text-lg">My Integrity Score</CardTitle>
          </CardHeader>
          <CardContent className="py-8 flex flex-col items-center text-center">
             <div className="relative mb-6">
               <div className="w-24 h-24 rounded-full border-4 border-accent/20 flex items-center justify-center bg-accent/5">
                  <span className="text-3xl font-headline font-bold text-accent">98</span>
               </div>
               <div className="absolute -top-1 -right-1 w-8 h-8 rounded-full bg-accent flex items-center justify-center glow-accent border-4 border-card">
                  <ShieldCheck className="w-4 h-4 text-accent-foreground" />
               </div>
             </div>
             <h4 className="font-bold text-white mb-2">High Reliability</h4>
             <p className="text-xs text-muted-foreground leading-relaxed">
               Your scoring consistency is within the top 5% of certified municipal judges.
             </p>
             <div className="mt-8 w-full space-y-3">
                <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                  <span>Audit Verification Rate</span>
                  <span className="text-accent">100%</span>
                </div>
                <div className="h-1.5 w-full bg-secondary rounded-full overflow-hidden">
                  <div className="h-full bg-accent w-full" />
                </div>
             </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <SidebarNav />
      <main className="flex-1 ml-64 p-8">
        <header className="mb-10 flex justify-between items-end">
          <div>
            <h1 className="text-4xl font-headline font-bold text-white mb-2 tracking-tight">
              Control Center
            </h1>
            <p className="text-muted-foreground text-lg">
              {currentUser.role === 'admin' ? 'Monitoring municipal tabulation infrastructure and data integrity.' :
               currentUser.role === 'organizer' ? 'Managing municipal competitions and ecological assessments.' :
               'Secure judicial scoring portal and assignment history.'}
            </p>
          </div>
          <div className="text-right">
            <div className="text-sm font-bold text-white">{currentUser.name}</div>
            <Badge className="bg-primary/20 text-primary border-primary/20 uppercase text-[9px] tracking-[0.2em]">{currentUser.role}</Badge>
          </div>
        </header>

        {currentUser.role === 'admin' && renderAdminDashboard()}
        {currentUser.role === 'organizer' && renderOrganizerDashboard()}
        {currentUser.role === 'judge' && renderJudgeDashboard()}
      </main>
    </div>
  );
}
