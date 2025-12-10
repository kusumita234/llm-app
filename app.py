from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

origins = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,       # or ["*"] during local dev
    allow_credentials=True,
    allow_methods=["*"],         # important: lets OPTIONS, POST, etc through
    allow_headers=["*"],
)

class SentimentRequest(BaseModel):
    text: str


@app.get("/")
async def root():
    return {
        "message": "Sentiment Analysis API",
        "endpoints": {
            "sentiment": "POST /sentiment",
            "docs": "GET /docs",
            "health": "GET /health"
        }
    }


@app.get("/health")
async def health():
    return {"status": "healthy"}


@app.post("/sentiment")
async def sentiment(payload: SentimentRequest):
    text = payload.text.lower()
    if "good" in text or "love" in text:
        return {"sentiment": "positive"}
    if "bad" in text or "hate" in text:
        return {"sentiment": "negative"}
    return {"sentiment": "neutral"}
