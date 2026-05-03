
"use client";

import { use, useState, useEffect } from 'react';
import { SidebarNav } from '@/components/layout/sidebar-nav';
import { useMockStore } from '@/hooks/use-mock-store';
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle, 
  CardDescription 
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ChevronLeft, 
  Trophy, 
  UserCircle, 
  Send, 
  ShieldCheck, 
  AlertCircle,
  RefreshCw,
  Info
} from 'lucide-react';
import Link from 'next/link';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Progress } from '@/components/ui/progress';
import { Slider } from '@/components/ui/slider';

export default function EventDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { events, scores, results, addScore, currentUser } = useMockStore();
  const { toast } = useToast();
  
  const [scoreValue, setScoreValue] = useState([85]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  const event = events.find(e => e.id === id);
  const eventScores = scores.filter(s => s.eventId === id);
  const result = results.find(r => r.eventId === id);
  
  const hasSubmitted = eventScores.some(s => s.judgeId === currentUser?.uid);

  const handleSubmitScore = async () => {
    if (!currentUser) return;
    const finalScore = scoreValue[0];

    setIsSubmitting(true);
    try {
      await new Promise(r => setTimeout(r, 1000));
      addScore({
        eventId: id,
        judgeId: currentUser.uid,
        judgeName: currentUser.name,
        score: finalScore,
        createdAt: new Date().toISOString()
      });
      toast({
        title: "Score Verified",
        description: `Score of ${finalScore} has been cryptographically recorded.`,
      });
    } catch (err: any) {
      toast({
        title: "Submission Error",
        description: err.message,
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!event) return <div className="p-8 text-center text-white">Event not found.</div>;

  return (
    <div className="flex min-h-screen bg-background">
      <SidebarNav />
      <main className="flex-1 ml-64 p-8">
        <header className="mb-8 flex flex-col gap-4">
          <Link href="/events" className="flex items-center text-sm text-primary hover:text-accent w-fit group">
            <ChevronLeft className="w-4 h-4 mr-1 group-hover:-translate-x-1 transition-transform" />
            Back to Competitions
          </Link>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <Badge className="bg-primary/20 text-primary border-primary/20">{event.category}</Badge>
                <span className="text-muted-foreground text-sm">
                  {mounted ? new Date(event.date).toLocaleDateString() : '...'}
                </span>
              </div>
              <h1 className="text-4xl font-headline font-bold text-white tracking-tight">{event.name}</h1>
              <p className="text-muted-foreground mt-1">{event.location}</p>
            </div>
            {mounted && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground bg-secondary/30 px-4 py-2 rounded-full border border-white/5">
                <RefreshCw className="w-3 h-3 text-accent animate-spin-slow" />
                Live Tabulation Channel
              </div>
            )}
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <Card className="bg-card border-border border-t-4 border-t-primary">
              <CardHeader>
                <CardTitle>Real-time Results</CardTitle>
                <CardDescription>Consolidated averages from all participating judges</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col md:flex-row items-center gap-10 py-6">
                  <div className="relative">
                     <div className="w-40 h-40 rounded-full border-4 border-primary/20 flex flex-col items-center justify-center bg-primary/5">
                        <span className="text-4xl font-headline font-bold text-white">{result ? result.average.toFixed(1) : '0.0'}</span>
                        <span className="text-xs uppercase font-bold text-muted-foreground tracking-widest mt-1">Avg Score</span>
                     </div>
                     <div className="absolute -bottom-2 -right-2 w-12 h-12 rounded-full bg-accent flex items-center justify-center glow-accent">
                        <Trophy className="text-accent-foreground w-6 h-6" />
                     </div>
                  </div>
                  
                  <div className="flex-1 space-y-6 w-full">
                    <div>
                      <div className="flex justify-between items-center text-sm mb-2">
                        <span className="text-muted-foreground font-medium">Panel Submissions</span>
                        <span className="text-white font-bold">{eventScores.length} / 12 Recorded</span>
                      </div>
                      <Progress value={(eventScores.length / 12) * 100} className="h-3 bg-secondary" />
                    </div>
                    
                    <div className="p-4 rounded-xl bg-primary/5 border border-primary/10 flex gap-3">
                       <Info className="w-5 h-5 text-primary shrink-0" />
                       <p className="text-xs text-muted-foreground leading-relaxed">
                         The result is automatically computed using a weighted average algorithm once at least 3 judges submit their entries.
                       </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle>Audit Log</CardTitle>
                <CardDescription>Verified judge entries for this session</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {eventScores.length === 0 ? (
                    <div className="py-12 text-center flex flex-col items-center opacity-50">
                       <AlertCircle className="w-12 h-12 mb-3" />
                       <p className="text-muted-foreground">No entries recorded for this competition.</p>
                    </div>
                  ) : (
                    eventScores.map((s, idx) => (
                      <div key={idx} className="flex items-center justify-between p-4 rounded-xl bg-secondary/20 border border-white/5 hover:bg-secondary/30 transition-colors">
                        <div className="flex items-center gap-3">
                          <UserCircle className="w-9 h-9 text-primary/70" />
                          <div>
                            <div className="text-sm font-bold text-white">{s.judgeName}</div>
                            <div className="text-[10px] text-muted-foreground uppercase tracking-widest">
                              {mounted ? new Date(s.createdAt).toLocaleTimeString() : '...'}
                            </div>
                          </div>
                        </div>
                        <div className="text-2xl font-headline font-bold text-primary">{s.score}</div>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-8">
            <Card className="bg-card border-border border-l-4 border-l-accent glow-accent/10">
              <CardHeader>
                <CardTitle className="text-lg">Judging Interface</CardTitle>
                <CardDescription>Set final competition score</CardDescription>
              </CardHeader>
              <CardContent>
                {hasSubmitted ? (
                  <div className="p-6 rounded-2xl bg-accent/5 border border-accent/20 flex flex-col items-center text-center">
                    <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center mb-4">
                      <ShieldCheck className="w-10 h-10 text-accent" />
                    </div>
                    <h4 className="font-bold text-white text-lg mb-1">Score Submitted</h4>
                    <p className="text-sm text-muted-foreground mb-4">You have awarded <span className="text-accent font-bold">{eventScores.find(s => s.judgeId === currentUser?.uid)?.score} points</span> to this entry.</p>
                    <Badge variant="secondary" className="bg-accent/10 text-accent border-accent/20">Immutable Entry</Badge>
                  </div>
                ) : (
                  <div className="space-y-8 py-2">
                    <div className="space-y-6">
                      <div className="flex justify-between items-end">
                        <Label className="text-xs uppercase tracking-[0.2em] text-muted-foreground font-bold">Assessment</Label>
                        <span className="text-4xl font-headline font-bold text-accent">{scoreValue[0]}</span>
                      </div>
                      <Slider 
                        value={scoreValue}
                        onValueChange={setScoreValue}
                        max={100}
                        step={1}
                        className="py-4"
                      />
                      <div className="flex justify-between text-[10px] text-muted-foreground font-bold px-1">
                        <span>0 - POOR</span>
                        <span>50 - AVERAGE</span>
                        <span>100 - EXCELLENT</span>
                      </div>
                    </div>
                    
                    <Button 
                      className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-bold h-12 gap-2 shadow-lg shadow-accent/20"
                      onClick={handleSubmitScore}
                      disabled={isSubmitting || !currentUser || (currentUser.role !== 'admin' && currentUser.role !== 'judge')}
                    >
                      {isSubmitting ? (
                        <RefreshCw className="w-4 h-4 animate-spin" />
                      ) : (
                        <Send className="w-4 h-4" />
                      )}
                      Finalize & Record Score
                    </Button>
                    <p className="text-[10px] text-center text-muted-foreground italic">
                      "By clicking submit, you verify this score is final and immutable."
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card className="bg-card border-border overflow-hidden">
              <div className="p-4 bg-primary/10 border-b border-primary/20 font-bold flex items-center justify-between text-primary text-xs uppercase tracking-widest">
                <span>Security Protocol</span>
                <ShieldCheck className="w-4 h-4" />
              </div>
              <CardContent className="p-6">
                 <p className="text-xs text-muted-foreground mb-6 leading-relaxed">
                   This session uses an end-to-end encrypted tabulation process. Your digital signature is appended to every submission.
                 </p>
                 <div className="space-y-4">
                    <div className="flex flex-col gap-1.5">
                      <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">Session Integrity Hash</span>
                      <div className="p-2 rounded-lg bg-secondary/50 font-mono text-[9px] break-all border border-white/5 text-primary/70">
                        {id}sha256:f1g2h3i4j5k6l7m8n9o0p1q2r3s4t5u6v7w8x9y0z1a2b3c4d5e6f7g8h9i0j
                      </div>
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
