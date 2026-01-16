import { Brain, Sparkles } from "lucide-react";

const ChatHeader = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <div className="container flex h-16 items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-3">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-primary shadow-mira">
            <Brain className="h-5 w-5 text-primary-foreground" />
            <div className="absolute -right-1 -top-1 h-3 w-3 rounded-full bg-mira-cyan animate-pulse-subtle" />
          </div>
          <div className="flex flex-col">
            <h1 className="font-display text-xl font-bold tracking-tight text-foreground">
              MIRA
            </h1>
            <p className="text-xs text-muted-foreground">
              Multilingual Intelligent RAG Assistant
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-2 rounded-full bg-muted/50 px-4 py-2">
          <Sparkles className="h-4 w-4 text-mira-cyan" />
          <span className="text-sm font-medium text-foreground/80">
            Reasoned answers, in your language.
          </span>
        </div>
      </div>
    </header>
  );
};

export default ChatHeader;
