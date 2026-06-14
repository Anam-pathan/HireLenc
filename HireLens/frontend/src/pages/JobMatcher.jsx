import { useEffect, useMemo, useState } from "react";
import { CheckCircle2, ListChecks, Target, XCircle } from "lucide-react";
import api from "../api/axios";
import Loader from "../components/Loader";
import ScoreCard from "../components/ScoreCard";
import SkillBadge from "../components/SkillBadge";
import SuggestionList from "../components/SuggestionList";
import { getExactMatchChecklist, unwrapResults } from "../utils/helpers";

export default function JobMatcher() {
  const [resumes, setResumes] = useState([]);
  const [form, setForm] = useState({ resume_id: "", title: "", description: "" });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/resumes/").then((res) => {
      const items = unwrapResults(res.data);
      setResumes(items);
      if (items[0]) setForm((current) => ({ ...current, resume_id: items[0].id }));
    });
  }, []);

  const submit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await api.post("/matcher/match/", { ...form, resume_id: Number(form.resume_id) });
      setResult(res.data);
    } catch (err) {
      setError(err.response?.data?.description?.[0] || err.response?.data?.resume_id?.[0] || "Unable to match this job description.");
    } finally {
      setLoading(false);
    }
  };

  const exactChecklist = useMemo(() => getExactMatchChecklist(result || {}), [result]);

  return (
    <div className="dashboard-page animated-page grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
      <form className="panel relative p-5" onSubmit={submit}>
        <div className="page-heading">
          <h1>Job Description Matcher</h1>
          <p>Paste a job description to compare required skills with your resume.</p>
        </div>
        <div className="mt-6 space-y-4">
          <select className="input" value={form.resume_id} onChange={(e) => setForm({ ...form, resume_id: e.target.value })} required>
            <option value="">Select resume</option>
            {resumes.map((resume) => <option key={resume.id} value={resume.id}>{resume.name || `Resume #${resume.id}`}</option>)}
          </select>
          <input className="input" placeholder="Job title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          <textarea className="input min-h-64" placeholder="Paste job description..." value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required />
        </div>
        {error && <p className="mt-4 rounded-lg bg-rose-50 p-3 text-sm text-rose-700">{error}</p>}
        <button className="btn-primary mt-5 w-full" disabled={loading || !resumes.length}>{loading ? <Loader label="Matching job" size="sm" /> : "Generate Match Score"}</button>
        {loading && <div className="processing-overlay"><Loader label="Reading job description" /></div>}
      </form>

      <div className="job-match-results">
        {result ? (
          <>
            <ScoreCard title="Job match score" value={result.match_score} caption={result.job_title} />
            <div className="panel analysis-card exact-match-panel p-5">
              <h2 className="card-title-accent"><ListChecks size={18} /> Exact-match checklist</h2>
              <div className="exact-match-list mt-4">
                {exactChecklist.map((item) => (
                  <article className={`exact-match-item ${item.done ? "done" : ""}`} key={item.title}>
                    {item.done ? <CheckCircle2 size={18} /> : <XCircle size={18} />}
                    <div>
                      <p>{item.title}</p>
                      <span>{item.detail}</span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
            <div className="technology-match-grid">
              <div className="panel analysis-card compact-match-card p-5">
                <h2 className="card-title-accent"><Target size={18} /> Required technologies</h2>
                <p className="mt-2 text-sm muted-text">Detected from the job description.</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {result.required_skills?.length ? result.required_skills.map((skill) => <SkillBadge key={skill} skill={skill} />) : <p className="muted-text text-sm">No required technologies detected.</p>}
                </div>
              </div>
              <div className="panel analysis-card compact-match-card p-5">
                <h2 className="card-title-accent"><CheckCircle2 size={18} /> Matched technologies</h2>
                <p className="mt-2 text-sm muted-text">Already visible in your resume.</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {result.matched_skills?.length ? result.matched_skills.map((skill) => <SkillBadge key={skill} skill={skill} variant="match" />) : <p className="muted-text text-sm">No exact matches found yet.</p>}
                </div>
              </div>
              <div className="panel analysis-card compact-match-card p-5">
                <h2 className="card-title-accent warning-title"><XCircle size={18} /> Missing technologies</h2>
                <p className="mt-2 text-sm muted-text">Add these with project proof.</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {result.missing_skills?.length ? result.missing_skills.map((skill) => <SkillBadge key={skill} skill={skill} variant="missing" />) : <SkillBadge skill="No missing technologies detected" variant="match" />}
                </div>
              </div>
            </div>
            <div className="panel analysis-card p-5">
              <h2 className="card-title-accent">Suggestions to match this job exactly</h2>
              <p className="mt-2 text-sm muted-text">Use these points to edit your resume for this specific job description.</p>
              <div className="mt-4"><SuggestionList suggestions={result.suggestions} /></div>
            </div>
          </>
        ) : (
          <div className="panel p-6 text-sm muted-text">Your match result will appear here.</div>
        )}
      </div>
    </div>
  );
}
