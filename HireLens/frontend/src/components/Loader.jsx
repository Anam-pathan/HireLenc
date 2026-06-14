export default function Loader({ label = "Loading", size = "md" }) {
  const sizeClass = size === "sm" ? "loader-ring-sm" : "loader-ring";

  return (
    <span className="inline-flex items-center justify-center gap-2">
      <span className={sizeClass} aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}
