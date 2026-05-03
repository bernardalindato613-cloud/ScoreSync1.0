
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
  Sparkles,
  LogIn,
  UserPlus,
  Rocket,
  Search,
  Zap,
  Cpu
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

export default function DashboardPage() {
  const { events, results, scores, currentUser, login, register } = useMockStore();
  const [mounted, setMounted] = useState(false);
  const { toast } = useToast();

  const [authEmail, setAuthEmail] = useState('');
  const [authName, setAuthName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const handleLogin = (role: 'admin' | 'judge' | 'organizer') => {
    login(role);
    toast({ title: "Welcome back!", description: `Logged in as ${role}` });
  };

  const handleCustomRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authEmail || !authName) return;
    setIsSubmitting(true);
    setTimeout(() => {
      register(authName, authEmail, 'participant');
      setIsSubmitting(false);
      toast({ title: "Account Created", description: "Welcome to CloudTab!" });
    }, 800);
  };

  if (!currentUser) {
    return (
      <div className="flex min-h-screen bg-background items-center justify-center p-4">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(34,161,178,0.1),transparent_50%)]" />
        <Card className="max-w-md w-full border-border bg-card shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-accent to-primary" />
          <CardHeader className="text-center pt-10 pb-2">
            <div className="mx-auto w-16 h-16 rounded-2xl bg-primary flex items-center justify-center glow-primary mb-6">
              <ShieldCheck className="text-white w-10 h-10" />
            </div>
            <CardTitle className="text-3xl font-headline font-bold text-white tracking-tight">CloudTab</CardTitle>
            <CardDescription className="text-lg">Municipal Competition Infrastructure</CardDescription>
          </CardHeader>
          <CardContent className="pb-10">
            <Tabs defaultValue="login" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-8 bg-secondary/50">
                <TabsTrigger value="login" className="gap-2"><LogIn className="w-4 h-4" /> Login</TabsTrigger>
                <TabsTrigger value="register" className="gap-2"><UserPlus className="w-4 h-4" /> Register</TabsTrigger>
              </TabsList>
              
              <TabsContent value="login" className="space-y-6">
                <div className="space-y-3">
                  <Label className="text-xs uppercase tracking-widest text-muted-foreground font-bold">Quick Access (Mock)</Label>
                  <div className="grid grid-cols-1 gap-3">
                    <Button onClick={() => handleLogin('admin')} variant="outline" className="h-12 border-white/10 gap-3 font-bold hover:bg-white/5 justify-start px-6">
                      <ShieldCheck className="w-5 h-5 text-primary" />
                      Login as Administrator
                    </Button>
                    <Button onClick={() => handleLogin('organizer')} variant="outline" className="h-12 border-white/10 gap-3 font-medium hover:bg-white/5 justify-start px-6">
                      <Users className="w-5 h-5 text-accent" />
                      Login as Organizer
                    </Button>
                    <Button onClick={() => handleLogin('judge')} variant="outline" className="h-12 border-white/10 gap-3 font-medium hover:bg-white/5 justify-start px-6">
                      <Trophy className="w-5 h-5 text-yellow-400" />
                      Login as Judge
                    </Button>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="register" className="space-y-4">
                <form onSubmit={handleCustomRegister} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" placeholder="Jane Doe" className="bg-secondary/30 border-white/10" value={authName} onChange={(e) => setAuthName(e.target.value)} required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" type="email" placeholder="jane@example.com" className="bg-secondary/30 border-white/10" value={authEmail} onChange={(e) => setAuthEmail(e.target.value)} required />
                  </div>
                  <Button type="submit" className="w-full bg-primary font-bold h-12 mt-2" disabled={isSubmitting}>
                    {isSubmitting ? <Clock className="animate-spin w-5 h-5" /> : "Create Participant Account"}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    );
  }

  const renderAdminDashboard = () => (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Live Nodes', value: '4 Active', icon: Activity, color: 'text-primary' },
          { label: 'Audit Trail', value: '24 Verified', icon: ShieldCheck, color: 'text-accent' },
          { label: 'Judge Panel', value: '12 Active', icon: Users, color: 'text-blue-400' },
          { label: 'Uptime', value: '99.98%', icon: Cpu, color: 'text-green-400' }
        ].map((stat) => (
          <Card key={stat.label} className="border-border bg-card/40 backdrop-blur-sm shadow-xl hover:border-primary/50 transition-all group overflow-hidden border-t-2 border-t-primary">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={cn("p-2 rounded-lg bg-white/5", stat.color)}><stat.icon className="w-6 h-6" /></div>
                <Badge variant="outline" className="text-[9px] uppercase tracking-tighter opacity-50">System</Badge>
              </div>
              <h3 className="text-muted-foreground text-xs font-bold mb-1 uppercase tracking-widest">{stat.label}</h3>
              <div className="text-3xl font-bold font-headline text-white">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 border-border bg-card shadow-2xl">
          <CardHeader className="flex flex-row items-center justify-between border-b border-white/5">
            <div>
              <CardTitle className="text-xl">Infrastructure Audit</CardTitle>
              <CardDescription>Real-time tabulation activity logs</CardDescription>
            </div>
            <Button variant="ghost" size="sm" className="text-primary gap-1">Protocol Logs <Zap className="w-3 h-3" /></Button>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-white/5">
              {scores.slice(0, 5).map((score, i) => (
                <div key={i} className="flex gap-4 items-center p-6 hover:bg-primary/[0.03] transition-colors">
                  <div className="w-2 h-2 rounded-full bg-primary glow-primary shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-foreground">
                      Node-0{i+1}: Judge <span className="text-primary font-bold">{score.judgeName}</span> synchronized data for {events.find(e => e.id === score.eventId)?.name}.
                    </p>
                    <span className="text-[10px] text-muted-foreground font-mono">HASH: 0x{score.eventId.repeat(2)}...</span>
                  </div>
                  <Badge className="bg-primary/20 text-primary border-none text-[10px]">VERIFIED</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        <div className="space-y-8">
          <Card className="border-border bg-card border-r-4 border-r-accent">
            <CardHeader><CardTitle className="text-lg">Network Health</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between text-sm"><span className="text-muted-foreground">Chain ID</span><span className="text-white font-mono">0x1337</span></div>
              <div className="flex justify-between text-sm"><span className="text-muted-foreground">Latency</span><span className="text-accent font-bold">12ms</span></div>
              <div className="flex justify-between text-sm"><span className="text-muted-foreground">Validators</span><span className="text-white">8/8</span></div>
              <Button variant="outline" className="w-full border-white/10 gap-2 mt-4" asChild>
                <Link href="/blockchain"><ShieldCheck className="w-4 h-4" /> Verify Contract</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );

  const renderOrganizerDashboard = () => (
    <div className="space-y-8 animate-in slide-in-from-left duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Active Sessions', value: events.length, icon: Calendar, color: 'text-primary' },
          { label: 'Engagement', value: '450+', icon: Users, color: 'text-accent' },
          { label: 'Tabulated', value: results.length, icon: BarChart3, color: 'text-blue-400' },
          { label: 'Eco Impact', value: '82%', icon: Leaf, color: 'text-green-400' }
        ].map((stat) => (
          <Card key={stat.label} className="border-border bg-card hover:bg-secondary/20 transition-all border-l-4 border-l-primary shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={cn("p-3 rounded-xl bg-primary/10", stat.color)}><stat.icon className="w-6 h-6" /></div>
              </div>
              <h3 className="text-muted-foreground text-xs font-bold mb-1 uppercase tracking-widest">{stat.label}</h3>
              <div className="text-3xl font-bold font-headline text-white">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>
      <Card className="border-border bg-card overflow-hidden">
        <CardHeader className="flex flex-row items-center justify-between bg-primary/5">
          <CardTitle className="text-xl">Competition Management</CardTitle>
          <Button className="bg-primary hover:bg-primary/80 gap-2 font-bold shadow-lg shadow-primary/20"><Plus className="w-4 h-4" /> Create New Event</Button>
        </CardHeader>
        <CardContent className="p-0">
          <div className="grid grid-cols-1 md:grid-cols-2 divide-x divide-y divide-white/5">
            {events.map((e) => (
              <div key={e.id} className="p-8 hover:bg-white/[0.02] transition-colors flex items-center justify-between group">
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-secondary flex items-center justify-center font-bold text-2xl text-primary group-hover:scale-110 transition-transform">
                    {e.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-lg mb-1">{e.name}</h4>
                    <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">{e.category} • {e.location}</p>
                  </div>
                </div>
                <Button variant="ghost" className="text-primary hover:bg-primary/10" asChild>
                  <Link href={`/events/${e.id}`}>Control <ChevronRight className="w-4 h-4 ml-2" /></Link>
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderJudgeDashboard = () => (
    <div className="space-y-8 animate-in zoom-in duration-500">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Assigned Tasks', value: events.length, icon: Target, color: 'text-yellow-400' },
          { label: 'Submissions', value: scores.filter(s => s.judgeId === currentUser.uid).length, icon: CheckCircle2, color: 'text-green-400' },
          { label: 'Session Rating', value: '4.9/5', icon: Trophy, color: 'text-primary' }
        ].map((stat) => (
          <Card key={stat.label} className="border-border bg-card border-b-4 border-b-yellow-400 shadow-xl overflow-hidden group">
            <CardContent className="p-6 flex items-center gap-6">
              <div className={cn("p-4 rounded-full bg-white/5 group-hover:bg-white/10 transition-colors", stat.color)}><stat.icon className="w-8 h-8" /></div>
              <div>
                <h3 className="text-muted-foreground text-xs font-bold mb-1 uppercase tracking-widest">{stat.label}</h3>
                <div className="text-3xl font-bold font-headline text-white">{stat.value}</div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      
      <Card className="border-border bg-card">
        <CardHeader className="border-b border-white/5">
          <CardTitle className="text-xl flex items-center gap-3">
            <Clock className="w-5 h-5 text-yellow-400" />
            Active Scoring Queue
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y divide-white/5">
            {events.map((e) => {
              const isCompleted = scores.some(s => s.eventId === e.id && s.judgeId === currentUser.uid);
              return (
                <div key={e.id} className="p-8 flex items-center justify-between group">
                  <div className="flex items-center gap-6">
                    <div className={cn(
                      "w-14 h-14 rounded-2xl flex items-center justify-center font-bold text-2xl transition-all",
                      isCompleted ? "bg-green-500/10 text-green-500" : "bg-primary/10 text-primary group-hover:rotate-6"
                    )}>
                      {isCompleted ? <CheckCircle2 className="w-8 h-8" /> : <Zap className="w-8 h-8" />}
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-lg mb-1">{e.name}</h4>
                      <Badge variant="outline" className="text-[10px] font-bold uppercase">{e.category}</Badge>
                    </div>
                  </div>
                  <Button variant={isCompleted ? "secondary" : "default"} className={cn("px-8 font-bold", !isCompleted && "bg-yellow-400 text-black hover:bg-yellow-500")} asChild>
                    <Link href={`/events/${e.id}`}>{isCompleted ? "View Score" : "Assess Entry"}</Link>
                  </Button>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderParticipantDashboard = () => (
    <div className="space-y-8 animate-in slide-in-from-bottom duration-500">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'My Entries', value: '2 Active', icon: Rocket, color: 'text-primary' },
          { label: 'Results', value: results.length, icon: Trophy, color: 'text-accent' },
          { label: 'Rank', value: '#12/250', icon: Target, color: 'text-blue-400' }
        ].map((stat) => (
          <Card key={stat.label} className="border-border bg-card/60 backdrop-blur-md shadow-2xl hover:scale-[1.02] transition-transform">
            <CardContent className="p-8 text-center">
              <div className={cn("mx-auto p-4 rounded-2xl bg-white/5 w-fit mb-4", stat.color)}><stat.icon className="w-10 h-10" /></div>
              <h3 className="text-muted-foreground text-xs font-bold mb-1 uppercase tracking-widest">{stat.label}</h3>
              <div className="text-4xl font-bold font-headline text-white">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 border-border bg-card shadow-2xl">
          <CardHeader className="bg-accent/5 border-b border-white/5">
            <CardTitle className="text-xl">Competition Performance</CardTitle>
            <CardDescription>Official scores recorded by the municipal panel</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            {events.map((e) => {
              const result = results.find(r => r.eventId === e.id);
              return (
                <div key={e.id} className="p-8 flex items-center justify-between hover:bg-accent/[0.03] transition-colors border-b last:border-none border-white/5">
                  <div className="flex items-center gap-6">
                    <div className="w-12 h-12 rounded-xl bg-secondary/80 flex items-center justify-center font-bold text-xl text-primary">
                      {e.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-base mb-1">{e.name}</h4>
                      <p className="text-xs text-muted-foreground font-medium">{e.location}</p>
                    </div>
                  </div>
                  <div className="text-right">
                     <div className="text-3xl font-headline font-bold text-accent">{result ? result.average.toFixed(1) : '---'}</div>
                     <div className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">Tabulated</div>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
        
        <Card className="border-border bg-card shadow-2xl">
          <CardHeader className="bg-primary/5 border-b border-white/5">
            <CardTitle className="text-lg flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary" />
              Leaderboard
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-6">
            {[...results].sort((a,b) => b.average - a.average).slice(0, 5).map((res, i) => (
              <div key={res.eventId} className="flex items-center justify-between group">
                <div className="flex items-center gap-4">
                  <span className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold",
                    i === 0 ? "bg-accent text-accent-foreground" : "bg-secondary text-muted-foreground"
                  )}>{i+1}</span>
                  <span className="text-sm font-bold text-white group-hover:text-primary transition-colors truncate max-w-[120px]">{events.find(e => e.id === res.eventId)?.name}</span>
                </div>
                <Badge className="bg-primary/20 text-primary border-none font-headline font-bold">{res.average.toFixed(1)}</Badge>
              </div>
            ))}
            {results.length === 0 && (
              <p className="text-center text-xs text-muted-foreground py-10 italic">No rankings published yet.</p>
            )}
            <Button variant="outline" className="w-full border-white/10 text-xs text-primary font-bold h-10 mt-4" asChild>
              <Link href="/results">Global Standings <ArrowUpRight className="w-3 h-3 ml-2" /></Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <SidebarNav />
      <main className="flex-1 ml-64 p-8 relative">
        <header className="mb-12 flex justify-between items-end border-b border-white/5 pb-8">
          <div>
            <h1 className="text-5xl font-headline font-bold text-white mb-3 tracking-tighter">
              {currentUser.role === 'admin' ? 'Command Center' : 
               currentUser.role === 'organizer' ? 'Management Studio' :
               currentUser.role === 'judge' ? 'Scoring Portal' : 'Community Hub'}
            </h1>
            <p className="text-muted-foreground text-xl font-medium">
              {currentUser.role === 'admin' ? 'Strategic oversight and protocol integrity monitoring.' :
               currentUser.role === 'organizer' ? 'Event operations and sustainability assessment.' :
               currentUser.role === 'judge' ? 'Secure adjudication and technical scoring.' :
               'Welcome to your municipal competition hub.'}
            </p>
          </div>
          <div className="text-right">
            <div className="text-lg font-bold text-white mb-1">{currentUser.name}</div>
            <Badge className="bg-primary/20 text-primary border-primary/30 uppercase text-[10px] tracking-[0.3em] font-black px-4 py-1.5">{currentUser.role}</Badge>
          </div>
        </header>

        {currentUser.role === 'admin' && renderAdminDashboard()}
        {currentUser.role === 'organizer' && renderOrganizerDashboard()}
        {currentUser.role === 'judge' && renderJudgeDashboard()}
        {currentUser.role === 'participant' && renderParticipantDashboard()}
      </main>
    </div>
  );
}
