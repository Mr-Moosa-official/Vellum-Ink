
"use client";

import React from "react";
import { Target, Info } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface MilestoneSummaryProps {
  summary: string;
  milestones: string[];
}

export function MilestoneSummary({ summary, milestones }: MilestoneSummaryProps) {
  if (!summary && milestones.length === 0) return null;

  return (
    <div className="space-y-6 animate-in fade-in duration-1000">
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <Info className="w-4 h-4 text-primary" />
          <h3 className="text-sm font-body uppercase tracking-widest text-muted-foreground">Context Weaver Insights</h3>
        </div>
        <div className="p-4 rounded-lg bg-primary/5 border border-primary/20 border-l-4 border-l-primary">
          <p className="text-sm text-foreground/90 leading-relaxed font-body italic">
            "{summary}"
          </p>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <Target className="w-4 h-4 text-accent" />
          <h3 className="text-sm font-body uppercase tracking-widest text-muted-foreground">Key Milestones</h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {milestones.map((m, idx) => (
            <Badge key={idx} variant="secondary" className="bg-secondary/40 hover:bg-secondary/60 text-[10px] uppercase tracking-wider font-semibold py-1 px-3 border border-border/40">
              {m}
            </Badge>
          ))}
        </div>
      </div>
    </div>
  );
}
