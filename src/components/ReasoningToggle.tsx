import { Switch } from "@/components/ui/switch";
import { Brain, Eye } from "lucide-react";

interface ReasoningToggleProps {
  enabled: boolean;
  onToggle: (enabled: boolean) => void;
}

const ReasoningToggle = ({ enabled, onToggle }: ReasoningToggleProps) => {
  return (
    <div className="flex items-center gap-3 rounded-xl bg-muted/50 px-4 py-2.5 border border-border/50">
      <div className="flex items-center gap-2">
        {enabled ? (
          <Eye className="h-4 w-4 text-mira-cyan" />
        ) : (
          <Brain className="h-4 w-4 text-muted-foreground" />
        )}
        <span className="text-sm font-medium text-foreground/80">
          Show AI Reasoning
        </span>
      </div>
      <Switch 
        checked={enabled} 
        onCheckedChange={onToggle}
        className="data-[state=checked]:bg-mira-cyan"
      />
    </div>
  );
};

export default ReasoningToggle;
