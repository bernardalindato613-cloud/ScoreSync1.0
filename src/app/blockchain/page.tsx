"use client";

import { useState } from 'react';
import { SidebarNav } from '@/components/layout/sidebar-nav';
import { useMockStore } from '@/hooks/use-mock-store';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  ShieldCheck, 
  ExternalLink, 
  Lock, 
  Database, 
  FileCheck,
  Search,
  CheckCircle2,
  XCircle,
  RefreshCw
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from '@/components/ui/table';
import { useToast } from '@/hooks/use-toast';

export default function BlockchainPage() {
  const { results, events, updateResultOnChain } = useMockStore();
  const { toast } = useToast();
  
  const [isSyncing, setIsSyncing] = useState<string | null>(null);

  const handlePushToChain = async (eventId: string, average: number) => {
    setIsSyncing(eventId);
    try {
      // Simulate blockchain transaction delay
      await new Promise(r => setTimeout(r, 2000));
      
      // Mock hash generation
      const mockHash = '0x' + Array.from({length: 64}, () => Math.floor(Math.random() * 16).toString(16)).join('');
      updateResultOnChain(eventId, mockHash);
      
      toast({
        title: "Pushed to Blockchain",
        description: "Event results have been immutably stored on the Ethereum network.",
      });
    } catch (err) {
      toast({
        title: "Transaction Failed",
        description: "Failed to connect to the blockchain provider.",
        variant: "destructive"
      });
    } finally {
      setIsSyncing(null);
    }
  };

  return (
    <div className="flex min-h-screen bg-background">
      <SidebarNav />
      <main className="flex-1 ml-64 p-8">
        <header className="mb-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center border border-primary/20">
              <ShieldCheck className="w-6 h-6 text-primary" />
            </div>
            <h1 className="text-4xl font-headline font-bold text-white tracking-tight">Blockchain Audit Trail</h1>
          </div>
          <p className="text-muted-foreground text-lg">Verify the immutability and integrity of competition results.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-10">
           <Card className="bg-card border-border">
             <CardContent className="p-6">
               <div className="flex items-center gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg"><Lock className="w-6 h-6 text-primary" /></div>
                  <div>
                    <div className="text-xs text-muted-foreground uppercase font-bold">Protocol</div>
                    <div className="text-sm font-bold text-white">SHA256 Immutability</div>
                  </div>
               </div>
             </CardContent>
           </Card>
           <Card className="bg-card border-border">
             <CardContent className="p-6">
               <div className="flex items-center gap-4">
                  <div className="p-3 bg-accent/10 rounded-lg"><Database className="w-6 h-6 text-accent" /></div>
                  <div>
                    <div className="text-xs text-muted-foreground uppercase font-bold">Network</div>
                    <div className="text-sm font-bold text-white">Ethereum Sepolia</div>
                  </div>
               </div>
             </CardContent>
           </Card>
           <Card className="bg-card border-border lg:col-span-2">
             <CardContent className="p-6">
               <div className="flex items-center gap-4">
                  <div className="p-3 bg-white/5 rounded-lg"><FileCheck className="w-6 h-6 text-white" /></div>
                  <div className="flex-1">
                    <div className="text-xs text-muted-foreground uppercase font-bold">Contract Address</div>
                    <div className="text-sm font-mono text-primary truncate">0x71C24419435a23f545E996e19f7B88A0f507675D</div>
                  </div>
               </div>
             </CardContent>
           </Card>
        </div>

        <Card className="bg-card border-border overflow-hidden">
          <CardHeader className="border-b">
            <CardTitle>Tabulation Integrity Audit</CardTitle>
            <CardDescription>Immutable record of all finalized competition scores.</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-secondary/30">
                <TableRow>
                  <TableHead className="text-muted-foreground">Competition Name</TableHead>
                  <TableHead className="text-muted-foreground text-center">Avg. Score</TableHead>
                  <TableHead className="text-muted-foreground text-center">Audit Status</TableHead>
                  <TableHead className="text-muted-foreground">On-Chain Hash (TXID)</TableHead>
                  <TableHead className="text-muted-foreground text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {results.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="h-32 text-center text-muted-foreground">
                       No results tabulated yet. Complete event scoring to see results here.
                    </TableCell>
                  </TableRow>
                ) : (
                  results.map((res) => {
                    const event = events.find(e => e.id === res.eventId);
                    return (
                      <TableRow key={res.eventId} className="hover:bg-secondary/10 transition-colors">
                        <TableCell className="font-semibold text-white">{event?.name}</TableCell>
                        <TableCell className="text-center font-headline font-bold text-primary">{res.average.toFixed(2)}</TableCell>
                        <TableCell className="text-center">
                          {res.onChainHash ? (
                            <Badge className="bg-accent/20 text-accent border-accent/20">Verified</Badge>
                          ) : (
                            <Badge variant="outline" className="border-yellow-500/30 text-yellow-500">Pending Sync</Badge>
                          )}
                        </TableCell>
                        <TableCell>
                          {res.onChainHash ? (
                            <div className="flex items-center gap-2 group">
                              <code className="text-[10px] text-muted-foreground bg-muted/20 px-2 py-1 rounded truncate max-w-[150px]">
                                {res.onChainHash}
                              </code>
                              <ExternalLink className="w-3 h-3 text-primary opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer" />
                            </div>
                          ) : (
                            <span className="text-xs text-muted-foreground italic">Awaiting Finalization</span>
                          )}
                        </TableCell>
                        <TableCell className="text-right">
                          {!res.onChainHash ? (
                            <Button 
                              size="sm" 
                              className="bg-primary hover:bg-primary/80 h-8 gap-2"
                              onClick={() => handlePushToChain(res.eventId, res.average)}
                              disabled={isSyncing === res.eventId}
                            >
                              {isSyncing === res.eventId ? (
                                <RefreshCw className="w-3 h-3 animate-spin" />
                              ) : (
                                <ShieldCheck className="w-3 h-3" />
                              )}
                              Push to Chain
                            </Button>
                          ) : (
                            <Button size="sm" variant="ghost" className="h-8 gap-2 text-accent">
                              <CheckCircle2 className="w-3 h-3" />
                              Audit Trail
                            </Button>
                          )}
                        </TableCell>
                      </TableRow>
                    );
                  })
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
        
        <div className="mt-10 p-6 rounded-2xl bg-primary/5 border border-primary/10">
           <h3 className="text-lg font-bold text-primary mb-2 flex items-center gap-2">
             <Search className="w-5 h-5" />
             Public Verification Interface
           </h3>
           <p className="text-sm text-muted-foreground mb-4">
             External observers can verify the authenticity of any competition result by entering the Transaction ID below. This matches the stored hash in our database with the records on the Ethereum blockchain.
           </p>
           <div className="flex gap-4">
              <input 
                type="text" 
                placeholder="Enter Transaction Hash (0x...)" 
                className="flex-1 h-12 rounded-xl bg-background border border-border px-4 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
              <Button className="bg-white text-black hover:bg-white/90 font-bold px-8">Verify Integrity</Button>
           </div>
        </div>
      </main>
    </div>
  );
}