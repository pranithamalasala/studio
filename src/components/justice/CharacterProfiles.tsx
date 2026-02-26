"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { User, Shield, AlertCircle, Info } from 'lucide-react';

interface Profile {
  name: string;
  role: string;
  description: string;
}

export function CharacterProfiles({ profiles }: { profiles: Profile[] }) {
  const getRoleIcon = (role: string) => {
    const r = role.toLowerCase();
    if (r.includes('accused') || r.includes('suspect')) return <AlertCircle className="w-4 h-4 text-destructive" />;
    if (r.includes('complainant') || r.includes('victim')) return <Shield className="w-4 h-4 text-accent" />;
    return <User className="w-4 h-4 text-muted-foreground" />;
  };

  const getRoleColor = (role: string) => {
    const r = role.toLowerCase();
    if (r.includes('accused') || r.includes('suspect')) return 'bg-destructive/10 text-destructive border-destructive/20';
    if (r.includes('complainant') || r.includes('victim')) return 'bg-accent/10 text-accent border-accent/20';
    return 'bg-secondary text-secondary-foreground';
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {profiles.map((profile, i) => (
        <Card key={i} className="glass-panel hover:border-primary/50 transition-colors group">
          <CardHeader className="flex flex-row items-center gap-4 space-y-0">
            <Avatar className="h-12 w-12 border-2 border-primary/20 bg-primary/5 group-hover:border-primary/50 transition-all">
              <AvatarFallback className="bg-transparent text-primary font-bold">
                {profile.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
              <CardTitle className="text-base truncate max-w-[150px]">{profile.name}</CardTitle>
              <div className="mt-1">
                <Badge variant="outline" className={`text-[10px] uppercase font-bold py-0 h-5 px-2 flex items-center gap-1.5 ${getRoleColor(profile.role)}`}>
                  {getRoleIcon(profile.role)}
                  {profile.role}
                </Badge>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="p-3 bg-secondary/30 rounded-lg border border-border/50">
              <div className="flex gap-2 mb-2">
                <Info className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0 mt-0.5" />
                <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider">Observations</span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {profile.description}
              </p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
