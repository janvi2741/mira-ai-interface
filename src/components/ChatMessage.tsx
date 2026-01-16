import { User, Brain } from "lucide-react";
import ResponseCard from "./ResponseCard";
import LanguageBadge from "./LanguageBadge";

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

interface UserMessageProps {
  type: "user";
  content: string;
  language?: { name: string; flag: string };
}

interface AIMessageProps {
  type: "ai";
  answer: string;
  reasoningSummary: string;
  sources: Source[];
  responseTime: number;
  showReasoning: boolean;
  reasoning?: ReasoningData;
}

type ChatMessageProps = UserMessageProps | AIMessageProps;

const ChatMessage = (props: ChatMessageProps) => {
  if (props.type === "user") {
    return (
      <div className="flex items-start gap-3 justify-end animate-message-in">
        <div className="flex flex-col items-end gap-2 max-w-[80%]">
          {props.language && (
            <LanguageBadge language={props.language.name} flag={props.language.flag} />
          )}
          <div className="rounded-2xl rounded-tr-md bg-user-bubble px-5 py-3 shadow-mira">
            <p className="text-user-bubble-foreground">{props.content}</p>
          </div>
        </div>
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary">
          <User className="h-5 w-5 text-primary-foreground" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-start gap-3 animate-message-in">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-mira-cyan/10">
        <Brain className="h-5 w-5 text-mira-cyan" />
      </div>
      <div className="flex-1 max-w-[90%]">
        <ResponseCard
          answer={props.answer}
          reasoningSummary={props.reasoningSummary}
          sources={props.sources}
          responseTime={props.responseTime}
          showReasoning={props.showReasoning}
          reasoning={props.reasoning}
        />
      </div>
    </div>
  );
};

export default ChatMessage;
