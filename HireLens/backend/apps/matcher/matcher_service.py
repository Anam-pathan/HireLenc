from apps.resumes.nlp_utils import extract_skills


def calculate_match(resume_skills, job_description_text):
    required_skills = extract_skills(job_description_text)
    resume_set = {skill.lower() for skill in resume_skills}
    required_set = {skill.lower() for skill in required_skills}

    matched = sorted(required_set.intersection(resume_set))
    missing = sorted(required_set.difference(resume_set))
    score = round((len(matched) / len(required_set)) * 100) if required_set else 0

    suggestions = []
    if missing:
        suggestions.append("Add these missing technologies to match the job description more exactly: " + ", ".join(skill.title() for skill in missing[:8]) + ". Put them in your skills section only if you can honestly explain or demonstrate them, then support each important technology with a project, internship task, certification, or work example.")
        suggestions.append("Create a job-specific technology line near the top of your resume. Use the employer's wording from the job description, for example: Core Technologies: " + ", ".join(skill.title() for skill in sorted(required_set)[:10]) + ". This helps ATS filters and recruiters see the exact overlap quickly.")
    if score < 50:
        suggestions.append("Rewrite your summary and project bullets around the job description. Mention the target role, bring the matched technologies into the first half of the resume, and add short proof for every major required technology.")
    elif score < 75:
        suggestions.append("Your resume has partial alignment. To get closer to an exact match, add the missing technologies, quantify achievements around the matched technologies, and make sure the same tool names appear in your skills and project bullets.")
    else:
        suggestions.append("Strong match. Keep the required technologies visible, then add 2 to 3 job-specific achievement bullets that prove technical depth, ownership, and business impact for this exact role.")

    return {
        "required_skills": [skill.title() for skill in sorted(required_set)],
        "matched_skills": [skill.title() for skill in matched],
        "missing_skills": [skill.title() for skill in missing],
        "match_score": score,
        "suggestions": suggestions,
    }
