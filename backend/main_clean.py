from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import openai
import uvicorn

# Initialize FastAPI app
app = FastAPI(title="MIRA-CORA API", version="1.0.0")

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Set OpenAI API key
openai.api_key = "REMOVED_API_KEY"

# Request model
class QuestionRequest(BaseModel):
    question: str

@app.post("/ask")
async def ask_question(req: QuestionRequest):
    try:
        userQuestion = req.question  # MUST COME FROM UI

        response = await openai.AsyncOpenAI().chat.completions.create(
            model="gpt-4o-mini",
            temperature=0.2,
            messages=[
                {
                    "role": "system",
                    "content": """
You are MIRA-CORA.
Start answers directly.
Never use meta phrases.
"""
                },
                {
                    "role": "user",
                    "content": userQuestion
                }
            ]
        )

        return {"answer": response.choices[0].message.content}
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/")
async def root():
    return {"message": "MIRA-CORA API is running"}

@app.get("/api/health")
async def health_check():
    return {"status": "healthy", "timestamp": "2024-01-13T18:39:00Z"}

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
