from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import openai
import uvicorn

app = FastAPI(title="MIRA-CORA API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class QuestionRequest(BaseModel):
    question: str

@app.post("/ask")
async def ask_question(req: QuestionRequest):
    try:
        userQuestion = req.question  # MUST COME FROM UI

        response = openai.ChatCompletion.create(
            model="gpt-3.5-turbo",
            api_key="REMOVED_API_KEY",
            temperature=0.2,
            messages=[
                {"role": "system", "content": "You are MIRA-CORA. Start answers directly. Never use meta phrases."},
                {"role": "user", "content": userQuestion}
            ]
        )
        
        return {"answer": response.choices[0].message.content}
        
    except Exception as e:
        return {"error": str(e)}

@app.get("/")
async def root():
    return {"message": "MIRA-CORA API is running"}

if __name__ == "__main__":
    uvicorn.run(app, host="127.0.0.1", port=8000)
