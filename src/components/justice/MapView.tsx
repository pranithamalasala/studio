"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MapPin, Navigation, Landmark, Target } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface Location {
  name: string;
  description?: string;
}

export function MapView({ locations }: { locations: Location[] }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <Card className="lg:col-span-2 glass-panel overflow-hidden relative min-h-[500px]">
        {/* Simulated Map View - In production use MapLibre */}
        <div className="absolute inset-0 bg-secondary/10 flex items-center justify-center bg-[url('https://picsum.photos/seed/map/1200/800')] bg-cover opacity-40 mix-blend-overlay">
        </div>
        
        <div className="absolute inset-0 p-8 flex flex-col">
          <div className="mt-auto bg-background/80 backdrop-blur-md p-4 rounded-xl border border-white/10 w-fit max-w-sm flex items-center gap-4">
            <div className="p-3 bg-primary rounded-lg text-white">
              <Navigation className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-sm">Interactive Geo-Analysis</h4>
              <p className="text-[10px] text-muted-foreground">Showing {locations.length} detected points of interest from FIR text.</p>
            </div>
          </div>
        </div>

        {/* Mock Markers */}
        <div className="absolute top-1/3 left-1/4 animate-bounce">
          <div className="relative">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white border-4 border-background shadow-lg">
              <MapPin className="w-4 h-4" />
            </div>
            <div className="absolute top-10 left-1/2 -translate-x-1/2 bg-background/90 backdrop-blur px-2 py-1 rounded text-[10px] font-bold border whitespace-nowrap">
              Crime Scene
            </div>
          </div>
        </div>

        <div className="absolute bottom-1/3 right-1/3">
          <div className="relative">
            <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center text-accent-foreground border-4 border-background shadow-lg">
              <Landmark className="w-4 h-4" />
            </div>
            <div className="absolute top-10 left-1/2 -translate-x-1/2 bg-background/90 backdrop-blur px-2 py-1 rounded text-[10px] font-bold border whitespace-nowrap">
              Police HQ
            </div>
          </div>
        </div>
      </Card>

      <div className="space-y-4">
        <h3 className="font-headline font-bold text-lg px-2">POI Directory</h3>
        {locations.map((loc, i) => (
          <Card key={i} className="glass-panel hover:bg-primary/5 transition-colors cursor-pointer group">
            <CardContent className="p-4 flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                <Target className="w-5 h-5 text-muted-foreground group-hover:text-primary" />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-sm">{loc.name}</span>
                  <Badge variant="outline" className="text-[8px] h-4 py-0">POI-{i+1}</Badge>
                </div>
                <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                  {loc.description || 'Reference point identified in legal documentation.'}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
