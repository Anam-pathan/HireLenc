import { useEffect, useState } from "react";
import { ArrowLeft, Download, FileText, Lightbulb, ShieldCheck, Sparkles, Target, UserRoundCheck } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import api from "../api/axios";
import ScoreCard from "../components/ScoreCard";
import SkillBadge from "../components/SkillBadge";
import SuggestionList from "../components/SuggestionList";
import { formatDate, getDownloadUrl, getFileName, getResumeReadinessLevel, getResumeStrongPoints } from "../utils/helpers";

export default function ResumeInsights() {
  const { id } = useParams();
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");
    api.get(`/resumes/${id}/`)
      .then((res) => setResume(res.data))
      .catch(() => setError("Unable to load this resume analysis."))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return <div className="panel p-5">Loading resume insights...</div>;
  }

  if (error || !resume) {
    return (
      <div className="dashboard-page space-y-5">
        <Link className="insight-back-link" to="/dashboard"><ArrowLeft size={17} /> Back to dashboard</Link>
        <div className="panel p-5 text-sm muted-text">{error || "Resume not found."}</div>
      </div>
    );
  }

  const readiness = getResumeReadinessLevel(resume.resume_score || 0);
  const strongPoints = getResumeStrongPoints(resume);
  const sectionCoverage = [
    ["Contact", Boolean(resume.name && resume.email)],
    ["Skills", Boolean(resume.skills?.length)],
    ["Education", Boolean(resume.education?.length)],
    ["Experience", Boolean(resume.experience?.length)],
    ["Projects", Boolean(resume.projects?.length)],
  ];

  return (
    <div className="dashboard-page resume-insights-page space-y-6">
      <Link className="insight-back-link" to="/dashboard"><ArrowLeft size={17} /> Back to dashboard</Link>

      <div className="insight-hero panel">
        <div>
          <div className="page-heading">
            <h1>{getFileName(resume.file, resume.name || `Resume #${resume.id}`)}</h1>
            <p>Uploaded {formatDate(resume.created_at)}. Review score, strong points, suggestions, and resume readiness.</p>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            <SkillBadge skill={readiness.label} variant={readiness.tone} />
            <SkillBadge skill={`${resume.skills?.length || 0} skills detected`} />
            <SkillBadge skill={`${resume.weak_sections?.length || 0} weak sections`} variant={resume.weak_sections?.length ? "missing" : "match"} />
          </div>
        </div>
        {resume.file && (
          <a className="btn-primary" href={getDownloadUrl(resume.file)} download target="_blank" rel="noreferrer">
            <Download size={17} /> Download PDF
          </a>
        )}
      </div>

      <div className="insight-grid">
        <ScoreCard title="Resume score" value={resume.resume_score || 0} caption={readiness.detail} />
        <div className="panel stat-card p-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="stat-label">Readability checklist</p>
              <p className="stat-number gradient-text mt-2">{sectionCoverage.filter(([, present]) => present).length}/{sectionCoverage.length}</p>
            </div>
            <span className="stat-icon"><ShieldCheck size={18} /></span>
          </div>
          <p className="stat-caption">Core resume sections detected by HireLens AI.</p>
        </div>
        <div className="panel stat-card p-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="stat-label">Top action</p>
              <p className="mt-2 text-lg font-bold text-[var(--text-heading)]">{resume.weak_sections?.[0] ? `Improve ${resume.weak_sections[0]}` : "Tailor for jobs"}</p>
            </div>
            <span className="stat-icon"><Target size={18} /></span>
          </div>
          <p className="stat-caption">Use this as your first improvement priority.</p>
        </div>
      </div>

      <div className="dashboard-bottom-grid">
        <div className="panel analysis-card p-5">
          <h2 className="card-title-accent"><Sparkles size={18} /> Strong points</h2>
          <div className="strong-point-list mt-4">
            {strongPoints.map((point) => (
              <article className="strong-point-card" key={point.title}>
                <UserRoundCheck size={18} />
                <div>
                  <p>{point.title}</p>
                  <span>{point.detail}</span>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="panel analysis-card p-5">
          <h2 className="card-title-accent"><FileText size={18} /> Profile details</h2>
          <div className="mt-4 grid gap-3 text-sm">
            <p className="profile-row"><strong>Name:</strong> <span>{resume.name || "Not detected"}</span></p>
            <p className="profile-row"><strong>Email:</strong> <span>{resume.email || "Not detected"}</span></p>
            <p className="profile-row"><strong>Phone:</strong> <span>{resume.phone || "Not detected"}</span></p>
          </div>
          <div className="coverage-list mt-5">
            {sectionCoverage.map(([label, present]) => (
              <div className="coverage-item" key={label}>
                <span>{label}</span>
                <strong className={present ? "text-emerald-600" : "text-amber-600"}>{present ? "Found" : "Needs work"}</strong>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="panel analysis-card p-5">
        <h2 className="card-title-accent"><Lightbulb size={18} /> Suggestions and improvement plan</h2>
        <p className="mt-2 text-sm muted-text">Detailed points for this selected resume only.</p>
        <div className="mt-4"><SuggestionList suggestions={resume.suggestions || []} /></div>
      </div>

      <div className="panel analysis-card p-5">
        <h2 className="card-title-accent">Detected skills</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {resume.skills?.length ? resume.skills.map((skill) => <SkillBadge key={skill} skill={skill} />) : <p className="muted-text text-sm">No skills detected.</p>}
        </div>
      </div>
    </div>
  );
}
