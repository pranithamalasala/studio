"use client";

import React, { useState } from 'react';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import { JusticeSidebar } from './JusticeSidebar';
import { FIRUpload } from './FIRUpload';
import { FIRSummary } from './FIRSummary';
import { CharacterProfiles } from './CharacterProfiles';
import { InvestigationRoadmap } from './InvestigationRoadmap';
import { ChatAdvisor } from './ChatAdvisor';
import { MapView } from './MapView';
import { TextEditor } from './TextEditor';
import { Header } from './Header';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { FileText, Users, MapPin, Compass, MessageSquare, Edit3, ShieldCheck } from 'lucide-react';
import { GenerateInvestigativeBriefingOutput } from '@/ai/flows/generate-fir-briefing';

export function JusticeDashboard() {
  const [firData, setFirData] = useState<GenerateInvestigativeBriefingOutput | null>(null);
  const [firText, setFirText] = useState<string>("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");

  const handleFIRProcessed = (data: GenerateInvestigativeBriefingOutput, text: string) => {
    setFirData(data);
    setFirText(text);
    setActiveTab("overview");
  };

  const handleRescan = (newData: any, newText: string) => {
    // Adapter for regenerated insights format to the briefing format
    const adaptedData: GenerateInvestigativeBriefingOutput = {
      characterProfiles: newData.profiles.map((p: any) => ({
        name: p.name,
        role: p.role,
        description: p.details
      })),
      investigativeQuestions: newData.questions,
      keyLocations: newData.locations.map((l: any) => ({
        name: l.name,
        description: `${l.type}: ${l.description}`
      })),
      investigationRoadmap: newData.roadmapSteps.map((s: any) => ({
        step: s.step,
        description: s.description,
        estimatedTimeframe: s.estimatedTime
      }))
    };
    setFirData(adaptedData);
    setFirText(newText);
  };

  return (
    <SidebarProvider>
      <JusticeSidebar />
      <SidebarInset className="bg-background flex flex-col">
        <Header />
        
        <div className="flex-1 p-6 space-y-6 max-w-7xl mx-auto w-full">
          {!firData ? (
            <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-8">
              <div className="text-center space-y-4 max-w-2xl">
                <div className="inline-flex p-3 rounded-2xl bg-primary/10 border border-primary/20 mb-4">
                  <ShieldCheck className="w-12 h-12 text-primary" />
                </div>
                <h2 className="text-4xl font-headline font-bold">Welcome to USTICE AI</h2>
                <p className="text-muted-foreground text-lg">
                  Advanced forensic document analysis. Upload an FIR image to begin extracting insights,
                  mapping locations, and generating investigative roadmaps.
                </p>
              </div>
              
              <div className="w-full max-w-xl">
                <FIRUpload onProcessed={handleFIRProcessed} setIsProcessing={setIsProcessing} />
              </div>

              {isProcessing && (
                <div className="flex flex-col items-center gap-4">
                  <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-primary border-r-2 border-r-transparent"></div>
                  <p className="text-sm text-muted-foreground animate-pulse">Running OCR pipeline and AI analysis...</p>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-6">
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <div className="flex items-center justify-between mb-4 flex-wrap gap-4">
                  <TabsList className="bg-secondary/50 p-1">
                    <TabsTrigger value="overview" className="gap-2">
                      <FileText className="w-4 h-4" /> Overview
                    </TabsTrigger>
                    <TabsTrigger value="characters" className="gap-2">
                      <Users className="w-4 h-4" /> Profiles
                    </TabsTrigger>
                    <TabsTrigger value="roadmap" className="gap-2">
                      <Compass className="w-4 h-4" /> Roadmap
                    </TabsTrigger>
                    <TabsTrigger value="map" className="gap-2">
                      <MapPin className="w-4 h-4" /> Map
                    </TabsTrigger>
                    <TabsTrigger value="editor" className="gap-2">
                      <Edit3 className="w-4 h-4" /> Review
                    </TabsTrigger>
                  </TabsList>
                  
                  <div className="flex gap-2">
                    <ChatAdvisor firText={firText} />
                  </div>
                </div>

                <TabsContent value="overview" className="space-y-6">
                  <FIRSummary data={firData} />
                </TabsContent>

                <TabsContent value="characters">
                  <CharacterProfiles profiles={firData.characterProfiles} />
                </TabsContent>

                <TabsContent value="roadmap">
                  <InvestigationRoadmap steps={firData.investigationRoadmap} />
                </TabsContent>

                <TabsContent value="map">
                  <MapView locations={firData.keyLocations} />
                </TabsContent>

                <TabsContent value="editor">
                  <TextEditor 
                    initialText={firText} 
                    onRescan={handleRescan}
                  />
                </TabsContent>
              </Tabs>
            </div>
          )}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
