import { useState } from "react";
import { ChevronDown, ChevronUp, Copy, Check, Clock, Lightbulb, BookOpen, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import SourcePill from "./SourcePill";

interface Source {
  title: string;
  url?: string;
  summary: string;
  credibility: "high" | "medium" | "low";
}

interface ReasoningData {
  retrievedSnippets: string[];
  commonsenseFacts: string[];
}

interface ResponseCardProps {
  answer: string;
  reasoningSummary: string;
  sources: Source[];
  responseTime: number;
  showReasoning: boolean;
  reasoning?: ReasoningData;
}

const highlightKeywords = (text: string): React.ReactNode => {
  const keywords = ["important", "key", "significant", "critical", "essential", "notable", "primary", "major"];
  const regex = new RegExp(`\\b(${keywords.join("|")})\\b`, "gi");
  
  const parts = text.split(regex);
  
  return parts.map((part, index) => {
    if (keywords.some(kw => kw.toLowerCase() === part.toLowerCase())) {
      return (
        <span key={index} className="keyword-highlight">
          {part}
        </span>
      );
    }
    return part;
  });
};

const ResponseCard = ({ 
  answer, 
  reasoningSummary, 
  sources, 
  responseTime,
  showReasoning,
  reasoning 
}: ResponseCardProps) => {
  const [expandedSections, setExpandedSections] = useState({
    answer: true,
    reasoning: true,
    sources: true,
  });
  const [copied, setCopied] = useState(false);

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const copyAnswer = async () => {
    await navigator.clipboard.writeText(answer);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full space-y-3 animate-success">
      {/* Answer Section */}
      <div className="mira-card overflow-hidden">
        <button
          onClick={() => toggleSection("answer")}
          className="flex w-full items-center justify-between p-4 hover:bg-muted/30 transition-colors"
        >
          <div className="flex items-center gap-2">
            <Lightbulb className="h-4 w-4 text-mira-cyan" />
            <span className="font-semibold text-foreground">Answer</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="h-3 w-3" />
              {responseTime.toFixed(1)}s
            </span>
            {expandedSections.answer ? (
              <ChevronUp className="h-4 w-4 text-muted-foreground" />
            ) : (
              <ChevronDown className="h-4 w-4 text-muted-foreground" />
            )}
          </div>
        </button>
        
        {expandedSections.answer && (
          <div className="border-t border-border/50 p-4 animate-slide-up">
            <p className="text-foreground/90 leading-relaxed mb-4">
              {highlightKeywords(answer)}
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={copyAnswer}
              className="gap-2 text-xs"
            >
              {copied ? (
                <>
                  <Check className="h-3 w-3 text-emerald-500" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" />
                  Copy answer
                </>
              )}
            </Button>
          </div>
        )}
      </div>

      {/* Reasoning Summary Section */}
      <div className="mira-card overflow-hidden">
        <button
          onClick={() => toggleSection("reasoning")}
          className="flex w-full items-center justify-between p-4 hover:bg-muted/30 transition-colors"
        >
          <div className="flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-mira-indigo" />
            <span className="font-semibold text-foreground">Reasoning Summary</span>
          </div>
          {expandedSections.reasoning ? (
            <ChevronUp className="h-4 w-4 text-muted-foreground" />
          ) : (
            <ChevronDown className="h-4 w-4 text-muted-foreground" />
          )}
        </button>
        
        {expandedSections.reasoning && (
          <div className="border-t border-border/50 p-4 animate-slide-up space-y-4">
            <p className="text-foreground/80 text-sm leading-relaxed">
              {reasoningSummary}
            </p>
            
            {showReasoning && reasoning && (
              <div className="space-y-3">
                {reasoning.retrievedSnippets.length > 0 && (
                  <div className="reasoning-box">
                    <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                      Retrieved Document Snippets
                    </h4>
                    <ul className="space-y-2">
                      {reasoning.retrievedSnippets.map((snippet, i) => (
                        <li key={i} className="text-sm text-foreground/70 pl-3 border-l-2 border-mira-cyan/30">
                          {snippet}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                
                {reasoning.commonsenseFacts.length > 0 && (
                  <div className="reasoning-box">
                    <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                      Commonsense Facts Used
                    </h4>
                    <ul className="space-y-2">
                      {reasoning.commonsenseFacts.map((fact, i) => (
                        <li key={i} className="text-sm text-foreground/70 pl-3 border-l-2 border-mira-indigo-light/30">
                          {fact}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Sources Section */}
      <div className="mira-card overflow-hidden">
        <button
          onClick={() => toggleSection("sources")}
          className="flex w-full items-center justify-between p-4 hover:bg-muted/30 transition-colors"
        >
          <div className="flex items-center gap-2">
            <FileText className="h-4 w-4 text-muted-foreground" />
            <span className="font-semibold text-foreground">Sources Used</span>
            <span className="text-xs text-muted-foreground">({sources.length})</span>
          </div>
          {expandedSections.sources ? (
            <ChevronUp className="h-4 w-4 text-muted-foreground" />
          ) : (
            <ChevronDown className="h-4 w-4 text-muted-foreground" />
          )}
        </button>
        
        {expandedSections.sources && (
          <div className="border-t border-border/50 p-4 animate-slide-up">
            <div className="flex flex-wrap gap-2">
              {sources.map((source, i) => (
                <SourcePill
                  key={i}
                  title={source.title}
                  url={source.url}
                  summary={source.summary}
                  credibility={source.credibility}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResponseCard;
