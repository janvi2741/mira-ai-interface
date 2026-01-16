import { Brain, Globe, Sparkles, Shield } from "lucide-react";

const features = [
  {
    icon: Globe,
    title: "Multilingual",
    description: "Ask in any language",
  },
  {
    icon: Brain,
    title: "Reasoned",
    description: "Transparent AI thinking",
  },
  {
    icon: Shield,
    title: "Credible",
    description: "Verified sources",
  },
  {
    icon: Sparkles,
    title: "Intelligent",
    description: "RAG-powered answers",
  },
];

const WelcomeScreen = () => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 animate-fade-up">
      <div className="relative mb-8">
        <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-primary shadow-mira-lg">
          <Brain className="h-10 w-10 text-primary-foreground" />
        </div>
        <div className="absolute -right-2 -top-2 h-6 w-6 rounded-full bg-mira-cyan animate-float shadow-glow" />
      </div>
      
      <h2 className="font-display text-3xl font-bold text-foreground mb-3 text-center">
        Welcome to MIRA
      </h2>
      <p className="text-muted-foreground text-center max-w-md mb-10">
        Your Multilingual Intelligent RAG Assistant. Ask complex questions in any language and get reasoned, source-backed answers.
      </p>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-2xl">
        {features.map((feature, i) => (
          <div 
            key={feature.title}
            className="mira-card p-4 flex flex-col items-center text-center gap-2 hover:shadow-mira-lg transition-shadow duration-300"
            style={{ animationDelay: `${i * 100}ms` }}
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-mira-cyan/10">
              <feature.icon className="h-5 w-5 text-mira-cyan" />
            </div>
            <h3 className="font-semibold text-sm text-foreground">{feature.title}</h3>
            <p className="text-xs text-muted-foreground">{feature.description}</p>
          </div>
        ))}
      </div>
      
      <div className="mt-10 text-center">
        <p className="text-sm text-muted-foreground">
          Try asking: <span className="text-mira-cyan font-medium">"क्वांटम कंप्यूटिंग क्या है?"</span>
        </p>
      </div>
    </div>
  );
};

export default WelcomeScreen;
