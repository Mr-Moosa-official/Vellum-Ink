
"use client";

import React from "react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Copy, Sparkles, Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface EditorProps {
  content: string;
  onContentChange: (val: string) => void;
  isRephrasing?: boolean;
}

export function Editor({ content, onContentChange, isRephrasing }: EditorProps) {
  const { toast } = useToast();
  const [copied, setCopied] = React.useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast({
        variant: "destructive",
        title: "Copy failed",
        description: "Could not copy to clipboard.",
      });
    }
  };

  return (
    <div className="flex flex-col h-full space-y-4">
      <div className="flex items-center justify-between px-1">
        <h2 className="text-xl font-headline italic text-primary">Live Draft Studio</h2>
        <Button
          variant="ghost"
          size="sm"
          className="text-muted-foreground hover:text-primary transition-colors"
          onClick={handleCopy}
        >
          {copied ? <Check className="w-4 h-4 mr-2" /> : <Copy className="w-4 h-4 mr-2" />}
          {copied ? "Copied" : "Copy for Client"}
        </Button>
      </div>
      
      <div className="relative flex-1 group">
        <Textarea
          value={content}
          onChange={(e) => onContentChange(e.target.value)}
          placeholder="Begin your masterpiece here or enrich your draft with AI insights..."
          className="h-full min-h-[400px] bg-secondary/30 border-secondary/50 focus:border-primary/50 text-lg font-headline leading-relaxed resize-none p-8 rounded-xl shadow-inner transition-all"
        />
        {isRephrasing && (
          <div className="absolute inset-0 bg-background/40 backdrop-blur-sm flex items-center justify-center rounded-xl animate-in fade-in duration-500">
            <div className="flex flex-col items-center space-y-3">
              <Sparkles className="w-8 h-8 text-accent animate-pulse" />
              <p className="text-accent font-headline italic">Recrafting your message...</p>
            </div>
          </div>
        )}
      </div>

      <div className="flex items-center gap-2 text-xs text-muted-foreground px-2">
        <span className="w-2 h-2 rounded-full bg-accent/50 animate-pulse" />
        <span className="font-body uppercase tracking-widest">Autosaved to memory</span>
      </div>
    </div>
  );
}
