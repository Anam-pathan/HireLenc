import { useEffect, useState } from "react";
import { AlertTriangle, Download, Files, Mail, User } from "lucide-react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import ScoreCard from "../components/ScoreCard";
import SkillBadge from "../components/SkillBadge";
import { formatDate, getDownloadUrl, getFileName, unwrapResults } from "../utils/helpers";

export default function Dashboard() {
  const [resumes, setResumes] = useState([]);
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([api.get("/resumes/"), api.get("/matcher/results/")])
      .then(([resumeRes, matchRes]) => {
        setResumes(unwrapResults(resumeRes.data));
        setMatches(unwrapResults(matchRes.data));
      })
      .finally(() => setLoading(false));
  }, []);

  const latestResume = resumes[0];
  const latestMatch = matches[0];

  return (
    <div className="dashboard-page space-y-6">
      <div className="page-heading">
        <h1>Dashboard</h1>
        <p>Track resume quality, match results, missing skills, and job direction.</p>
      </div>
      {loading ? <p className="panel p-5">Loading dashboard...</p> : (
        <>
          <div className="stats-row">
            <div className="panel stat-card p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="stat-label">Total resumes uploaded</p>
                  <p className="stat-number gradient-text mt-2">{resumes.length}</p>
                </div>
                <span className="stat-icon"><Files size={18} /></span>
              </div>
              <p className="stat-caption">Latest: {formatDate(latestResume?.created_at)}</p>
            </div>
            <ScoreCard title="Resume score" value={latestResume?.resume_score || 0} caption="Based on profile sections and keyword strength." />
            <ScoreCard title="Latest job match" value={latestMatch?.match_score || 0} caption={latestMatch?.job_title || "Run a match to see results."} />
          </div>
          <div className="dashboard-bottom-grid">
            <div className="panel analysis-card p-5">
              <h2 className="card-title-accent">Latest analysis</h2>
              {latestResume ? (
                <div className="mt-4 space-y-3 text-sm">
                  <p className="profile-row"><User size={17} /><strong>Name:</strong> <span>{latestResume.name || "Not detected"}</span></p>
                  <p className="profile-row"><Mail size={17} /><strong>Email:</strong> <span>{latestResume.email || "Not detected"}</span></p>
                  <div className="flex flex-wrap gap-2">{latestResume.skills?.map((skill) => <SkillBadge key={skill} skill={skill} />)}</div>
                </div>
              ) : <p className="mt-3 text-sm muted-text">Upload a resume to begin.</p>}
            </div>
            <div className="panel analysis-card p-5">
              <h2 className="card-title-accent warning-title"><AlertTriangle size={18} /> Missing skills</h2>
              <p className="mt-2 text-sm muted-text">Add these skills to boost your match score.</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {latestMatch?.missing_skills?.length ? latestMatch.missing_skills.map((skill) => <SkillBadge key={skill} skill={skill} variant="missing" />) : <p className="text-sm muted-text">No missing skills yet.</p>}
              </div>
            </div>
          </div>
          <div className="panel analysis-card p-5">
            <h2 className="card-title-accent"><Files size={18} /> Previous uploaded resumes</h2>
            <p className="mt-2 text-sm muted-text">Click a resume to open its full insights, strong points, score breakdown, and improvement plan.</p>
            <div className="resume-history-grid mt-5">
              {resumes.length ? resumes.map((resume) => (
                <article className="resume-history-card" key={resume.id}>
                  <Link className="resume-card-link" to={`/resumes/${resume.id}`}>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="resume-file-name">{getFileName(resume.file, resume.name || `Resume #${resume.id}`)}</p>
                        <p className="muted-text text-xs">Uploaded: {formatDate(resume.created_at)}</p>
                      </div>
                      <span className="score-badge">{resume.resume_score || 0}%</span>
                    </div>
                    <div className="score-track mt-4">
                      <div className="score-fill" style={{ width: `${Math.min(resume.resume_score || 0, 100)}%` }} />
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {resume.skills?.slice(0, 5).map((skill) => <SkillBadge key={skill} skill={skill} />)}
                      {!resume.skills?.length && <span className="muted-text text-xs">No skills detected</span>}
                    </div>
                    <p className="mt-4 text-sm font-semibold text-brand">View insights and suggestions</p>
                  </Link>
                  {resume.file && (
                    <a className="btn-secondary mt-4 w-full" href={getDownloadUrl(resume.file)} download target="_blank" rel="noreferrer">
                      <Download size={16} /> Download PDF
                    </a>
                  )}
                </article>
              )) : <p className="muted-text text-sm">No previous resumes uploaded yet.</p>}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
