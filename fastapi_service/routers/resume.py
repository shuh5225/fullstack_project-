from fastapi import APIRouter
from pydantic import BaseModel
from utils.scorer import score_resume

router = APIRouter()

class ResumeTextRequest(BaseModel):
    text: str

# POST /resume/score
@router.post("/score")
def score(req: ResumeTextRequest):
    """
    Accepts plain resume text and returns an ATS score with breakdown.
    Called by the Node.js backend after every resume save.
    """
    result = score_resume(req.text)
    return result
