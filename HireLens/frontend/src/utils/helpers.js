export const unwrapResults = (payload) => payload?.results || payload || [];

export const percentColor = (value) => {
  if (value >= 75) return "bg-emerald-500";
  if (value >= 50) return "bg-amber-500";
  return "bg-rose-500";
};

export const formatDate = (value) => (value ? new Date(value).toLocaleDateString() : "Not available");

export const getFileName = (fileUrl = "", fallback = "Resume") => {
  const clean = String(fileUrl || "").split("?")[0];
  const name = clean.split("/").filter(Boolean).pop();
  return name ? decodeURIComponent(name) : fallback;
};

export const getDownloadUrl = (fileUrl = "") => {
  if (!fileUrl) return "";
  if (/^https?:\/\//i.test(fileUrl)) return fileUrl;

  const apiBase = import.meta.env.VITE_API_URL || "http://localhost:8000/api";
  const origin = apiBase.replace(/\/api\/?$/, "");
  return `${origin}${fileUrl.startsWith("/") ? fileUrl : `/${fileUrl}`}`;
};

export const explainSuggestion = (suggestion = "") => {
  const text = String(suggestion || "").trim();
  const lower = text.toLowerCase();

  if (lower.includes("skills section") || lower.includes("high-value skills")) {
    return {
      title: "Strengthen the skills section",
      why: "Recruiters and ATS filters look for exact role keywords. A clear skills section helps your resume match searches faster.",
      actions: [
        "Group skills into categories such as Languages, Frameworks, Databases, Tools, and Cloud.",
        "Add only skills you can explain in an interview or prove through projects.",
        "Compare your resume with target job descriptions and include repeated keywords naturally.",
      ],
    };
  }

  if (lower.includes("experience") || lower.includes("outcomes") || lower.includes("metrics")) {
    return {
      title: "Make experience measurable",
      why: "Impact-based bullets are stronger than responsibility-based bullets because they show what changed because of your work.",
      actions: [
        "Start bullets with action verbs like built, improved, automated, reduced, designed, or led.",
        "Add numbers where possible: percentage improvement, time saved, users served, accuracy, speed, or revenue.",
        "Use the pattern: action + technology + result, for example: Built a React dashboard that reduced report time by 40%.",
      ],
    };
  }

  if (lower.includes("projects")) {
    return {
      title: "Improve project proof",
      why: "Projects help employers verify practical ability, especially when experience is limited.",
      actions: [
        "For each project, mention the problem, your role, tech stack, and measurable result.",
        "Add GitHub, demo, or portfolio links if available.",
        "Highlight features that match your target job, such as APIs, authentication, dashboards, databases, or deployment.",
      ],
    };
  }

  if (lower.includes("education")) {
    return {
      title: "Clarify education details",
      why: "Education gives recruiters quick context about your academic background and eligibility.",
      actions: [
        "Include degree, institution, graduation year, and relevant coursework if useful.",
        "Add academic achievements only when they support the role.",
        "Keep the section concise so it does not overpower skills and projects.",
      ],
    };
  }

  if (lower.includes("email") || lower.includes("phone") || lower.includes("name")) {
    return {
      title: "Fix contact information",
      why: "Recruiters need clear contact details before they can move you to the next step.",
      actions: [
        "Place your full name, professional email, phone number, and LinkedIn or portfolio link at the top.",
        "Use a simple professional email address.",
        "Check that phone number and email are selectable and easy to read in the PDF.",
      ],
    };
  }

  if (lower.includes("missing skills") || lower.includes("prioritize")) {
    return {
      title: "Close job skill gaps",
      why: "Missing skills lower the match score because the job description asks for abilities not clearly visible in your resume.",
      actions: [
        "Prioritize the first few missing skills that appear most often across similar jobs.",
        "Build or update a project that demonstrates those skills.",
        "After learning a skill, add it with proof rather than only listing the keyword.",
      ],
    };
  }

  if (lower.includes("missing technologies") || lower.includes("technology line") || lower.includes("core technologies")) {
    return {
      title: "Match the required technologies exactly",
      why: "The job description contains specific technology names. Showing the same technologies clearly improves ATS matching and recruiter confidence.",
      actions: [
        "Add missing technologies only if you can honestly demonstrate them.",
        "Create a dedicated Core Technologies line that mirrors the job description wording.",
        "Support important technologies with project bullets, links, certifications, or measurable work examples.",
      ],
    };
  }

  if (lower.includes("tailor") || lower.includes("keywords")) {
    return {
      title: "Tailor resume to the job",
      why: "A targeted resume usually performs better than a generic one because it mirrors the employer's language.",
      actions: [
        "Update the summary to mention the exact target role.",
        "Move the most relevant skills and projects near the top.",
        "Use job-description keywords naturally inside bullets and project descriptions.",
      ],
    };
  }

  return {
    title: text || "Improve this section",
    why: "This point can improve resume clarity, recruiter readability, or job-description match quality.",
    actions: [
      text || "Review the section and make it more specific.",
      "Add evidence, numbers, links, or keywords wherever they honestly apply.",
      "Keep the final wording concise and easy to scan.",
    ],
  };
};

export const getResumeStrongPoints = (resume = {}) => {
  const points = [];

  if (resume.name && resume.email && resume.phone) {
    points.push({
      title: "Complete contact profile",
      detail: "Your resume includes name, email, and phone, which makes it easy for recruiters to identify and contact you.",
    });
  }

  if ((resume.skills || []).length >= 6) {
    points.push({
      title: "Strong keyword coverage",
      detail: `Detected ${(resume.skills || []).length} skills, giving your profile better chances in ATS keyword matching.`,
    });
  }

  if ((resume.projects || []).length > 0) {
    points.push({
      title: "Project evidence is present",
      detail: "Projects help prove practical ability and make your resume stronger than a skills-only profile.",
    });
  }

  if ((resume.experience || []).length > 0) {
    points.push({
      title: "Experience section detected",
      detail: "Work or internship experience gives recruiters useful context about your practical exposure.",
    });
  }

  if ((resume.education || []).length > 0) {
    points.push({
      title: "Education details included",
      detail: "Education information helps establish your academic background and eligibility for many roles.",
    });
  }

  if ((resume.resume_score || 0) >= 75) {
    points.push({
      title: "High resume score",
      detail: "Your resume is already in a strong range. Focus next on tailoring it for each job description.",
    });
  }

  return points.length ? points : [{
    title: "Resume analysis is ready",
    detail: "HireLens found enough content to generate a score and improvement plan. Add more structured sections to reveal stronger points.",
  }];
};

export const getResumeReadinessLevel = (score = 0) => {
  if (score >= 80) return { label: "Interview ready", detail: "Strong foundation. Tailor keywords and achievements for each role.", tone: "match" };
  if (score >= 60) return { label: "Almost ready", detail: "Good base. Add missing sections, clearer metrics, and stronger project proof.", tone: "neutral" };
  return { label: "Needs improvement", detail: "Start with missing profile sections, role keywords, and measurable project or experience bullets.", tone: "missing" };
};

export const getExactMatchChecklist = (result = {}) => {
  const required = result.required_skills || [];
  const matched = result.matched_skills || [];
  const missing = result.missing_skills || [];

  return [
    {
      title: "Required technologies detected",
      detail: required.length ? `${required.length} technologies were detected in the job description.` : "No specific technologies were detected. Add a more detailed job description for better matching.",
      done: required.length > 0,
    },
    {
      title: "Resume technology overlap",
      detail: matched.length ? `${matched.length} required technologies already appear in your resume.` : "No required technologies from this job were found in your resume.",
      done: matched.length > 0,
    },
    {
      title: "Missing technologies to add",
      detail: missing.length ? `Add proof for: ${missing.slice(0, 8).join(", ")}.` : "No missing technologies detected for this job description.",
      done: missing.length === 0,
    },
    {
      title: "Exact-match resume edit",
      detail: "Update your summary, skills, and project bullets using the same technology names as the job description.",
      done: (result.match_score || 0) >= 75,
    },
  ];
};
