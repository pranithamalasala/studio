"use client";

import React from 'react';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Bell, Search, User, Shield } from 'lucide-react';

export function Header() {
  return (
    <header className="h-16 border-b flex items-center justify-between px-6 bg-background/50 backdrop-blur-sm sticky top-0 z-30">
      <div className="flex items-center gap-4">
        <SidebarTrigger />
        <div className="h-4 w-[1px] bg-border mx-2" />
        <div className="flex items-center gap-2">
          <h1 className="text-xl font-headline font-bold flex items-center gap-2">
            <Shield className="w-5 h-5 text-primary" />
            USTICE <span className="text-accent">AI</span>
          </h1>
          <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20 hover:bg-primary/20">
            v2.5.0-PRO
          </Badge>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden md:flex items-center bg-secondary/50 border rounded-full px-3 py-1.5 gap-2 w-64">
          <Search className="w-4 h-4 text-muted-foreground" />
          <input 
            type="text" 
            placeholder="Search FIR archives..." 
            className="bg-transparent text-sm outline-none w-full"
          />
        </div>
        
        <Button variant="ghost" size="icon" className="rounded-full">
          <Bell className="w-5 h-5" />
        </Button>
        <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-primary to-accent flex items-center justify-center p-[2px]">
          <div className="w-full h-full rounded-full bg-background flex items-center justify-center">
            <User className="w-4 h-4" />
          </div>
        </div>
      </div>
    </header>
  );
}
