import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { user } = useAuth();
  return (
    <div className="dashboard-page max-w-2xl">
      <div className="page-heading">
        <h1>Profile</h1>
        <p>Manage your HireLens AI account details.</p>
      </div>
      <div className="panel mt-6 divide-y">
        {[
          ["Username", user?.username],
          ["Email", user?.email],
          ["Role", user?.is_staff ? "Admin" : "User"],
        ].map(([label, value]) => (
          <div key={label} className="flex items-center justify-between gap-4 p-5">
            <span className="text-sm font-medium muted-text">{label}</span>
            <span className="text-sm font-semibold">{value || "Not available"}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
