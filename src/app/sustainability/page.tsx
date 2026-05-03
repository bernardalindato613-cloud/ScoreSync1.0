"use client";

import { useState } from 'react';
import { SidebarNav } from '@/components/layout/sidebar-nav';
import { useMockStore } from '@/hooks/use-mock-store';
import { generateSustainabilityReport, GenerateSustainabilityReportOutput } from '@/ai/flows/generate-sustainability-report-flow';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Leaf, 
  RefreshCw, 
  ChevronRight, 
  Lightbulb, 
  CheckCircle2, 
  BarChart3,
  Search
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';

export default function SustainabilityPage() {
  const { events } = useMockStore();
  const { toast } = useToast();
  
  const [selectedEventId, setSelectedEventId] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [report, setReport] = useState<GenerateSustainabilityReportOutput | null>(null);

  const handleGenerateReport = async () => {
    const event = events.find(e => e.id === selectedEventId);
    if (!event) {
      toast({
        title: "Selection Required",
        description: "Please select an event to generate a report.",
        variant: "destructive"
      });
      return;
    }

    setIsGenerating(true);
    try {
      const result = await generateSustainabilityReport({
        eventName: event.name,
        eventCategory: event.category,
        eventDate: event.date,
        eventDescription: event.description,
        attendeeCount: event.attendeeCount,
        eventLocation: event.location,
      });
      setReport(result);
      toast({
        title: "Report Generated",
        description: "AI has successfully analyzed the event parameters.",
      });
    } catch (err) {
      toast({
        title: "AI Generation Error",
        description: "Failed to generate report. Please try again later.",
        variant: "destructive"
      });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-background">
      <SidebarNav />
      <main className="flex-1 ml-64 p-8">
        <header className="mb-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center border border-accent/20">
              <Leaf className="w-6 h-6 text-accent" />
            </div>
            <h1 className="text-4xl font-headline font-bold text-white tracking-tight">Eco-Impact Assessment</h1>
          </div>
          <p className="text-muted-foreground text-lg">Leverage GenAI to analyze event sustainability and environmental impact.</p>
        </header>

        <Card className="bg-card border-border mb-8 overflow-hidden">
          <CardHeader className="bg-accent/5">
            <CardTitle>Report Generator</CardTitle>
            <CardDescription>Select a competition to perform an automated environmental audit.</CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4 items-end">
              <div className="space-y-2 flex-1">
                <label className="text-xs uppercase tracking-widest text-muted-foreground font-bold">Target Event</label>
                <Select onValueChange={setSelectedEventId}>
                  <SelectTrigger className="bg-secondary/50 border-white/10 h-12">
                    <SelectValue placeholder="Select an event..." />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    {events.map(e => (
                      <SelectItem key={e.id} value={e.id}>{e.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Button 
                className="bg-accent hover:bg-accent/80 text-accent-foreground font-bold h-12 px-8 gap-2"
                onClick={handleGenerateReport}
                disabled={isGenerating || !selectedEventId}
              >
                {isGenerating ? (
                  <RefreshCw className="w-4 h-4 animate-spin" />
                ) : (
                  <Search className="w-4 h-4" />
                )}
                Analyze Impact
              </Button>
            </div>
          </CardContent>
        </Card>

        {report && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="lg:col-span-2 space-y-8">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-accent" />
                    Impact Summary
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed text-lg">
                    {report.impactSummary}
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Lightbulb className="w-5 h-5 text-yellow-400" />
                    Sustainability Suggestions
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {report.suggestions.map((sug, i) => (
                      <div key={i} className="p-4 rounded-xl bg-secondary/20 border border-white/5 flex gap-3">
                        <div className="mt-1 w-2 h-2 rounded-full bg-accent shrink-0" />
                        <span className="text-sm text-foreground">{sug}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-8">
              <Card className="bg-card border-border text-center overflow-hidden">
                <div className="h-2 bg-accent glow-accent" />
                <CardHeader>
                  <CardTitle>Environmental Score</CardTitle>
                  <CardDescription>Overall sustainability rating</CardDescription>
                </CardHeader>
                <CardContent className="pb-8">
                   <div className="relative inline-flex items-center justify-center p-8 rounded-full border-8 border-accent/20 bg-accent/5 mb-4">
                      <span className="text-6xl font-headline font-bold text-accent">{report.environmentalScore}</span>
                   </div>
                   <div className="text-sm font-medium text-muted-foreground uppercase tracking-widest">Points out of 100</div>
                </CardContent>
              </Card>

              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-primary">
                    <BarChart3 className="w-5 h-5" />
                    Key Metrics
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                   <div className="space-y-1">
                      <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-muted-foreground">
                        <span>Paperless Tabulation</span>
                        <span>100%</span>
                      </div>
                      <div className="h-1.5 w-full bg-secondary rounded-full overflow-hidden">
                         <div className="h-full bg-primary w-[100%]" />
                      </div>
                   </div>
                   <div className="space-y-1">
                      <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-muted-foreground">
                        <span>Digital Auditing</span>
                        <span>94%</span>
                      </div>
                      <div className="h-1.5 w-full bg-secondary rounded-full overflow-hidden">
                         <div className="h-full bg-accent w-[94%]" />
                      </div>
                   </div>
                   <div className="space-y-1">
                      <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-muted-foreground">
                        <span>Carbon Offset</span>
                        <span>12%</span>
                      </div>
                      <div className="h-1.5 w-full bg-secondary rounded-full overflow-hidden">
                         <div className="h-full bg-yellow-400 w-[12%]" />
                      </div>
                   </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}