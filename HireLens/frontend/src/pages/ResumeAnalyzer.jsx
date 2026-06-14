import { useEffect, useState } from "react";
import api from "../api/axios";
import ResumeUpload from "../components/ResumeUpload";
import ScoreCard from "../components/ScoreCard";
import SkillBadge from "../components/SkillBadge";
import SuggestionList from "../components/SuggestionList";
import { unwrapResults } from "../utils/helpers";

export default function ResumeAnalyzer() {
  const [resumes, setResumes] = useState([]);

  const load = () => api.get("/resumes/").then((res) => setResumes(unwrapResults(res.data)));

  useEffect(() => { load(); }, []);

  const latest = resumes[0];

  return (
    <div className="dashboard-page animated-page grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
      <div>
        <div className="page-heading">
          <h1>Resume Analyzer</h1>
          <p>Upload a resume and HireLens will parse, score, and suggest improvements.</p>
        </div>
        <div className="mt-6"><ResumeUpload onUploaded={load} /></div>
      </div>
      <div className="space-y-4">
        {latest ? (
          <>
            <ScoreCard title="Resume score" value={latest.resume_score} caption="Score out of 100." />
            <div className="panel analysis-card p-5">
              <h2 className="card-title-accent">Extracted profile</h2>
              <div className="mt-4 grid gap-3 text-sm md:grid-cols-2">
                <p><strong>Name:</strong> {latest.name || "Not detected"}</p>
                <p><strong>Email:</strong> {latest.email || "Not detected"}</p>
                <p><strong>Phone:</strong> {latest.phone || "Not detected"}</p>
                <p><strong>Weak sections:</strong> {latest.weak_sections?.join(", ") || "None"}</p>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">{latest.skills?.map((skill) => <SkillBadge key={skill} skill={skill} />)}</div>
            </div>
            <div className="panel analysis-card p-5">
              <h2 className="card-title-accent">Suggestions</h2>
              <p className="mt-2 text-sm muted-text">Detailed points to make your resume stronger and easier for recruiters to scan.</p>
              <div className="mt-4"><SuggestionList suggestions={latest.suggestions} /></div>
            </div>
          </>
        ) : (
          <div className="panel p-6 text-sm muted-text">No resumes uploaded yet.</div>
        )}
      </div>
    </div>
  );
}
