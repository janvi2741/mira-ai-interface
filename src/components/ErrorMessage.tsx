import { AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
}

const ErrorMessage = ({ message, onRetry }: ErrorMessageProps) => {
  return (
    <div className="flex items-start gap-3 animate-message-in">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-destructive/10">
        <AlertCircle className="h-5 w-5 text-destructive" />
      </div>
      <div className="flex flex-col gap-3 rounded-2xl rounded-tl-md bg-destructive/5 border border-destructive/20 px-5 py-4 max-w-[80%]">
        <p className="text-sm text-foreground/80">
          {message}
        </p>
        {onRetry && (
          <Button
            variant="outline"
            size="sm"
            onClick={onRetry}
            className="w-fit gap-2 text-xs border-destructive/30 hover:bg-destructive/10"
          >
            <RefreshCw className="h-3 w-3" />
            Try again
          </Button>
        )}
      </div>
    </div>
  );
};

export default ErrorMessage;
