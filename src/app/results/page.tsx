
"use client";

import { useState, useEffect } from 'react';
import { SidebarNav } from '@/components/layout/sidebar-nav';
import { useMockStore } from '@/hooks/use-mock-store';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { 
  Trophy, 
  TrendingUp, 
  ArrowUpRight, 
  Download, 
  Share2,
  Calendar
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from '@/components/ui/table';
import { cn } from '@/lib/utils';

export default function ResultsPage() {
  const { results, events, currentUser } = useMockStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  if (!currentUser) {
    return (
      <div className="flex min-h-screen bg-background items-center justify-center p-4">
        <Card className="max-w-md w-full border-border bg-card text-center p-8">
          <Trophy className="w-16 h-16 text-primary mx-auto mb-4" />
          <h2 className="text-2xl font-headline font-bold mb-2">Authentication Required</h2>
          <p className="text-muted-foreground mb-6">Please log in to view competition results and leaderboards.</p>
          <Button asChild className="w-full bg-primary">
            <Link href="/">Back to Login</Link>
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-background">
      <SidebarNav />
      <main className="flex-1 ml-64 p-8">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div>
            <h1 className="text-4xl font-headline font-bold text-white mb-2 tracking-tight">Tabulation Results</h1>
            <p className="text-muted-foreground">Real-time computed results for all active and completed competitions.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="border-white/10 gap-2">
              <Download className="w-4 h-4" />
              Export CSV
            </Button>
            <Button className="bg-primary hover:bg-primary/80 gap-2">
              <Share2 className="w-4 h-4" />
              Publish Results
            </Button>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <Card className="bg-card border-border">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                <Trophy className="text-primary w-6 h-6" />
              </div>
              <div>
                <div className="text-2xl font-headline font-bold text-white">{results.length}</div>
                <div className="text-xs text-muted-foreground uppercase tracking-widest font-bold">Total Finalized</div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                <TrendingUp className="text-accent w-6 h-6" />
              </div>
              <div>
                <div className="text-2xl font-headline font-bold text-white">
                  {results.length > 0 ? (results.reduce((a, b) => a + b.average, 0) / results.length).toFixed(1) : '0.0'}
                </div>
                <div className="text-xs text-muted-foreground uppercase tracking-widest font-bold">System-wide Average</div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
                <Calendar className="text-muted-foreground w-6 h-6" />
              </div>
              <div>
                <div className="text-2xl font-headline font-bold text-white">4</div>
                <div className="text-xs text-muted-foreground uppercase tracking-widest font-bold">Pending Finalization</div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="bg-card border-border overflow-hidden">
          <CardHeader className="bg-secondary/10">
            <CardTitle>Leaderboard</CardTitle>
            <CardDescription>Final scores across all categories</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
             <Table>
                <TableHeader className="bg-secondary/30">
                  <TableRow>
                    <TableHead className="text-muted-foreground">Event Rank</TableHead>
                    <TableHead className="text-muted-foreground">Competition Name</TableHead>
                    <TableHead className="text-muted-foreground">Category</TableHead>
                    <TableHead className="text-muted-foreground text-center">Score</TableHead>
                    <TableHead className="text-muted-foreground text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {[...results].sort((a,b) => b.average - a.average).map((res, index) => {
                    const event = events.find(e => e.id === res.eventId);
                    return (
                      <TableRow key={res.eventId} className="hover:bg-secondary/10 transition-colors">
                        <TableCell className="w-20">
                           <div className={cn(
                             "w-8 h-8 rounded-full flex items-center justify-center font-bold font-headline",
                             index === 0 ? "bg-accent text-accent-foreground" : 
                             index === 1 ? "bg-primary text-primary-foreground" : 
                             "bg-secondary text-white"
                           )}>
                             {index + 1}
                           </div>
                        </TableCell>
                        <TableCell className="font-semibold text-white">{event?.name}</TableCell>
                        <TableCell>
                           <Badge variant="outline" className="border-white/5 bg-white/5">{event?.category}</Badge>
                        </TableCell>
                        <TableCell className="text-center">
                           <span className="text-2xl font-headline font-bold text-primary">{res.average.toFixed(2)}</span>
                        </TableCell>
                        <TableCell className="text-right">
                           <Button asChild variant="ghost" size="sm" className="gap-1 hover:text-primary">
                             <Link href={`/events/${res.eventId}`}>View Detail <ArrowUpRight className="w-3 h-3" /></Link>
                           </Button>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                  {results.length === 0 && (
                    <TableRow>
                       <TableCell colSpan={5} className="h-40 text-center text-muted-foreground italic">
                          No results found. Start scoring events to see rankings here.
                       </TableCell>
                    </TableRow>
                  )}
                </TableBody>
             </Table>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
