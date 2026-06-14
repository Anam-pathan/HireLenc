ROLE_SKILLS = {
    "Backend Developer": {"python", "django", "drf", "rest api", "sql", "mysql", "docker"},
    "Frontend Developer": {"javascript", "typescript", "react", "html", "css", "tailwind"},
    "Full Stack Developer": {"python", "django", "react", "javascript", "mysql", "rest api"},
    "Data Analyst": {"python", "sql", "excel", "power bi", "tableau", "pandas", "numpy", "data analysis"},
    "Python Developer": {"python", "django", "fastapi", "flask", "pytest", "git"},
}


def recommend_roles(skills):
    skill_set = {skill.lower() for skill in skills}
    results = []
    for role, required in ROLE_SKILLS.items():
        matched = sorted(skill_set.intersection(required))
        if matched:
            confidence = round((len(matched) / len(required)) * 100)
            results.append(
                {
                    "recommended_role": role,
                    "reason": f"Matched {len(matched)} core skills ({', '.join(skill.title() for skill in matched)}). Confidence: {confidence}%.",
                    "confidence": confidence,
                }
            )
    return sorted(results, key=lambda item: item["confidence"], reverse=True)[:5]
