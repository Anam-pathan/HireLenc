import { useEffect, useState } from "react";
import api from "../api/axios";

export default function Recommendations() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/recommendations/")
      .then((res) => setItems(res.data))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="dashboard-page">
      <div className="page-heading">
        <h1>Recommended Jobs</h1>
        <p>Roles inferred from your latest resume skills.</p>
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {loading && <p className="panel p-5">Loading recommendations...</p>}
        {!loading && !items.length && <p className="panel p-5 text-sm muted-text">Upload a resume to get recommendations.</p>}
        {items.map((item) => (
          <article key={item.id} className="panel analysis-card p-5">
            <p className="text-lg font-bold">{item.recommended_role}</p>
            <p className="mt-3 text-sm">{item.reason}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
