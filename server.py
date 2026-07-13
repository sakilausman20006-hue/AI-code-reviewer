from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from agent import run_agent

app = FastAPI(title="AI Code Reviewer")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class ReviewRequest(BaseModel):
    pr_url: str

@app.post("/review")
async def review_pr(request: ReviewRequest):
    if "github.com" not in request.pr_url or "/pull/" not in request.pr_url:
        raise HTTPException(status_code=400, detail="Invalid GitHub PR URL")
    try:
        review = run_agent(request.pr_url)
        return {"review": review}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/health")
def health():
    return {"status": "ok"}