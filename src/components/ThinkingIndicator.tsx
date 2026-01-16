import { Brain, Sparkles } from "lucide-react";

const ThinkingIndicator = () => {
  return (
    <div className="flex items-start gap-3 animate-message-in">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 animate-thinking">
        <Brain className="h-5 w-5 text-primary" />
      </div>
      <div className="flex flex-col gap-2 rounded-2xl rounded-tl-md bg-ai-bubble border border-border/50 px-5 py-4 shadow-mira">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <span className="h-2 w-2 rounded-full bg-mira-cyan animate-pulse" style={{ animationDelay: "0ms" }} />
            <span className="h-2 w-2 rounded-full bg-mira-cyan animate-pulse" style={{ animationDelay: "150ms" }} />
            <span className="h-2 w-2 rounded-full bg-mira-cyan animate-pulse" style={{ animationDelay: "300ms" }} />
          </div>
          <span className="text-sm text-muted-foreground flex items-center gap-2">
            <Sparkles className="h-3.5 w-3.5 text-mira-cyan" />
            AI is reasoning...
          </span>
        </div>
      </div>
    </div>
  );
};

export default ThinkingIndicator;
