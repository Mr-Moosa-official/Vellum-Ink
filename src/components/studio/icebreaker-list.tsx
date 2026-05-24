
"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { MessageSquare, Plus, Check } from "lucide-react";

interface IcebreakerListProps {
  icebreakers: string[];
  onSelect: (hook: string) => void;
  selectedHook?: string;
}

export function IcebreakerList({ icebreakers, onSelect, selectedHook }: IcebreakerListProps) {
  if (icebreakers.length === 0) return null;

  return (
    <div className="space-y-4 animate-in slide-in-from-bottom-4 duration-1000">
      <div className="flex items-center gap-2">
        <MessageSquare className="w-4 h-4 text-accent" />
        <h3 className="text-sm font-body uppercase tracking-widest text-muted-foreground">Bespoke Icebreakers</h3>
      </div>
      
      <div className="grid gap-3">
        {icebreakers.map((hook, idx) => (
          <div
            key={idx}
            className={`group relative p-4 rounded-lg border text-sm transition-all cursor-pointer ${
              selectedHook === hook 
                ? "bg-accent/10 border-accent/50 text-accent" 
                : "bg-secondary/10 border-border/40 hover:border-primary/40 text-muted-foreground hover:text-foreground"
            }`}
            onClick={() => onSelect(hook)}
          >
            <p className="font-headline italic leading-relaxed pr-8">{hook}</p>
            <div className="absolute top-4 right-4 text-accent opacity-0 group-hover:opacity-100 transition-opacity">
              {selectedHook === hook ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
