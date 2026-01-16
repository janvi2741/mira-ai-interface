import { useState, useRef, useEffect } from "react";
import ChatHeader from "@/components/ChatHeader";
import ChatInput from "@/components/ChatInput";
import ChatMessage from "@/components/ChatMessage";
import ThinkingIndicator from "@/components/ThinkingIndicator";
import ReasoningToggle from "@/components/ReasoningToggle";
import WelcomeScreen from "@/components/WelcomeScreen";
import ErrorMessage from "@/components/ErrorMessage";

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

interface UserMessage {
  id: string;
  type: "user";
  content: string;
  language?: { name: string; flag: string };
}

interface AIMessage {
  id: string;
  type: "ai";
  answer: string;
  reasoningSummary: string;
  sources: Source[];
  responseTime: number;
  reasoning?: ReasoningData;
}

interface ErrorMessageType {
  id: string;
  type: "error";
  message: string;
}

type Message = UserMessage | AIMessage | ErrorMessageType;

// Language detection simulation
const detectLanguage = (text: string): { name: string; flag: string } => {
  const hindiPattern = /[\u0900-\u097F]/;
  const spanishPattern = /[áéíóúüñ¿¡]/i;
  const frenchPattern = /[àâçéèêëîïôùûüÿœæ]/i;
  const germanPattern = /[äöüß]/i;
  const japanesePattern = /[\u3040-\u309F\u30A0-\u30FF]/;
  const chinesePattern = /[\u4E00-\u9FFF]/;
  const arabicPattern = /[\u0600-\u06FF]/;
  
  if (hindiPattern.test(text)) return { name: "Hindi", flag: "🇮🇳" };
  if (japanesePattern.test(text)) return { name: "Japanese", flag: "🇯🇵" };
  if (chinesePattern.test(text)) return { name: "Chinese", flag: "🇨🇳" };
  if (arabicPattern.test(text)) return { name: "Arabic", flag: "🇸🇦" };
  if (spanishPattern.test(text)) return { name: "Spanish", flag: "🇪🇸" };
  if (frenchPattern.test(text)) return { name: "French", flag: "🇫🇷" };
  if (germanPattern.test(text)) return { name: "German", flag: "🇩🇪" };
  return { name: "English", flag: "🇺🇸" };
};

// Simulated AI response
const generateMockResponse = (): Omit<AIMessage, "id" | "type"> => {
  return {
    answer: "Quantum computing is a revolutionary approach to computation that leverages the principles of quantum mechanics. Unlike classical computers that use bits (0 or 1), quantum computers use qubits which can exist in superposition—being both 0 and 1 simultaneously. This enables quantum computers to process vast amounts of information in parallel, making them exceptionally powerful for specific tasks like cryptography, drug discovery, and optimization problems. Major companies like IBM, Google, and Microsoft are investing heavily in this technology.",
    reasoningSummary: "I analyzed multiple academic sources and recent publications to provide a comprehensive yet accessible explanation. The response synthesizes information from peer-reviewed journals and trusted technology publications, focusing on accuracy and clarity.",
    sources: [
      {
        title: "Nature - Quantum Computing Review",
        url: "https://nature.com",
        summary: "Comprehensive review of quantum computing principles and recent breakthroughs in the field.",
        credibility: "high",
      },
      {
        title: "IBM Research Blog",
        url: "https://research.ibm.com",
        summary: "Technical documentation on quantum hardware and software developments.",
        credibility: "high",
      },
      {
        title: "MIT Technology Review",
        url: "https://technologyreview.com",
        summary: "Analysis of quantum computing's potential impact on various industries.",
        credibility: "medium",
      },
    ],
    responseTime: 1.8,
    reasoning: {
      retrievedSnippets: [
        "Quantum computers harness quantum mechanical phenomena such as superposition and entanglement to process information.",
        "Recent experiments have demonstrated quantum advantage in specific computational tasks.",
        "The quantum computing market is projected to reach $65 billion by 2030.",
      ],
      commonsenseFacts: [
        "Computers process information using fundamental units (bits/qubits).",
        "More processing power enables solving more complex problems.",
        "Technology investments indicate industry confidence in future potential.",
      ],
    },
  };
};

const Index = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showReasoning, setShowReasoning] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSend = async (content: string) => {
    const userMessage: UserMessage = {
      id: Date.now().toString(),
      type: "user",
      content,
      language: detectLanguage(content),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000 + Math.random() * 1000));

    const mockResponse = generateMockResponse();
    const aiMessage: AIMessage = {
      id: (Date.now() + 1).toString(),
      type: "ai",
      ...mockResponse,
    };

    setMessages((prev) => [...prev, aiMessage]);
    setIsLoading(false);
  };

  const handleRetry = () => {
    const lastUserMessage = [...messages].reverse().find((m) => m.type === "user") as UserMessage | undefined;
    if (lastUserMessage) {
      setMessages((prev) => prev.filter((m) => m.type !== "error"));
      handleSend(lastUserMessage.content);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <ChatHeader />
      
      <main className="flex-1 container max-w-4xl px-4 py-6">
        {/* Reasoning Toggle */}
        <div className="flex justify-end mb-4">
          <ReasoningToggle enabled={showReasoning} onToggle={setShowReasoning} />
        </div>

        {/* Chat Area */}
        <div className="min-h-[calc(100vh-300px)] space-y-6">
          {messages.length === 0 && !isLoading && <WelcomeScreen />}
          
          {messages.map((message) => {
            if (message.type === "error") {
              return (
                <ErrorMessage
                  key={message.id}
                  message={message.message}
                  onRetry={handleRetry}
                />
              );
            }
            
            if (message.type === "user") {
              return (
                <ChatMessage
                  key={message.id}
                  type="user"
                  content={message.content}
                  language={message.language}
                />
              );
            }
            
            return (
              <ChatMessage
                key={message.id}
                type="ai"
                answer={message.answer}
                reasoningSummary={message.reasoningSummary}
                sources={message.sources}
                responseTime={message.responseTime}
                showReasoning={showReasoning}
                reasoning={message.reasoning}
              />
            );
          })}
          
          {isLoading && <ThinkingIndicator />}
          
          <div ref={messagesEndRef} />
        </div>
      </main>

      {/* Input Area */}
      <div className="sticky bottom-0 border-t border-border/50 bg-background/80 backdrop-blur-xl">
        <div className="container max-w-4xl px-4 py-4">
          <ChatInput onSend={handleSend} isLoading={isLoading} />
        </div>
      </div>
    </div>
  );
};

export default Index;
