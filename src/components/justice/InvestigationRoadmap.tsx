"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Compass, CheckCircle2, Clock, MapPin } from 'lucide-react';

interface RoadmapStep {
  step: string;
  description: string;
  estimatedTimeframe?: string;
}

export function InvestigationRoadmap({ steps }: { steps: RoadmapStep[] }) {
  return (
    <div className="space-y-6">
      <Card className="glass-panel border-l-4 border-l-primary">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Compass className="w-5 h-5 text-primary" />
            Investigation Roadmap
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-0 relative">
          <div className="absolute left-[31px] top-6 bottom-6 w-[2px] bg-gradient-to-b from-primary via-accent to-transparent" />
          
          <div className="space-y-12">
            {steps.map((step, i) => (
              <div key={i} className="relative flex gap-8 group">
                <div className="flex-shrink-0 z-10">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 bg-background transition-all group-hover:scale-110 ${i === 0 ? 'border-primary ring-4 ring-primary/20' : 'border-accent'}`}>
                    {i === 0 ? <Clock className="w-4 h-4 text-primary" /> : <CheckCircle2 className="w-4 h-4 text-accent" />}
                  </div>
                </div>
                
                <div className="flex-1 pb-4">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-2">
                    <h4 className="font-headline font-bold text-lg text-foreground group-hover:text-primary transition-colors">
                      {step.step}
                    </h4>
                    {step.estimatedTimeframe && (
                      <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20 w-fit">
                        {step.estimatedTimeframe}
                      </Badge>
                    )}
                  </div>
                  
                  <div className="p-4 bg-secondary/20 rounded-xl border border-border/50 group-hover:border-primary/30 transition-all">
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                    
                    <div className="mt-4 flex flex-wrap gap-3">
                      <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase text-muted-foreground/70">
                        <MapPin className="w-3 h-3" /> Location Req
                      </div>
                      <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase text-muted-foreground/70">
                        <CheckCircle2 className="w-3 h-3" /> Mandatory Step
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
