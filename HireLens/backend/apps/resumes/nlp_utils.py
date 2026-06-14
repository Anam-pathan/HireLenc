import re
from collections import OrderedDict


SKILL_KEYWORDS = [
    "python", "django", "django rest framework", "drf", "flask", "fastapi",
    "javascript", "typescript", "react", "redux", "next.js", "node.js",
    "express", "html", "css", "tailwind", "bootstrap", "sql", "mysql",
    "postgresql", "mongodb", "redis", "docker", "kubernetes", "aws",
    "azure", "gcp", "git", "github", "linux", "rest api", "graphql",
    "machine learning", "deep learning", "nlp", "pandas", "numpy",
    "scikit-learn", "tensorflow", "pytorch", "power bi", "tableau",
    "excel", "data analysis", "java", "spring boot", "c++", "c#",
    "testing", "pytest", "selenium", "ci/cd", "microservices",
]

SECTION_ALIASES = {
    "education": ["education", "academic background", "qualification"],
    "experience": ["experience", "work experience", "employment", "internship"],
    "projects": ["projects", "personal projects", "academic projects"],
}


def clean_text(text):
    text = re.sub(r"\r", "\n", text or "")
    text = re.sub(r"[ \t]+", " ", text)
    text = re.sub(r"\n{3,}", "\n\n", text)
    return text.strip()


def tokenize(text):
    return re.findall(r"[a-zA-Z][a-zA-Z0-9+#.\-/]*", text.lower())


def extract_email(text):
    match = re.search(r"[\w.\-+]+@[\w\-]+\.[\w.\-]+", text)
    return match.group(0) if match else ""


def extract_phone(text):
    match = re.search(r"(\+?\d[\d\s().-]{8,}\d)", text)
    return re.sub(r"\s+", " ", match.group(0)).strip() if match else ""


def extract_name(text):
    for line in [line.strip() for line in text.splitlines() if line.strip()][:8]:
        if "@" in line or re.search(r"\d", line):
            continue
        words = line.split()
        if 1 < len(words) <= 4 and all(word[:1].isupper() for word in words):
            return line
    return ""


def extract_skills(text):
    normalized = f" {clean_text(text).lower()} "
    found = []
    for skill in SKILL_KEYWORDS:
        pattern = r"(?<![a-z0-9+#])" + re.escape(skill.lower()) + r"(?![a-z0-9+#])"
        if re.search(pattern, normalized):
            found.append(skill.title() if skill not in {"drf", "nlp", "aws", "gcp"} else skill.upper())
    return list(OrderedDict.fromkeys(found))


def _extract_section_lines(text, aliases):
    lines = [line.strip(" -:\t") for line in text.splitlines()]
    capture = False
    result = []
    headings = {heading for values in SECTION_ALIASES.values() for heading in values}
    aliases = set(aliases)

    for line in lines:
        lower = line.lower().strip()
        if not lower:
            if capture and result:
                break
            continue
        if lower in aliases:
            capture = True
            continue
        if capture and lower in headings:
            break
        if capture:
            result.append(line)
    return result[:8]


def extract_structured_resume_data(text):
    cleaned = clean_text(text)
    return {
        "name": extract_name(cleaned),
        "email": extract_email(cleaned),
        "phone": extract_phone(cleaned),
        "skills": extract_skills(cleaned),
        "education": _extract_section_lines(cleaned, SECTION_ALIASES["education"]),
        "experience": _extract_section_lines(cleaned, SECTION_ALIASES["experience"]),
        "projects": _extract_section_lines(cleaned, SECTION_ALIASES["projects"]),
    }


def score_resume(parsed):
    score = 0
    weak_sections = []
    suggestions = []

    checks = [
        ("name", 8, "Add your full name clearly at the top so recruiters immediately know whose profile they are reviewing. Place it in the first line with the same spelling you use on LinkedIn and job portals."),
        ("email", 8, "Add a professional email address near your name. Use a simple email format and avoid casual nicknames because this becomes the main contact point for recruiters."),
        ("phone", 6, "Add a reachable phone number with country code if you apply outside your city or country. Keep it beside your email so recruiters can contact you quickly."),
        ("skills", 24, "Add a dedicated skills section with role-specific keywords. Group technical skills by category such as languages, frameworks, databases, tools, and cloud platforms so ATS systems can match them accurately."),
        ("education", 14, "Add education with degree, institution, and year. Include relevant coursework or academic achievements only when they support your target role."),
        ("experience", 22, "Add measurable work or internship experience. Start each bullet with an action verb, explain what you built or improved, and include numbers such as users, speed, accuracy, revenue, or time saved where possible."),
        ("projects", 18, "Add projects with tech stack, impact, and links. For each project, mention the problem solved, your exact contribution, technologies used, and a GitHub or live demo link when available."),
    ]

    for key, weight, suggestion in checks:
        value = parsed.get(key)
        present = bool(value and (not isinstance(value, list) or len(value) > 0))
        if present:
            score += weight
        else:
            weak_sections.append(key)
            suggestions.append(suggestion)

    if len(parsed.get("skills", [])) < 6:
        suggestions.append("Include more high-value skills that match your target job. Read 3 to 5 job descriptions for your target role, identify repeated keywords, and add the skills you can honestly demonstrate through projects or experience.")
        score = max(score - 5, 0)
    if parsed.get("experience") and not re.search(r"\d+%|\d+\+|\b(increased|reduced|improved|built|led)\b", " ".join(parsed["experience"]).lower()):
        suggestions.append("Quantify experience with outcomes, metrics, and action verbs. Rewrite plain responsibility statements into impact bullets, for example: built a dashboard that reduced reporting time by 40 percent.")

    return min(score, 100), weak_sections, suggestions
