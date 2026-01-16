import { Globe } from "lucide-react";

interface LanguageBadgeProps {
  language: string;
  flag: string;
}

const LanguageBadge = ({ language, flag }: LanguageBadgeProps) => {
  return (
    <div className="inline-flex items-center gap-2 rounded-full bg-mira-cyan/10 px-3 py-1.5 text-sm animate-scale-in">
      <Globe className="h-3.5 w-3.5 text-mira-cyan" />
      <span className="font-medium text-foreground/80">
        Detected: {language}
      </span>
      <span className="text-base">{flag}</span>
    </div>
  );
};

export default LanguageBadge;
