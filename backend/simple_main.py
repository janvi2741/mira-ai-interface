from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import openai
import uvicorn

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class QuestionRequest(BaseModel):
    question: str

@app.post("/ask")
async def ask_question(req: QuestionRequest):
    try:
        client = openai.OpenAI(api_key="REMOVED_API_KEY")
        
        response = client.chat.completions.create(
            model="gpt-3.5-turbo",
            messages=[
                {"role": "system", "content": "You are MIRA-CORA. Start answers directly. Never use meta phrases."},
                {"role": "user", "content": req.question}
            ]
        )
        
        return {"answer": response.choices[0].message.content}
        
    except Exception as e:
        return {"error": str(e)}

@app.get("/")
async def root():
    return {"message": "MIRA-CORA API is running"}

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
