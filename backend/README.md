# MIRA-CORA Backend API

## Overview
Self-Challenging, Multilingual, Evidence-Aware RAG Assistant backend that demonstrates critical reasoning and uncertainty awareness.

## Features
- **Multilingual Support**: Automatic language detection
- **Evidence Retrieval**: Supporting and contradictory sources
- **Self-Challenging**: Actively generates counter-perspectives
- **Confidence Scoring**: Evidence-based confidence metrics
- **Judging Mode**: Enhanced transparency toggle
- **RAG Pipeline**: Mock vector database simulation

## API Endpoints

### POST /api/reason
Processes user questions and generates structured reasoning responses.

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
  "primary_answer": "Based on comprehensive analysis...",
  "counter_perspective": "However, alternative perspectives suggest...",
  "confidence": {
    "score": 78,
    "level": "high", 
    "explanation": "High confidence based on strong evidence agreement..."
  },
  "supporting_sources": [...],
  "contradictory_sources": [...],
  "reasoning_process": ["1. Retrieved documents...", "2. Applied filters..."],
  "evaluation_time": 1.7,
  "detected_language": {"name": "English", "flag": "🇺🇸"},
  "knowledge_gaps": [...],
  "assumptions": [...]
}
```

### GET /api/health
Health check endpoint.

## Core Components

### 1. MockRAGSystem
- Simulates vector database with supporting/contradictory evidence
- Topic-based evidence retrieval
- Relevance and credibility scoring

### 2. LanguageDetector  
- Pattern-based language detection
- Supports 8+ languages with flag emojis
- Preserves original language in response

### 3. ConfidenceScorer
- Evidence agreement calculation
- Contradiction penalty system
- Credibility weighting
- Dynamic confidence levels (low/medium/high)

### 4. SelfChallengingModule
- Analyzes primary answers for weaknesses
- Generates counter-perspectives
- Identifies overconfidence and overgeneralization
- Forces intellectual honesty

## Installation & Running

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

## Environment Variables (Optional)
- `OPENAI_API_KEY`: For LLM integration
- `VECTOR_DB_URL`: For production vector database
- `EMBEDDING_MODEL`: Multilingual embedding model

## Production Deployment
Replace mock systems with:
- Real vector database (Pinecone/FAISS/Chroma)
- Actual LLM API calls
- Production language detection
- Real-time evidence retrieval

## Design Philosophy
- **Intellectual Honesty**: Never hide uncertainty
- **Self-Critique**: Actively challenge own responses
- **Evidence Balance**: Present supporting and contradictory
- **Transparency**: Show reasoning process
- **Multilingual**: Support global languages
