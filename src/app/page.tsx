
"use client";

import React from "react";
import { personalizedContextExtraction } from "@/ai/flows/personalized-context-extraction";
import { generateIcebreakers } from "@/ai/flows/icebreaker-generation";
import { toneRephrasing } from "@/ai/flows/tone-rephrasing";
import { EnrichmentForm } from "@/components/studio/enrichment-form";
import { Editor } from "@/components/studio/editor";
import { MilestoneSummary } from "@/components/studio/milestone-summary";
import { IcebreakerList } from "@/components/studio/icebreaker-list";
import { ToneSelector } from "@/components/studio/tone-selector";
import { useToast } from "@/hooks/use-toast";
import { ScrollArea } from "@/components/ui/scroll-area";
import { PenTool, Sparkles, Command } from "lucide-react";
import { Toaster } from "@/components/ui/toaster";

export default function VellumInkStudio() {
  const { toast } = useToast();
  const [isEnriching, setIsEnriching] = React.useState(false);
  const [isRephrasing, setIsRephrasing] = React.useState(false);
  
  const [context, setContext] = React.useState<{ summary: string; milestones: string[] } | null>(null);
  const [icebreakers, setIcebreakers] = React.useState<string[]>([]);
  const [emailBody, setEmailBody] = React.useState("");
  const [selectedTone, setSelectedTone] = React.useState<'empathetic' | 'technical' | 'executive' | undefined>();

  const handleEnrich = async (linkedin: string, company: string) => {
    setIsEnriching(true);
    try {
      const data = await personalizedContextExtraction({ linkedinProfileUrl: linkedin, companyUrl: company });
      setContext(data);
      
      const hooks = await generateIcebreakers({ prospectContext: data.summary });
      setIcebreakers(hooks.icebreakers);
      
      toast({
        title: "Prospect Weaved",
        description: "Fresh insights and icebreakers generated successfully.",
      });
    } catch (err) {
      toast({
        variant: "destructive",
        title: "Weaving Failed",
        description: "We couldn't reach the prospect profiles. Try another URL.",
      });
    } finally {
      setIsEnriching(false);
    }
  };

  const handleToneDial = async (tone: 'empathetic' | 'technical' | 'executive') => {
    if (!emailBody) {
      toast({
        title: "No Draft Found",
        description: "Please write or generate an email body first.",
      });
      return;
    }
    
    setSelectedTone(tone);
    setIsRephrasing(true);
    try {
      const result = await toneRephrasing({ emailBody, tone });
      setEmailBody(result.rephrasedEmail);
    } catch (err) {
      toast({
        variant: "destructive",
        title: "Rephrasing Error",
        description: "The AI was unable to rephrase your email at this time.",
      });
    } finally {
      setIsRephrasing(false);
    }
  };

  const handleSelectHook = (hook: string) => {
    const newBody = `${hook}\n\n${emailBody}`;
    setEmailBody(newBody);
    toast({
      description: "Hook merged into your draft studio.",
    });
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Toaster />
      {/* Header */}
      <header className="h-16 border-b border-border/40 px-6 flex items-center justify-between bg-card/50 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center border border-primary/30">
            <PenTool className="text-primary w-5 h-5" />
          </div>
          <h1 className="font-headline text-2xl italic tracking-tight bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Vellum Ink</h1>
        </div>
        
        <div className="flex items-center gap-4 text-xs font-body uppercase tracking-widest text-muted-foreground">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-border/40 bg-secondary/20">
            <Sparkles className="w-3 h-3 text-accent" />
            <span>AI Ready</span>
          </div>
          <div className="flex items-center gap-2">
            <Command className="w-3 h-3" />
            <span>Dashboard</span>
          </div>
        </div>
      </header>

      {/* Main Dual-Pane Layout */}
      <main className="flex-1 flex overflow-hidden">
        {/* Left Pane: Controls & Insights */}
        <aside className="w-[450px] border-r border-border/40 bg-card/20 overflow-hidden flex flex-col">
          <ScrollArea className="flex-1 p-8 space-y-12">
            <div className="space-y-12 pb-12">
              <EnrichmentForm onSubmit={handleEnrich} isLoading={isEnriching} />
              
              {context && (
                <MilestoneSummary summary={context.summary} milestones={context.milestones} />
              )}
              
              {icebreakers.length > 0 && (
                <IcebreakerList icebreakers={icebreakers} onSelect={handleSelectHook} />
              )}
              
              <ToneSelector onToneSelect={handleToneDial} selectedTone={selectedTone} />
            </div>
          </ScrollArea>
        </aside>

        {/* Right Pane: Live Draft Studio */}
        <section className="flex-1 p-8 bg-background relative overflow-hidden flex flex-col">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
          
          <div className="flex-1 max-w-4xl mx-auto w-full">
            <Editor 
              content={emailBody} 
              onContentChange={setEmailBody} 
              isRephrasing={isRephrasing}
            />
          </div>
          
          <footer className="mt-8 pt-6 border-t border-border/20 flex justify-between items-center opacity-50 text-[10px] uppercase tracking-[0.2em] font-body text-muted-foreground">
            <div>Precision Correspondence System v1.0</div>
            <div>&copy; 2024 Vellum Ink. All Rights Reserved.</div>
          </footer>
        </section>
      </main>
    </div>
  );
}
