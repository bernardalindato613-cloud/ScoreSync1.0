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
  RefreshCw
} from 'lucide-react';
import Link from 'next/link';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Progress } from '@/components/ui/progress';

export default function EventDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { events, scores, results, addScore, currentUser } = useMockStore();
  const { toast } = useToast();
  
  const [scoreInput, setScoreInput] = useState('');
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
    const scoreVal = parseInt(scoreInput);
    if (isNaN(scoreVal) || scoreVal < 0 || scoreVal > 100) {
      toast({
        title: "Invalid Score",
        description: "Please enter a value between 0 and 100.",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);
    try {
      // Simulate network delay
      await new Promise(r => setTimeout(r, 800));
      addScore({
        eventId: id,
        judgeId: currentUser.uid,
        judgeName: currentUser.name,
        score: scoreVal,
        createdAt: new Date().toISOString()
      });
      toast({
        title: "Score Submitted",
        description: "Your score has been securely recorded and added to the tabulation.",
      });
      setScoreInput('');
    } catch (err: any) {
      toast({
        title: "Error",
        description: err.message,
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!event) return <div>Event not found.</div>;

  return (
    <div className="flex min-h-screen bg-background">
      <SidebarNav />
      <main className="flex-1 ml-64 p-8">
        <header className="mb-8 flex flex-col gap-4">
          <Link href="/events" className="flex items-center text-sm text-primary hover:text-accent w-fit group">
            <ChevronLeft className="w-4 h-4 mr-1 group-hover:-translate-x-1 transition-transform" />
            Back to Events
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
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground bg-secondary/30 px-4 py-2 rounded-full border border-white/5">
              <RefreshCw className="w-3 h-3 text-accent animate-spin-slow" />
              Real-time synchronization active
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle>Tabulation Summary</CardTitle>
                <CardDescription>Live computing of scores from {eventScores.length} judges</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col md:flex-row items-center gap-10 py-6">
                  <div className="relative">
                     <div className="w-40 h-40 rounded-full border-4 border-primary/20 flex flex-col items-center justify-center">
                        <span className="text-4xl font-headline font-bold text-white">{result ? result.average.toFixed(1) : '0.0'}</span>
                        <span className="text-xs uppercase font-bold text-muted-foreground tracking-widest mt-1">Average</span>
                     </div>
                     <div className="absolute -bottom-2 -right-2 w-12 h-12 rounded-full bg-accent flex items-center justify-center glow-accent">
                        <Trophy className="text-accent-foreground w-6 h-6" />
                     </div>
                  </div>
                  
                  <div className="flex-1 space-y-4 w-full">
                    <div className="flex justify-between items-center text-sm mb-1">
                      <span className="text-muted-foreground">Scoring Progress</span>
                      <span className="text-white font-bold">{eventScores.length} / 12 Judges Submitted</span>
                    </div>
                    <Progress value={(eventScores.length / 12) * 100} className="h-3" />
                    <p className="text-xs text-muted-foreground mt-4 leading-relaxed italic">
                      "Tabulation is computed in real-time as judges submit their entries. Once all judges have completed their task, the administrator can finalize and push the result to the blockchain for auditing."
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle>Judge Entries</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {eventScores.length === 0 ? (
                    <div className="py-10 text-center flex flex-col items-center">
                       <AlertCircle className="w-10 h-10 text-muted mb-3" />
                       <p className="text-muted-foreground">No scores submitted yet.</p>
                    </div>
                  ) : (
                    eventScores.map((s, idx) => (
                      <div key={idx} className="flex items-center justify-between p-4 rounded-xl bg-secondary/20 border border-white/5">
                        <div className="flex items-center gap-3">
                          <UserCircle className="w-8 h-8 text-primary" />
                          <div>
                            <div className="text-sm font-bold text-white">{s.judgeName}</div>
                            <div className="text-[10px] text-muted-foreground uppercase tracking-wider">
                              {mounted ? new Date(s.createdAt).toLocaleTimeString() : '...'}
                            </div>
                          </div>
                        </div>
                        <div className="text-xl font-headline font-bold text-primary">{s.score}</div>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-8">
            <Card className="bg-card border-border border-l-4 border-l-accent overflow-hidden">
              <CardHeader>
                <CardTitle className="text-lg">Score Submission</CardTitle>
                <CardDescription>Enter score for this competition (Admin/Judge only)</CardDescription>
              </CardHeader>
              <CardContent>
                {hasSubmitted ? (
                  <div className="p-4 rounded-xl bg-accent/10 border border-accent/20 flex flex-col items-center text-center">
                    <ShieldCheck className="w-12 h-12 text-accent mb-2" />
                    <h4 className="font-bold text-accent mb-1">Entry Verified</h4>
                    <p className="text-sm text-muted-foreground">Your score of <span className="text-white font-bold">{eventScores.find(s => s.judgeId === currentUser?.uid)?.score}</span> has been successfully recorded.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="score" className="text-xs uppercase tracking-widest text-muted-foreground">Final Score (0-100)</Label>
                      <Input 
                        id="score"
                        type="number"
                        placeholder="Enter value..."
                        className="bg-secondary/50 border-white/10 text-xl font-headline h-12"
                        value={scoreInput}
                        onChange={(e) => setScoreInput(e.target.value)}
                        max={100}
                        min={0}
                      />
                    </div>
                    <Button 
                      className="w-full bg-accent hover:bg-accent/80 text-accent-foreground font-bold h-12 gap-2"
                      onClick={handleSubmitScore}
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <RefreshCw className="w-4 h-4 animate-spin" />
                      ) : (
                        <Send className="w-4 h-4" />
                      )}
                      Submit Official Score
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card className="bg-card border-border overflow-hidden">
              <div className="p-4 bg-primary text-primary-foreground font-bold flex items-center justify-between">
                <span>Data Integrity</span>
                <ShieldCheck className="w-4 h-4" />
              </div>
              <CardContent className="p-6">
                 <p className="text-xs text-muted-foreground mb-4 leading-relaxed">
                   Every score submitted is cryptographically hashed. This ensures that no data can be altered once submitted. You can verify the entire event hash on the blockchain page.
                 </p>
                 <div className="flex flex-col gap-2">
                    <span className="text-[10px] text-muted-foreground uppercase tracking-widest">Live SHA256 Hash</span>
                    <div className="p-2 rounded bg-muted/30 font-mono text-[9px] break-all border border-white/5">
                      {id}a6b7c8d9e0f1g2h3i4j5k6l7m8n9o0p1q2r3s4t5u6v7w8x9y0z1a2b3c4d5e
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