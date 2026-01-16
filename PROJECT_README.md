# MIRA-CORA: Self-Challenging Multilingual RAG Assistant

## 🎯 Project Overview
MIRA-CORA is a research-grade AI system that demonstrates critical reasoning, self-challenging behavior, and transparent uncertainty awareness. Designed for competitive hackathon evaluation.

## 🏗️ Architecture

### Frontend (React + Tailwind)
- **Visual Intelligence Indicators**: Pre-answer reasoning pipeline
- **Judging Mode Toggle**: Enhanced transparency for evaluation
- **Multilingual Support**: Automatic language detection
- **Evidence Display**: Supporting & contradictory sources
- **Confidence Scoring**: Evidence-based uncertainty metrics

### Backend (FastAPI + Python)
- **RAG Pipeline**: Mock vector database simulation
- **Self-Challenging Module**: Actively generates counter-perspectives
- **Confidence Scoring**: Evidence agreement algorithms
- **Language Detection**: Pattern-based multilingual support
- **API Endpoints**: RESTful reasoning service

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Python 3.8+
- Git

### 1. Backend Setup
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

### 2. Frontend Setup
```bash
cd mira-ai-interface-main
npm install
npm run dev
```

### 3. Access Application
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:8000
- **API Docs**: http://localhost:8000/docs

## 🧠 Core Features

### 1. Self-Challenging Reasoning
- **Primary Answer**: Evidence-based direct response
- **Counter-Perspective**: AI actively disagrees with itself
- **Intellectual Honesty**: Admits uncertainty and limitations
- **Critical Thinking**: Identifies weaknesses in own reasoning

### 2. Evidence-Aware RAG
- **Supporting Sources**: Evidence that agrees with primary answer
- **Contradictory Sources**: Evidence that challenges primary answer
- **Credibility Scoring**: High/Medium/Low source reliability
- **Relevance Ranking**: Evidence importance weighting

### 3. Confidence Scoring
- **Evidence Agreement**: Consensus analysis
- **Contradiction Penalty**: Reduces confidence for conflicts
- **Source Quality**: Credibility weighting
- **Transparent Metrics**: Score + explanation

### 4. Multilingual Support
- **Auto-Detection**: Hindi, Japanese, Chinese, Arabic, Spanish, French, German
- **Language Preservation**: Maintains original language context
- **Flag Display**: Visual language indicators
- **Unicode Support**: Full international character support

## 🎨 Design Philosophy

### Visual Intelligence
- **Thinking Pipeline**: Shows 3-step reasoning process
- **Academic Aesthetic**: Research-lab visual design
- **Minimal Animations**: Professional, not flashy
- **Color Psychology**: Indigo/teal for intelligence

### Judge Experience
- **Instant Understanding**: "This AI thinks, not just answers"
- **Transparency Controls**: Optional enhanced detail mode
- **Professional Tone**: Research-grade communication
- **Clear Methodology**: Shows reasoning process

## 📊 API Specification

### POST /api/reason
Processes user questions with self-challenging reasoning.

**Request:**
```json
{
  "question": "Is climate change caused by humans?",
  "judging_mode": false
}
```

**Response:**
```json
{
  "primary_answer": "Evidence-based direct response...",
  "counter_perspective": "Alternative interpretation...",
  "confidence": {
    "score": 78,
    "level": "high",
    "explanation": "Why confidence was assigned"
  },
  "supporting_sources": [...],
  "contradictory_sources": [...],
  "reasoning_process": ["Step 1...", "Step 2..."],
  "evaluation_time": 1.7,
  "detected_language": {"name": "English", "flag": "🇺🇸"},
  "knowledge_gaps": [...],
  "assumptions": [...]
}
```

## 🏆 Evaluation Criteria

### Judge Impressions
The system should make judges say:
- ✅ **"This AI reasons about its own reasoning"**
- ✅ **"This demonstrates intellectual honesty"**
- ✅ **"This shows transparent methodology"**
- ✅ **"This handles uncertainty properly"**

### Success Metrics
- **Self-Critique**: Actively challenges own answers
- **Evidence Balance**: Presents supporting and contradictory
- **Uncertainty Awareness**: Never hides confidence limits
- **Multilingual Reasoning**: Cross-language intelligence
- **Explainability**: Clear reasoning process

## 🔧 Production Deployment

### Environment Setup
```bash
# Production Environment Variables
export OPENAI_API_KEY="your-key"
export VECTOR_DB_URL="your-vector-db"
export EMBEDDING_MODEL="multilingual-model"
export NODE_ENV="production"
```

### Vector Database Integration
Replace MockRAGSystem with:
- **Pinecone**: Production vector database
- **FAISS**: Local vector search
- **Chroma**: Open-source embedding database

### LLM Integration
Replace mock responses with:
- **OpenAI GPT-4**: Advanced reasoning
- **Anthropic Claude**: Critical thinking
- **Open Source**: Llama/Mistral models

## 📈 Scalability Considerations

### Performance Optimization
- **Caching**: Evidence retrieval results
- **Batch Processing**: Multiple queries simultaneously
- **Lazy Loading**: Progressive content rendering
- **CDN**: Static asset delivery

### Monitoring
- **Response Time**: <5 seconds target
- **Error Rates**: <1% failure rate
- **Confidence Accuracy**: Calibrated scoring
- **Language Detection**: >95% accuracy

## 🎓 Development Team

### Roles for Hackathon
- **AI/ML Engineer**: Backend reasoning algorithms
- **Frontend Developer**: React UI components
- **UX Designer**: Judge experience optimization
- **DevOps Engineer**: Deployment and monitoring

### Git Workflow
```bash
# Feature branches
git checkout -b feature/self-challenging
git checkout -b feature/multilingual
git checkout -b feature/evidence-scoring

# Integration
git checkout main
git merge feature/self-challenging
git push origin main
```

## 🏁 Competitive Advantages

### Technical Innovation
- **Self-Challenging Architecture**: Novel AI reasoning approach
- **Evidence Transparency**: Unprecedented openness
- **Confidence Scoring**: Quantified uncertainty
- **Multilingual RAG**: Cross-language intelligence

### Market Differentiation
- **Research-Grade**: Academic-quality reasoning
- **Judge-Focused**: Designed for evaluation
- **Open Source Ready**: Transparent implementation
- **Production Scalable**: Enterprise-ready architecture

## 📝 License & Attribution
MIT License - Open source for research community
Attribution to original research and methodologies
Citation of evidence sources and confidence algorithms

---

**MIRA-CORA: Where AI learns to question itself.** 🧠⚡
