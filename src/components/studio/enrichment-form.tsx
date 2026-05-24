
"use client";

import React from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Globe, Linkedin, Search, Loader2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface EnrichmentFormProps {
  onSubmit: (linkedin: string, company: string) => void;
  isLoading: boolean;
}

export function EnrichmentForm({ onSubmit, isLoading }: EnrichmentFormProps) {
  const [linkedin, setLinkedin] = React.useState("");
  const [company, setCompany] = React.useState("");

  return (
    <Card className="bg-secondary/20 border-border/40 shadow-xl overflow-hidden">
      <CardContent className="p-6 space-y-6">
        <div className="space-y-2">
          <h3 className="text-sm font-body uppercase tracking-widest text-muted-foreground">One-Touch Enrichment</h3>
          <p className="text-xs text-muted-foreground italic">Connect the prospect context to feed the weaver engine.</p>
        </div>

        <div className="space-y-4">
          <div className="relative group">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors">
              <Linkedin className="w-4 h-4" />
            </div>
            <Input
              placeholder="LinkedIn Profile URL"
              value={linkedin}
              onChange={(e) => setLinkedin(e.target.value)}
              className="pl-10 bg-background/50 border-secondary focus:ring-primary/20"
            />
          </div>

          <div className="relative group">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors">
              <Globe className="w-4 h-4" />
            </div>
            <Input
              placeholder="Company Website URL"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className="pl-10 bg-background/50 border-secondary focus:ring-primary/20"
            />
          </div>
        </div>

        <Button 
          onClick={() => onSubmit(linkedin, company)} 
          disabled={isLoading || (!linkedin && !company)}
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-body font-semibold tracking-wide"
        >
          {isLoading ? (
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
          ) : (
            <Search className="w-4 h-4 mr-2" />
          )}
          {isLoading ? "Weaving Context..." : "Enrich Prospect"}
        </Button>
      </CardContent>
    </Card>
  );
}
