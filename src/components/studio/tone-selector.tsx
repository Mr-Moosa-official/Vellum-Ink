
"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { Type, UserCheck, Code, Briefcase } from "lucide-react";

interface ToneSelectorProps {
  onToneSelect: (tone: 'empathetic' | 'technical' | 'executive') => void;
  selectedTone?: string;
}

export function ToneSelector({ onToneSelect, selectedTone }: ToneSelectorProps) {
  const tones = [
    { id: 'empathetic', label: 'Empathetic', icon: UserCheck, desc: 'Human-centric & warm' },
    { id: 'technical', label: 'Technical', icon: Code, desc: 'Precision & detail' },
    { id: 'executive', label: 'Executive', icon: Briefcase, desc: 'High-level & concise' },
  ] as const;

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Type className="w-4 h-4 text-primary" />
        <h3 className="text-sm font-body uppercase tracking-widest text-muted-foreground">Tone Dialing</h3>
      </div>
      
      <div className="grid grid-cols-3 gap-3">
        {tones.map((t) => {
          const Icon = t.icon;
          const isActive = selectedTone === t.id;
          return (
            <button
              key={t.id}
              onClick={() => onToneSelect(t.id)}
              className={`flex flex-col items-center justify-center p-3 rounded-lg border transition-all space-y-2 group ${
                isActive 
                  ? "bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/20" 
                  : "bg-secondary/20 border-border/40 hover:border-primary/40 text-muted-foreground"
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? "text-primary-foreground" : "group-hover:text-primary transition-colors"}`} />
              <div className="text-center">
                <span className="block text-[10px] font-bold uppercase tracking-tighter">{t.label}</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
