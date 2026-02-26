"use client";

import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Edit3, RefreshCw, AlertCircle, Save } from 'lucide-react';
import { regenerateFIRInsights } from '@/ai/flows/regenerate-fir-insights';

interface TextEditorProps {
  initialText: string;
  onRescan: (data: any, text: string) => void;
}

export function TextEditor({ initialText, onRescan }: TextEditorProps) {
  const [text, setText] = useState(initialText);
  const [isUpdating, setIsUpdating] = useState(false);

  const handleRescan = async () => {
    setIsUpdating(true);
    try {
      const results = await regenerateFIRInsights({ correctedFIRText: text });
      onRescan(results, text);
    } catch (error) {
      console.error("Rescan failed", error);
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      <div className="lg:col-span-3">
        <Card className="glass-panel">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Edit3 className="w-5 h-5 text-primary" />
              OCR Transcript Editor
            </CardTitle>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm" className="gap-2 h-8">
                <Save className="w-3.5 h-3.5" /> Save Changes
              </Button>
              <Button 
                onClick={handleRescan} 
                disabled={isUpdating}
                className="gap-2 h-8 primary-glow"
              >
                {isUpdating ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <RefreshCw className="w-3.5 h-3.5" />}
                Rescan with AI
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <Textarea 
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="min-h-[500px] font-mono text-sm leading-relaxed bg-secondary/20 resize-none border-dashed"
            />
          </CardContent>
        </Card>
      </div>

      <div className="space-y-6">
        <Card className="glass-panel bg-accent/5 border-accent/20">
          <CardHeader>
            <CardTitle className="text-sm flex items-center gap-2 text-accent">
              <AlertCircle className="w-4 h-4" />
              Expert Tip
            </CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-muted-foreground leading-relaxed">
            Manual corrections to names, dates, and locations will significantly improve the accuracy of the investigation roadmap and map visualizations. Use the rescan feature after making major edits.
          </CardContent>
        </Card>

        <Card className="glass-panel">
          <CardHeader>
            <CardTitle className="text-sm">Metadata Tags</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-muted-foreground uppercase">Confidence Score</span>
              <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                <div className="h-full bg-accent w-[85%]" />
              </div>
              <span className="text-[10px] text-right block font-bold">85% Clean</span>
            </div>
            
            <div className="pt-2">
              <span className="text-[10px] font-bold text-muted-foreground uppercase">Language</span>
              <p className="text-sm font-semibold">English (EN-IN)</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
