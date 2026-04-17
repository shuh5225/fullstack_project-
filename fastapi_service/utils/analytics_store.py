"""
Simple in-memory analytics store.
For production: replace with MongoDB Motor (async) or Redis.
"""
from collections import defaultdict
from typing import Dict, Any, Optional

# Structure: { userId: [attempt, ...] }
_store: Dict[str, list] = defaultdict(list)


def store_attempt(data: dict):
    _store[data["userId"]].append(data)


def get_user_analytics(userId: str) -> Dict[str, Any]:
    attempts = _store.get(userId, [])
    if not attempts:
        return {"userId": userId, "total_attempts": 0, "average_score": 0, "by_topic": {}}

    by_topic = defaultdict(list)
    for a in attempts:
        by_topic[a["topic"]].append(a["score"])

    topic_stats = {
        topic: {
            "attempts": len(scores),
            "average": round(sum(scores) / len(scores), 1),
            "best": max(scores),
        }
        for topic, scores in by_topic.items()
    }

    all_scores = [a["score"] for a in attempts]
    return {
        "userId": userId,
        "total_attempts": len(attempts),
        "average_score": round(sum(all_scores) / len(all_scores), 1),
        "best_score": max(all_scores),
        "auto_submitted": sum(1 for a in attempts if a.get("autoSubmitted")),
        "by_topic": topic_stats,
    }


def get_cohort_average(topic: Optional[str] = None) -> float:
    all_attempts = [a for attempts in _store.values() for a in attempts]
    if topic:
        all_attempts = [a for a in all_attempts if a["topic"] == topic]
    if not all_attempts:
        return 0.0
    return round(sum(a["score"] for a in all_attempts) / len(all_attempts), 1)
