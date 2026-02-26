"use client";

import React from 'react';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarGroup,
  SidebarGroupLabel,
} from '@/components/ui/sidebar';
import { 
  LayoutDashboard, 
  FileStack, 
  History, 
  Settings, 
  HelpCircle, 
  ShieldCheck,
  Mail,
  Download,
  Share2
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { DashboardView } from './JusticeDashboard';

interface JusticeSidebarProps {
  currentView: DashboardView;
  onViewChange: (view: DashboardView) => void;
}

export function JusticeSidebar({ currentView, onViewChange }: JusticeSidebarProps) {
  const { toast } = useToast();

  const handleToolClick = (toolName: string) => {
    toast({
      title: `${toolName} initiated`,
      description: "Processing your request. This action will be logged in the audit trail.",
    });
  };

  return (
    <Sidebar variant="inset">
      <SidebarHeader className="p-4">
        <div className="flex items-center gap-3 px-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center primary-glow">
            <ShieldCheck className="w-5 h-5 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="font-headline font-bold text-sm tracking-tight">INVESTIGATION UNIT</span>
            <span className="text-[10px] text-muted-foreground uppercase tracking-widest">Active Ops</span>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Main Menu</SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton 
                isActive={currentView === 'active'} 
                onClick={() => onViewChange('active')}
                tooltip="Current Dashboard"
              >
                <LayoutDashboard />
                <span>Active FIR Analysis</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton 
                isActive={currentView === 'archived'} 
                onClick={() => onViewChange('archived')}
                tooltip="Case Files"
              >
                <FileStack />
                <span>Archived Cases</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton 
                isActive={currentView === 'audit'} 
                onClick={() => onViewChange('audit')}
                tooltip="Recent History"
              >
                <History />
                <span>Audit Logs</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Tools & Actions</SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton onClick={() => handleToolClick('Export PDF')}>
                <Download className="w-4 h-4" />
                <span>Export PDF Report</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton onClick={() => handleToolClick('Email Briefing')}>
                <Mail className="w-4 h-4" />
                <span>Email Briefing</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton onClick={() => handleToolClick('Secure Share')}>
                <Share2 className="w-4 h-4" />
                <span>Secure Share</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4 border-t border-border/50">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton onClick={() => handleToolClick('Settings')}>
              <Settings className="w-4 h-4" />
              <span>System Settings</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton onClick={() => handleToolClick('Support')}>
              <HelpCircle className="w-4 h-4" />
              <span>Support Center</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
