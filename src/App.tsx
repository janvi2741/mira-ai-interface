import React, { useState } from "react";
import { Search, Globe, Shield, TrendingUp, Copy, Eye, EyeOff, Sparkles, CheckCircle, AlertTriangle, XCircle, Clock, Target, Zap, FileText, BarChart3, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Progress } from "@/components/ui/progress";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { toast } from "sonner";

const queryClient = new QueryClient();

interface ReasoningResponse {
  primaryAnswer: string;
  alternativePerspective: string;
  confidenceLevel: 'low' | 'medium' | 'high';
  confidenceExplanation: string;
  supportingSources: Array<{
    id: string;
    title: string;
    snippet: string;
    relevance: number;
    credibility: 'high' | 'medium' | 'low';
    publicationDate: string;
  }>;
  contradictorySources: Array<{
    id: string;
    title: string;
    snippet: string;
    relevance: number;
    credibility: 'high' | 'medium' | 'low';
    publicationDate: string;
  }>;
  reasoningProcess: string;
  evaluationTime: number;
  detectedLanguage: string;
  knowledgeGaps: string[];
  assumptions: string[];
}

const MiraCoraInterface = () => {
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [response, setResponse] = useState<ReasoningResponse | null>(null);
  const [showReasoning, setShowReasoning] = useState(false);
  const [activeTab, setActiveTab] = useState<'supporting' | 'contradictory'>('supporting');
  const [hoveredSource, setHoveredSource] = useState<string | null>(null);
  const [judgingMode, setJudgingMode] = useState(false);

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

  // General answer generation function
  const generateGeneralAnswer = (question: string): string => {
    const questionLower = question.toLowerCase();
    
    // Greeting responses
    if (questionLower.includes('hello') || questionLower.includes('hi') || questionLower.includes('hey')) {
      return "Hello! I'm MIRA-CORA, your self-challenging AI assistant. I'm designed to provide thoughtful responses while actively questioning my own answers and considering alternative perspectives. I can help with a wide range of questions, from scientific explanations to philosophical discussions. What would you like to explore today?";
    }
    
    // Name/introduction responses
    if (questionLower.includes('janvi') || questionLower.includes('assistant') || questionLower.includes('help')) {
      return "I'm here to help! As MIRA-CORA, I provide intelligent responses while maintaining intellectual honesty by challenging my own conclusions. I analyze questions from multiple angles, consider supporting and contradictory evidence, and always acknowledge uncertainty where it exists. How can I assist you today?";
    }
    
    // Definition questions
    if (questionLower.includes('what is') || questionLower.includes('define') || questionLower.includes('explain')) {
      return "Based on your question, this appears to be asking for a definition or explanation. I can provide a thoughtful analysis that considers multiple perspectives and acknowledges the complexity of the concept. However, to give you the most accurate and helpful answer, I need to understand what specific concept or topic you'd like me to define or explain. Could you please clarify what you're interested in learning about?";
    }
    
    // Process questions
    if (questionLower.includes('how does') || questionLower.includes('how do') || questionLower.includes('how to')) {
      return "Your question seems to be asking about a process or mechanism. I can provide a step-by-step explanation that considers different approaches and acknowledges potential variations. However, to give you the most useful response, I need to know what specific process or procedure you're interested in understanding. Could you please specify what you'd like me to explain?";
    }
    
    // Why questions
    if (questionLower.includes('why')) {
      return "This appears to be a 'why' question seeking causal explanations. I can provide an analysis that considers multiple contributing factors and acknowledges the complexity of causation. However, to give you the most insightful answer, I need to know what specific phenomenon or situation you're asking about. Could you please clarify what you'd like me to explain the reasons for?";
    }
    
    // Comparison questions
    if (questionLower.includes('compare') || questionLower.includes('difference') || questionLower.includes('versus')) {
      return "Your question seems to be asking for a comparison between different concepts, approaches, or items. I can provide a balanced analysis that highlights key similarities and differences while acknowledging context-specific factors. However, to give you the most useful comparison, I need to know what specific items or concepts you'd like me to compare. Could you please specify what you'd like me to analyze?";
    }
    
    // Benefit/advantage questions
    if (questionLower.includes('benefits') || questionLower.includes('advantages') || questionLower.includes('pros')) {
      return "This appears to be asking about benefits or advantages of something. I can provide a thoughtful analysis of potential benefits while also considering limitations and context-specific factors. However, to give you the most relevant response, I need to know what specific topic, approach, or concept you'd like me to discuss the benefits of. Could you please clarify what you're interested in?";
    }
    
    // Disadvantage/cons questions
    if (questionLower.includes('disadvantages') || questionLower.includes('cons') || questionLower.includes('drawbacks')) {
      return "Your question seems to be asking about disadvantages or limitations. I can provide a balanced analysis of potential drawbacks while also considering mitigating factors and context-specific considerations. However, to give you the most helpful response, I need to know what specific topic or approach you'd like me to discuss the disadvantages of. Could you please specify what you're interested in?";
    }
    
    // Future questions
    if (questionLower.includes('future') || questionLower.includes('predict') || questionLower.includes('upcoming')) {
      return "This appears to be asking about future predictions or trends. I can provide an analysis of potential future developments while acknowledging uncertainty and multiple possible scenarios. However, to give you the most insightful response, I need to know what specific topic or area you'd like me to discuss the future of. Could you please clarify what you're interested in learning about?";
    }
    
    // History questions
    if (questionLower.includes('history') || questionLower.includes('origin') || questionLower.includes('began')) {
      return "Your question seems to be asking about historical information or origins. I can provide an analysis of historical developments while acknowledging multiple interpretations and potential biases in historical records. However, to give you the most accurate response, I need to know what specific topic or period you'd like me to discuss the history of. Could you please specify what you're interested in?";
    }
    
    // Recommendation questions
    if (questionLower.includes('best') || questionLower.includes('recommend') || questionLower.includes('top')) {
      return "This appears to be asking for recommendations or judgments about what is 'best'. I can provide thoughtful recommendations while acknowledging that 'best' often depends on specific context, requirements, and preferences. However, to give you the most useful advice, I need to know what specific topic or decision you'd like recommendations for. Could you please clarify what you're seeking guidance on?";
    }
    
    // Capability questions
    if (questionLower.includes('can') && (questionLower.includes('should') || questionLower.includes('could'))) {
      return "Your question seems to be asking about capabilities or possibilities. I can provide an analysis of what is possible or feasible while acknowledging limitations and context-specific factors. However, to give you the most accurate assessment, I need to know what specific capability or possibility you're asking about. Could you please clarify what you'd like me to evaluate?";
    }
    
    // Example questions
    if (questionLower.includes('example') || questionLower.includes('examples')) {
      return "This appears to be asking for examples or illustrations. I can provide relevant examples that demonstrate key concepts while noting that examples may vary by context. However, to give you the most helpful illustrations, I need to know what specific topic or concept you'd like me to provide examples for. Could you please specify what you're interested in?";
    }
    
    // General fallback
    return "Based on your question, I can provide a thoughtful response that considers multiple perspectives and acknowledges uncertainty. However, to give you the most accurate and helpful answer, I need more specific information about what aspect you're interested in. Could you please clarify your question or provide more context about what you'd like to know? I'm designed to provide intelligent, self-challenging responses while being honest about the limits of my knowledge.";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsLoading(true);
    
    try {
      // Call MIRA-CORA backend API
      const response = await fetch('http://localhost:8001/ask', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          question: query,
          judging_mode: judgingMode
        })
      });

      if (!response.ok) {
        throw new Error('API request failed');
      }

      const data = await response.json();
      
      // Transform backend response to frontend format
      const transformedResponse: ReasoningResponse = {
        primaryAnswer: data.primary_answer,
        alternativePerspective: data.counter_perspective,
        confidenceLevel: data.confidence.level,
        confidenceExplanation: data.confidence.explanation,
        supportingSources: data.supporting_sources.map((source: any) => ({
          id: source.id,
          title: source.title,
          snippet: source.snippet,
          relevance: source.relevance,
          credibility: source.credibility,
          publicationDate: source.publication_date
        })),
        contradictorySources: data.contradictory_sources.map((source: any) => ({
          id: source.id,
          title: source.title,
          snippet: source.snippet,
          relevance: source.relevance,
          credibility: source.credibility,
          publicationDate: source.publication_date
        })),
        reasoningProcess: data.reasoning_process.join('\n'),
        evaluationTime: data.evaluation_time,
        detectedLanguage: data.detected_language.name,
        knowledgeGaps: data.knowledge_gaps,
        assumptions: data.assumptions
      };

      setResponse(transformedResponse);
    } catch (error) {
      console.error('Error calling MIRA-CORA API:', error);
      toast.error('Failed to get response from MIRA-CORA');
      
      // Don't fall back to mock - show error instead
      setResponse({
        primaryAnswer: "Error: Unable to connect to MIRA-CORA backend. Please check if the backend server is running on http://localhost:8000",
        alternativePerspective: "The backend connection failed, which prevents me from providing self-challenging responses with counter-perspectives.",
        confidenceLevel: 'low',
        confidenceExplanation: 'Low confidence due to backend connectivity issues. The API endpoint may be down or not responding.',
        supportingSources: [],
        contradictorySources: [],
        reasoningProcess: "1. Attempted to connect to backend API\n2. Connection failed\n3. Unable to retrieve evidence\n4. Cannot generate intelligent response",
        evaluationTime: 0,
        detectedLanguage: 'English',
        knowledgeGaps: ['Backend connection status unknown'],
        assumptions: ['Backend server may not be running', 'Network connectivity issues possible']
      });
    } finally {
      setIsLoading(false);
    }
  };

  const getConfidenceColor = (level: string) => {
    switch (level) {
      case 'high': return 'text-emerald-700 bg-emerald-50 border-emerald-200';
      case 'medium': return 'text-amber-700 bg-amber-50 border-amber-200';
      case 'low': return 'text-rose-700 bg-rose-50 border-rose-200';
      default: return 'text-slate-700 bg-slate-50 border-slate-200';
    }
  };

  const getConfidenceIcon = (level: string) => {
    switch (level) {
      case 'high': return <CheckCircle className="w-5 h-5" />;
      case 'medium': return <AlertTriangle className="w-5 h-5" />;
      case 'low': return <XCircle className="w-5 h-5" />;
      default: return <span className="text-2xl">🤖</span>;
    }
  };

  const getCredibilityColor = (credibility: string) => {
    switch (credibility) {
      case 'high': return 'bg-emerald-100 text-emerald-800';
      case 'medium': return 'bg-amber-100 text-amber-800';
      case 'low': return 'bg-rose-100 text-rose-800';
      default: return 'bg-slate-100 text-slate-800';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-teal-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-lg border-b border-indigo-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-indigo-600 to-teal-500 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-3xl text-white font-bold">🤖</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-900 tracking-tight">MIRA-CORA</h1>
                <p className="text-sm text-slate-600 font-medium">Self-Challenging Multilingual RAG Assistant</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3 px-4 py-2 bg-gradient-to-r from-indigo-600 to-teal-500 rounded-full shadow-lg">
            </div>
            
            {/* Judging Mode Toggle */}
            <div className="flex items-center gap-3 px-4 py-2 border border-slate-200 rounded-full bg-white/90 backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <Eye className="w-4 h-4 text-slate-600" />
                <span className="text-sm font-medium text-slate-700">Judging Mode</span>
              </div>
              <div className="transform scale-75">
                <Switch
                  checked={judgingMode}
                  onCheckedChange={setJudgingMode}
                />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section - Capabilities */}
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {[
            {
              icon: <Globe className="w-7 h-7" />,
              title: "Multilingual",
              description: "Ask in any language",
              color: "from-blue-600 to-cyan-500",
              bgColor: "from-blue-50 to-cyan-50"
            },
            {
              icon: <span className="text-2xl">🤖</span>,
              title: "Self-Challenging", 
              description: "AI tests its own answers",
              color: "from-indigo-600 to-purple-500",
              bgColor: "from-indigo-50 to-purple-50"
            },
            {
              icon: <Shield className="w-7 h-7" />,
              title: "Evidence-Aware",
              description: "Pro & contra sources retrieved",
              color: "from-teal-600 to-green-500",
              bgColor: "from-teal-50 to-green-50"
            },
            {
              icon: <BarChart3 className="w-7 h-7" />,
              title: "Confidence-Scored",
              description: "Uncertainty is shown, not hidden",
              color: "from-orange-600 to-red-500",
              bgColor: "from-orange-50 to-red-50"
            }
          ].map((capability, index) => (
            <div
              key={index}
              className={`group bg-gradient-to-br ${capability.bgColor} rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-white/50`}
            >
              <div className={`w-14 h-14 bg-gradient-to-br ${capability.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-md`}>
                <div className="text-white">{capability.icon}</div>
              </div>
              <h3 className="font-bold text-slate-900 mb-2 text-lg">{capability.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{capability.description}</p>
            </div>
          ))}
        </div>

        {/* Chat Interface */}
        <div className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden">
          {/* Pre-Answer Reasoning Indicators */}
          <div className="px-8 py-4 border-b border-slate-100 bg-gradient-to-br from-slate-50 to-white">
            <div className="flex items-center justify-center gap-8 text-xs text-slate-500">
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${
                  isLoading ? 'bg-indigo-400 animate-pulse' : 'bg-slate-300'
                }`} />
                <span className="font-medium">Primary Answer</span>
              </div>
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${
                  isLoading ? 'bg-amber-400 animate-pulse' : 'bg-slate-300'
                }`} />
                <span className="font-medium">Counter-Perspective</span>
              </div>
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${
                  isLoading ? 'bg-emerald-400 animate-pulse' : 'bg-slate-300'
                }`} />
                <span className="font-medium">Confidence Score</span>
              </div>
            </div>
          </div>

          {/* Input Area */}
          <form onSubmit={handleSubmit} className="p-8 bg-gradient-to-br from-slate-50 to-white">
            <div className="flex gap-4">
              <div className="flex-1">
                <Input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Ask a question — MIRA will challenge its own answer."
                  className="text-base py-5 px-6 rounded-2xl border-slate-200 focus:border-indigo-400 focus:ring-indigo-100 text-slate-900 placeholder-slate-500 shadow-sm"
                  disabled={isLoading}
                />
                {response && (
                  <div className="mt-3 flex items-center gap-3">
                    <Badge className="bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors">
                      <Globe className="w-3 h-3 mr-2" />
                      Detected: {response.detectedLanguage} 🌍
                    </Badge>
                    <Badge className="bg-indigo-100 text-indigo-700">
                      <Activity className="w-3 h-3 mr-2" />
                      {response.supportingSources.length + response.contradictorySources.length} sources analyzed
                    </Badge>
                  </div>
                )}
              </div>
              <Button 
                type="submit" 
                disabled={isLoading || !query.trim()}
                className="px-8 py-5 rounded-2xl bg-gradient-to-r from-indigo-600 to-teal-500 hover:from-indigo-700 hover:to-teal-600 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300 text-base"
              >
                {isLoading ? (
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Evaluating answer and counter-evidence...</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-3">
                    <Target className="w-5 h-5" />
                    <span>Analyze</span>
                  </div>
                )}
              </Button>
            </div>
          </form>

          {/* Response Area */}
          {response && (
            <div className="p-8 space-y-8">
              {/* Evaluation Header */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Clock className="w-4 h-4" />
                    <span className="font-medium">Evaluated in {response.evaluationTime}s</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <FileText className="w-4 h-4" />
                    <span className="font-medium">{response.supportingSources.length + response.contradictorySources.length} sources</span>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    navigator.clipboard.writeText(response.primaryAnswer);
                    toast.success("Primary answer copied to clipboard");
                  }}
                  className="text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                >
                  <Copy className="w-4 h-4 mr-2" />
                  Copy Answer
                </Button>
              </div>

              {/* Primary Answer */}
              <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-2xl p-7 border border-indigo-100 shadow-sm">
                <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-3 text-lg">
                  <span className="text-2xl">🤖</span>
                </h3>
                <p className="text-slate-800 leading-relaxed text-base">{response.primaryAnswer}</p>
              </div>

              {/* Alternative Perspective */}
              <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-7 border border-amber-100 shadow-sm">
                <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-3 text-lg">
                  <div className="w-8 h-8 bg-amber-600 rounded-lg flex items-center justify-center">
                    <AlertTriangle className="w-5 h-5 text-white" />
                  </div>
                  Counter-View / What challenges this answer?
                </h3>
                <p className="text-slate-800 leading-relaxed text-base">{response.alternativePerspective}</p>
              </div>

              {/* Confidence Meter */}
              <div className={`rounded-2xl p-7 border ${getConfidenceColor(response.confidenceLevel)} shadow-sm`}>
                <h3 className="font-bold mb-4 flex items-center gap-3 text-lg">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                    response.confidenceLevel === 'high' ? 'bg-emerald-600' : 
                    response.confidenceLevel === 'medium' ? 'bg-amber-600' : 'bg-rose-600'
                  }`}>
                    {getConfidenceIcon(response.confidenceLevel)}
                  </div>
                  Answer Confidence: {response.confidenceLevel.toUpperCase()}
                </h3>
                <div className="space-y-3">
                  <Progress 
                    value={response.confidenceLevel === 'high' ? 85 : response.confidenceLevel === 'medium' ? 60 : 30}
                    className="h-3"
                  />
                  <p className="text-sm leading-relaxed">{response.confidenceExplanation}</p>
                  {judgingMode && (
                    <p className="text-xs text-slate-500 mt-2 italic">
                      Confidence is computed based on evidence agreement and contradiction strength
                    </p>
                  )}
                </div>
              </div>

              {/* Evidence Sources */}
              <div className="bg-white rounded-2xl p-7 border border-slate-200 shadow-sm">
                <h3 className="font-bold text-slate-900 mb-5 flex items-center gap-3 text-lg">
                  <div className="w-8 h-8 bg-teal-600 rounded-lg flex items-center justify-center">
                    <Shield className="w-5 h-5 text-white" />
                  </div>
                  Evidence Used
                </h3>
                
                {/* Tabs */}
                <div className="flex gap-3 mb-6">
                  <Button
                    variant={activeTab === 'supporting' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setActiveTab('supporting')}
                    className="rounded-xl px-4 py-2 font-medium"
                  >
                    Supporting Sources ({response.supportingSources.length})
                  </Button>
                  <Button
                    variant={activeTab === 'contradictory' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setActiveTab('contradictory')}
                    className="rounded-xl px-4 py-2 font-medium"
                  >
                    Contradictory Sources ({response.contradictorySources.length})
                  </Button>
                </div>

                {/* Source Cards */}
                <div className="space-y-4">
                  {(activeTab === 'supporting' ? response.supportingSources : response.contradictorySources).map((source) => (
                    <div
                      key={source.id}
                      className="group p-5 rounded-xl border border-slate-200 hover:border-slate-300 transition-all duration-200 cursor-pointer hover:shadow-md"
                      onMouseEnter={() => setHoveredSource(source.id)}
                      onMouseLeave={() => setHoveredSource(null)}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <h4 className="font-semibold text-slate-900 mb-2">{source.title}</h4>
                          <div className="flex items-center gap-3 text-xs text-slate-600 mb-2">
                            <span>{source.publicationDate}</span>
                            <Badge className={`text-xs ${getCredibilityColor(source.credibility)}`}>
                              {source.credibility} credibility
                            </Badge>
                          </div>
                        </div>
                        <div className="ml-4">
                          <Badge variant="secondary" className="text-xs font-medium">
                            {Math.round(source.relevance * 100)}% relevant
                          </Badge>
                        </div>
                      </div>
                      <p className={`text-sm text-slate-700 leading-relaxed transition-all duration-200 ${
                        hoveredSource === source.id ? 'line-clamp-none' : 'line-clamp-2'
                      }`}>
                        {source.snippet}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Transparency Controls */}
              <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl p-7 border border-slate-200">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-bold text-slate-900 flex items-center gap-3 text-lg">
                    <div className="w-8 h-8 bg-slate-600 rounded-lg flex items-center justify-center">
                      <Eye className="w-5 h-5 text-white" />
                    </div>
                    Show Reasoning Process
                  </h3>
                  <Switch
                    checked={showReasoning}
                    onCheckedChange={setShowReasoning}
                  />
                </div>

                {showReasoning && (
                  <div className="space-y-6">
                    <div className="bg-white rounded-xl p-5 border border-slate-200">
                      <h4 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                        <Activity className="w-4 h-4 text-indigo-600" />
                        Internal Analysis Process:
                      </h4>
                      <pre className="text-sm text-slate-700 whitespace-pre-wrap font-mono bg-slate-50 p-4 rounded-lg leading-relaxed">
                        {response.reasoningProcess}
                      </pre>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="bg-white rounded-xl p-5 border border-slate-200">
                        <h4 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                          <AlertTriangle className="w-4 h-4 text-amber-600" />
                          Knowledge Gaps Identified:
                        </h4>
                        <ul className="space-y-2">
                          {response.knowledgeGaps.map((gap, index) => (
                            <li key={index} className="text-sm text-slate-700 flex items-start gap-2">
                              <span className="text-amber-600 mt-1">•</span>
                              {gap}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="bg-white rounded-xl p-5 border border-slate-200">
                        <h4 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                          <span className="text-2xl">🤖</span>
                          Key Assumptions Made:
                        </h4>
                        <ul className="space-y-2">
                          {response.assumptions.map((assumption, index) => (
                            <li key={index} className="text-sm text-slate-700 flex items-start gap-2">
                              <span className="text-indigo-600 mt-1">•</span>
                              {assumption}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MiraCoraInterface />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
