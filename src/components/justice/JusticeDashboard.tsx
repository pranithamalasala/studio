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
import { FileText, Users, MapPin, Compass, Edit3, ShieldCheck, FileStack, History, Clock, Search } from 'lucide-react';
import { GenerateInvestigativeBriefingOutput } from '@/ai/flows/generate-fir-briefing';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

export type DashboardView = 'active' | 'archived' | 'audit';

export function JusticeDashboard() {
  const [currentView, setCurrentView] = useState<DashboardView>('active');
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

  const renderActiveFIR = () => {
    if (!firData) {
      return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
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
      );
    }

    return (
      <div className="space-y-6 animate-in fade-in duration-500">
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
    );
  };

  const renderArchivedCases = () => (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-headline font-bold">Archived Cases</h2>
          <p className="text-muted-foreground">Browse and retrieve past investigative briefings.</p>
        </div>
        <div className="flex items-center bg-secondary/50 border rounded-lg px-3 py-2 gap-2 w-64">
          <Search className="w-4 h-4 text-muted-foreground" />
          <input type="text" placeholder="Search archives..." className="bg-transparent text-sm outline-none w-full" />
        </div>
      </div>

      <Card className="glass-panel">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Case ID</TableHead>
              <TableHead>Incident Type</TableHead>
              <TableHead>Complainant</TableHead>
              <TableHead>Date Filed</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {[
              { id: 'FIR-0042', type: 'Robbery', victim: 'Anil Gupta', date: '2023-10-01', status: 'Closed' },
              { id: 'FIR-0039', type: 'Assault', victim: 'Sarah Jenkins', date: '2023-09-15', status: 'Archived' },
              { id: 'FIR-0035', type: 'Theft', victim: 'Vikram Singh', date: '2023-08-22', status: 'Closed' },
              { id: 'FIR-0031', type: 'Fraud', victim: 'Global Tech Ltd', date: '2023-08-10', status: 'Closed' },
            ].map((caseItem) => (
              <TableRow key={caseItem.id}>
                <TableCell className="font-mono font-bold text-primary">{caseItem.id}</TableCell>
                <TableCell>{caseItem.type}</TableCell>
                <TableCell>{caseItem.victim}</TableCell>
                <TableCell>{caseItem.date}</TableCell>
                <TableCell>
                  <Badge variant="secondary" className="bg-secondary text-secondary-foreground">{caseItem.status}</Badge>
                </TableCell>
                <TableCell className="text-right">
                  <button className="text-xs font-semibold text-accent hover:underline">Restore Analysis</button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );

  const renderAuditLogs = () => (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
      <div>
        <h2 className="text-3xl font-headline font-bold">Audit Logs</h2>
        <p className="text-muted-foreground">Secure trail of all system interactions and AI analyses.</p>
      </div>

      <div className="space-y-4">
        {[
          { user: 'Admin', action: 'New FIR Analysis started', target: 'FIR-0045/2023', time: '10 mins ago' },
          { user: 'Admin', action: 'Archived case restored', target: 'FIR-0042', time: '2 hours ago' },
          { user: 'System', action: 'AI Model updated', target: 'Gemini 2.5 Flash', time: '5 hours ago' },
          { user: 'Admin', action: 'PDF Report exported', target: 'Briefing-2023-X', time: '1 day ago' },
        ].map((log, i) => (
          <Card key={i} className="glass-panel border-l-2 border-l-accent">
            <CardContent className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center">
                  <Clock className="w-4 h-4 text-accent" />
                </div>
                <div>
                  <p className="text-sm font-semibold">{log.action}</p>
                  <p className="text-xs text-muted-foreground">Target: {log.target} • User: {log.user}</p>
                </div>
              </div>
              <span className="text-xs font-mono text-muted-foreground">{log.time}</span>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  return (
    <SidebarProvider>
      <JusticeSidebar currentView={currentView} onViewChange={setCurrentView} />
      <SidebarInset className="bg-background flex flex-col">
        <Header />
        
        <div className="flex-1 p-6 space-y-6 max-w-7xl mx-auto w-full">
          {currentView === 'active' && renderActiveFIR()}
          {currentView === 'archived' && renderArchivedCases()}
          {currentView === 'audit' && renderAuditLogs()}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
