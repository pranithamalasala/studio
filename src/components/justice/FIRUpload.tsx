"use client";

import React, { useState, useRef } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Upload, FileUp, X, CheckCircle2 } from 'lucide-react';
import { extractFirText } from '@/ai/flows/extract-fir-text';
import { generateInvestigativeBriefing } from '@/ai/flows/generate-fir-briefing';
import { MOCK_OCR_TEXT } from '@/lib/mock-ocr';

interface FIRUploadProps {
  onProcessed: (data: any, text: string) => void;
  setIsProcessing: (loading: boolean) => void;
}

export function FIRUpload({ onProcessed, setIsProcessing }: FIRUploadProps) {
  const [file, setFile] = useState<File | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const processFile = async () => {
    if (!file) return;
    
    setIsProcessing(true);
    try {
      // 1. Simulate OCR Pipeline (Upscale, Denoise, CLAHE, etc.)
      // In a real app, this would be a server action calling OpenCV/Tesseract
      await new Promise(r => setTimeout(r, 2000)); // Simulate processing delay
      
      // 2. AI Text Cleanup
      const cleaned = await extractFirText({ ocrText: MOCK_OCR_TEXT });
      
      // 3. Generate Briefing
      const briefing = await generateInvestigativeBriefing({ firText: cleaned.cleanedText });
      
      onProcessed(briefing, cleaned.cleanedText);
    } catch (error) {
      console.error("Processing failed", error);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <Card className="glass-panel border-dashed border-2 bg-secondary/20 hover:bg-secondary/30 transition-all cursor-pointer">
      <CardContent 
        className={`p-12 flex flex-col items-center justify-center space-y-4 ${dragActive ? 'border-primary' : ''}`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={() => !file && inputRef.current?.click()}
      >
        <input 
          ref={inputRef}
          type="file" 
          className="hidden" 
          accept="image/*,.pdf" 
          onChange={handleFileChange}
        />
        
        {file ? (
          <div className="w-full space-y-6">
            <div className="flex items-center justify-between p-4 bg-primary/10 rounded-xl border border-primary/20">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-primary rounded-lg text-white">
                  <FileUp className="w-6 h-6" />
                </div>
                <div className="flex flex-col">
                  <span className="font-semibold text-sm truncate max-w-[200px]">{file.name}</span>
                  <span className="text-xs text-muted-foreground">{(file.size / (1024 * 1024)).toFixed(2)} MB • Ready to analyze</span>
                </div>
              </div>
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={(e) => { e.stopPropagation(); setFile(null); }}
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
            
            <Button 
              className="w-full primary-glow h-12 text-lg font-headline font-semibold gap-2"
              onClick={(e) => { e.stopPropagation(); processFile(); }}
            >
              Analyze FIR Document
            </Button>
          </div>
        ) : (
          <>
            <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mb-2">
              <Upload className="w-8 h-8 text-primary" />
            </div>
            <div className="text-center">
              <h3 className="text-xl font-headline font-bold">Upload FIR Record</h3>
              <p className="text-sm text-muted-foreground mt-1">Drag and drop FIR scans (JPG, PNG, PDF)</p>
            </div>
            <div className="flex gap-4 pt-4">
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground bg-secondary/50 px-3 py-1.5 rounded-full border">
                <CheckCircle2 className="w-3 h-3 text-accent" /> OCR Processing
              </div>
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground bg-secondary/50 px-3 py-1.5 rounded-full border">
                <CheckCircle2 className="w-3 h-3 text-accent" /> AI Cleanup
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
