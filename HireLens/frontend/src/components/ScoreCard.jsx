export default function ScoreCard({ title, value = 0, caption }) {
  return (
    <div className="panel stat-card p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="stat-label">{title}</p>
          <p className="stat-number gradient-text mt-2">{value}%</p>
        </div>
        <span className="score-badge">Score</span>
      </div>
      <div className="score-track mt-5">
        <div className="score-fill" style={{ width: `${Math.min(value, 100)}%` }} />
      </div>
      {caption && <p className="stat-caption">{caption}</p>}
    </div>
  );
}
