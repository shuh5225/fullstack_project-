from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import resume, analytics

app = FastAPI(title="Placement Portal — FastAPI Service", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:5000"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(resume.router, prefix="/resume", tags=["Resume"])
app.include_router(analytics.router, prefix="/analytics", tags=["Analytics"])

@app.get("/health")
def health():
    return {"status": "ok", "service": "fastapi-placement"}
