export default function SkillBadge({ skill, variant = "neutral" }) {
  return <span className={`skill-badge ${variant}`}>{skill}</span>;
}
