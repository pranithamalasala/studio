"use client";

import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { GenerateInvestigativeBriefingOutput } from '@/ai/flows/generate-fir-briefing';
import { Badge } from '@/components/ui/badge';
import { HelpCircle, AlertTriangle, FileText, ChevronRight } from 'lucide-react';

export function FIRSummary({ data }: { data: GenerateInvestigativeBriefingOutput }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Card className="glass-panel overflow-hidden border-l-4 border-l-primary">
        <CardHeader className="bg-secondary/30">
          <CardTitle className="flex items-center gap-2 text-lg">
            <HelpCircle className="w-5 h-5 text-primary" />
            Critical Investigative Questions
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-6 space-y-4">
          {data.investigativeQuestions.map((q, i) => (
            <div key={i} className="flex gap-3 group">
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">
                {i + 1}
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground group-hover:text-foreground transition-colors">
                {q}
              </p>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card className="glass-panel overflow-hidden border-l-4 border-l-accent">
        <CardHeader className="bg-secondary/30">
          <CardTitle className="flex items-center gap-2 text-lg">
            <AlertTriangle className="w-5 h-5 text-accent" />
            Next Phase Roadmap
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="space-y-6">
            {data.investigationRoadmap.slice(0, 3).map((step, i) => (
              <div key={i} className="relative pl-6 border-l border-border/50 pb-2 last:border-0 last:pb-0">
                <div className="absolute left-[-5px] top-1 w-2 h-2 rounded-full bg-accent" />
                <div className="flex justify-between items-start">
                  <h4 className="font-semibold text-sm">{step.step}</h4>
                  <Badge variant="outline" className="text-[10px] uppercase font-bold text-accent border-accent/30 bg-accent/10">
                    {step.estimatedTimeframe || 'Immediate'}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-6 pt-4 border-t flex justify-center">
            <button className="text-xs font-semibold text-primary hover:underline flex items-center gap-1">
              View Complete Timeline <ChevronRight className="w-3 h-3" />
            </button>
          </div>
        </CardContent>
      </Card>
      
      <Card className="md:col-span-2 glass-panel">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <FileText className="w-5 h-5 text-primary" />
            Investigative Synopsis
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-sm leading-relaxed">
            The analysis identifies {data.characterProfiles.length} key parties and {data.keyLocations.length} critical locations. 
            The investigation should prioritize {data.investigationRoadmap[0]?.step.toLowerCase() || 'further evidence gathering'}. 
            Immediate focus should be directed at the questions regarding {data.investigativeQuestions[0]?.substring(0, 40) || 'the incident timeline'}.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
