import re
from typing import Dict, Any

# Keyword banks by category — expand these for better scoring
TECH_KEYWORDS = [
    "python", "java", "javascript", "c++", "react", "node", "express",
    "mongodb", "sql", "mysql", "postgres", "docker", "git", "linux",
    "rest", "api", "agile", "machine learning", "data structures", "algorithms",
    "html", "css", "fastapi", "flask", "spring", "typescript", "aws", "azure",
]

ACTION_VERBS = [
    "developed", "built", "designed", "implemented", "optimized", "led",
    "created", "managed", "deployed", "improved", "architected", "collaborated",
    "delivered", "automated", "reduced", "increased", "integrated", "migrated",
]

SECTION_HEADERS = [
    "education", "experience", "projects", "skills", "certifications",
    "internship", "achievements", "publications", "objective", "summary",
]

ATS_UNSAFE = ["table", "columns", "header", "footer", "image", "photo", "colour"]


def score_resume(text: str) -> Dict[str, Any]:
    lower = text.lower()
    words = re.findall(r'\b\w+\b', lower)
    word_set = set(words)

    # 1. Keyword match (35 pts)
    matched_keywords = [k for k in TECH_KEYWORDS if k in lower]
    keyword_score = min(35, round(len(matched_keywords) / len(TECH_KEYWORDS) * 35))

    # 2. Action verbs (20 pts)
    matched_verbs = [v for v in ACTION_VERBS if v in lower]
    verb_score = min(20, round(len(matched_verbs) / 6 * 20))  # 6 = good target

    # 3. Section completeness (25 pts)
    matched_sections = [s for s in SECTION_HEADERS if s in lower]
    section_score = min(25, len(matched_sections) * 5)

    # 4. Length / density (10 pts)
    word_count = len(words)
    length_score = 10 if 300 <= word_count <= 700 else (5 if word_count >= 150 else 2)

    # 5. ATS safety — penalise unsafe patterns (10 pts)
    unsafe_found = [u for u in ATS_UNSAFE if u in lower]
    safety_score = max(0, 10 - len(unsafe_found) * 3)

    total = keyword_score + verb_score + section_score + length_score + safety_score

    return {
        "score": total,
        "breakdown": {
            "keywords": {
                "score": keyword_score,
                "max": 35,
                "matched": matched_keywords,
                "total_checked": len(TECH_KEYWORDS),
            },
            "action_verbs": {
                "score": verb_score,
                "max": 20,
                "matched": matched_verbs,
            },
            "sections": {
                "score": section_score,
                "max": 25,
                "found": matched_sections,
                "missing": [s for s in ["education", "skills", "projects", "experience"] if s not in matched_sections],
            },
            "length": {
                "score": length_score,
                "max": 10,
                "word_count": word_count,
                "ideal_range": "300-700 words",
            },
            "ats_safety": {
                "score": safety_score,
                "max": 10,
                "issues": unsafe_found,
            },
        },
        "tips": _generate_tips(matched_keywords, matched_verbs, matched_sections, word_count, unsafe_found),
    }


def _generate_tips(keywords, verbs, sections, word_count, unsafe):
    tips = []
    if len(keywords) < 8:
        tips.append("Add more technical keywords relevant to job descriptions.")
    if len(verbs) < 4:
        tips.append("Use strong action verbs: 'developed', 'optimised', 'delivered'.")
    if "skills" not in sections:
        tips.append("Add a dedicated Skills section — ATS parsers look for it explicitly.")
    if word_count < 200:
        tips.append("Resume seems short. Aim for 300–600 words for best ATS performance.")
    if unsafe:
        tips.append(f"Avoid ATS-unfriendly elements: {', '.join(unsafe)}.")
    if not tips:
        tips.append("Resume looks ATS-optimised. Focus on tailoring keywords per job.")
    return tips
