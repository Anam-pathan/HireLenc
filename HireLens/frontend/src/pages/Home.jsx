import { ArrowRight, BarChart3, BrainCircuit, FileText, SearchCheck, Sparkles, Target, UploadCloud } from "lucide-react";
import { Link } from "react-router-dom";

export default function Home() {
  const features = [
    ["indigo", BrainCircuit, "AI Resume Analysis", "Extract skills, contact details, weak sections, and recruiter-ready improvements from every resume."],
    ["cyan", Target, "Job Match Scoring", "Compare a resume against real job descriptions and see matched skills, gaps, and focused suggestions."],
    ["green", Sparkles, "Role Recommendations", "Turn your strongest skills into practical job direction with clean, confidence-building guidance."],
  ];

  const stats = [
    ["82%", "Average resume clarity boost"],
    ["4x", "Faster job-fit review"],
    ["30+", "Skills detected"],
    ["24/7", "Analysis workspace"],
  ];

  return (
    <main>
      <section className="hero">
        <div className="site-container hero-grid">
          <div className="reveal">
            <p className="hero-eyebrow"><Sparkles size={16} /> Resume intelligence for modern hiring</p>
            <h1 className="hero-title">HireLens AI Resume Analyzer & Job Matcher</h1>
            <p className="hero-subtitle">
              Upload a resume, extract key profile details, compare it against job descriptions, uncover missing skills, and discover roles that fit your strengths.
            </p>
            <div className="hero-actions">
              <Link to="/analyzer" className="btn-primary"><FileText size={18} /> Upload Resume</Link>
              <Link to="/matcher" className="btn-secondary"><SearchCheck size={18} /> Match Job</Link>
            </div>
          </div>
          <div className="hero-visual reveal">
            <div className="hero-panel">
              {[
                ["Resume Score", "82%", "Clear skills section, strong projects, needs more metrics."],
                ["Job Match", "68%", "Matched React, Python, SQL. Missing Docker and AWS."],
                ["Recommended Role", "Full Stack Developer", "Best fit based on current skill coverage."],
              ].map(([label, value, copy]) => (
                <div key={label} className="hero-card">
                  <div className="flex items-center gap-3">
                    <BarChart3 className="text-brand" size={22} />
                    <p className="text-sm font-semibold text-slate-500">{label}</p>
                  </div>
                  <p className="gradient-text mt-3 text-2xl font-bold">{value}</p>
                  <p className="mt-2 text-sm text-slate-500">{copy}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="site-section">
        <div className="site-container">
          <div className="section-heading reveal">
            <span className="section-eyebrow">Platform</span>
            <h2>Everything candidates need to sharpen their job search</h2>
          </div>
          <div className="feature-grid">
            {features.map(([variant, Icon, title, copy]) => (
              <article key={title} className="card feature-card reveal">
                <span className={`icon-badge ${variant}`}><Icon size={26} /></span>
                <h3>{title}</h3>
                <p className="mt-3 text-slate-600">{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="site-section section-muted">
        <div className="site-container stats-grid">
          {stats.map(([number, label]) => (
            <div key={label} className="metric-card reveal">
              <p className="metric-number">{number}</p>
              <p className="metric-label">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="site-section">
        <div className="site-container">
          <div className="section-heading reveal">
            <span className="section-eyebrow">Trusted workflow</span>
            <h2>Built for a polished, professional resume review experience</h2>
          </div>
          <div className="testimonial-grid">
            {[
              ["VR", "Viren R.", "Candidate", "The resume score makes weak sections obvious without making the process feel complicated."],
              ["AR", "Aarav M.", "Placement Lead", "Job matching turns a long description into clear skills, gaps, and next steps."],
              ["NS", "Neha S.", "Recruiter", "The interface feels clean, fast, and focused on the decisions candidates actually need."],
            ].map(([initials, name, role, quote]) => (
              <article key={name} className="testimonial-card reveal">
                <div className="quote-mark">"</div>
                <p className="text-slate-700">{quote}</p>
                <div className="mt-5 flex items-center gap-3">
                  <span className="testimonial-avatar">{initials}</span>
                  <div>
                    <p className="font-bold text-slate-900">{name}</p>
                    <p className="text-sm text-slate-500">{role}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-10 flex justify-center">
            <Link to="/register" className="btn-primary"><UploadCloud size={18} /> Start Analyzing <ArrowRight size={18} /></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
