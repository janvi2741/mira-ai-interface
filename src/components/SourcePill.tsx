import { ExternalLink, FileText } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface SourcePillProps {
  title: string;
  url?: string;
  summary: string;
  credibility: "high" | "medium" | "low";
}

const credibilityColors = {
  high: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
  medium: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
  low: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
};

const SourcePill = ({ title, url, summary, credibility }: SourcePillProps) => {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button className="source-pill group">
          <FileText className="h-3 w-3" />
          <span className="max-w-[120px] truncate">{title}</span>
          {url && (
            <ExternalLink className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
          )}
        </button>
      </TooltipTrigger>
      <TooltipContent 
        side="top" 
        className="max-w-xs p-3 bg-card border border-border shadow-mira-lg"
      >
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="font-semibold text-sm text-foreground">{title}</span>
            <span className={`text-xs px-2 py-0.5 rounded-full ${credibilityColors[credibility]}`}>
              {credibility} credibility
            </span>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">
            {summary}
          </p>
          {url && (
            <a 
              href={url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-xs text-mira-cyan hover:underline flex items-center gap-1"
            >
              View source <ExternalLink className="h-3 w-3" />
            </a>
          )}
        </div>
      </TooltipContent>
    </Tooltip>
  );
};

export default SourcePill;
