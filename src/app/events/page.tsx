"use client";

import { useState, useEffect } from 'react';
import { SidebarNav } from '@/components/layout/sidebar-nav';
import { useMockStore } from '@/hooks/use-mock-store';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Plus, 
  Search, 
  Filter, 
  MoreVertical, 
  MapPin, 
  Calendar as CalendarIcon, 
  Trophy 
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

export default function EventsPage() {
  const { events } = useMockStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="flex min-h-screen bg-background">
      <SidebarNav />
      <main className="flex-1 ml-64 p-8">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div>
            <h1 className="text-4xl font-headline font-bold text-white mb-2 tracking-tight">Events Management</h1>
            <p className="text-muted-foreground">Create and manage municipal competitions and tabulation sessions.</p>
          </div>
          <Button className="bg-primary hover:bg-primary/80 gap-2">
            <Plus className="w-4 h-4" />
            Create New Event
          </Button>
        </header>

        <Card className="bg-card border-border mb-8">
          <CardContent className="p-4 flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Search events by name or category..." className="pl-10 bg-secondary/50 border-white/5" />
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="border-white/10 gap-2">
                <Filter className="w-4 h-4" />
                Filter
              </Button>
              <Button variant="outline" className="border-white/10 gap-2">
                Sort
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {events.map((event) => (
            <Card key={event.id} className="bg-card border-border hover:border-primary/50 transition-all overflow-hidden group">
              <div className="h-24 bg-gradient-to-r from-primary/20 to-accent/20 border-b border-border flex items-end p-4">
                 <Badge className="bg-card/80 backdrop-blur-sm border-white/10 text-primary font-bold">
                    {event.category}
                 </Badge>
              </div>
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-headline font-bold text-white group-hover:text-primary transition-colors">{event.name}</h3>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <MoreVertical className="w-4 h-4" />
                  </Button>
                </div>
                
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CalendarIcon className="w-4 h-4 text-primary" />
                    {mounted ? new Date(event.date).toLocaleDateString('en-US', { dateStyle: 'long' }) : '...'}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4 text-primary" />
                    {event.location}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Trophy className="w-4 h-4 text-accent" />
                    Automated Tabulation Active
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button asChild className="flex-1 bg-primary hover:bg-primary/80">
                    <Link href={`/events/${event.id}`}>Manage Results</Link>
                  </Button>
                  <Button variant="outline" className="border-white/10">
                    Edit
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}