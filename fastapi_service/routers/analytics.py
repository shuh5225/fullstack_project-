from fastapi import APIRouter
from pydantic import BaseModel
from typing import Optional
from utils.analytics_store import store_attempt, get_user_analytics, get_cohort_average

router = APIRouter()

class AttemptRecord(BaseModel):
    userId: str
    quizId: str
    topic: str
    score: float
    timeTaken: int
    autoSubmitted: bool = False

class CompareRequest(BaseModel):
    userId: str
    topic: Optional[str] = None

# POST /analytics/quiz/record  — called by Node after each quiz submit
@router.post("/quiz/record")
def record_attempt(data: AttemptRecord):
    store_attempt(data.dict())
    return {"status": "recorded"}

# GET /analytics/quiz/{userId}  — per-student performance breakdown
@router.get("/quiz/{userId}")
def user_analytics(userId: str):
    return get_user_analytics(userId)

# POST /analytics/quiz/compare  — student score vs cohort average
@router.post("/quiz/compare")
def compare(req: CompareRequest):
    user_stats = get_user_analytics(req.userId)
    cohort_avg = get_cohort_average(req.topic)
    return {
        "user": user_stats,
        "cohort_average": cohort_avg,
        "delta": round(user_stats.get("average_score", 0) - cohort_avg, 1),
    }
