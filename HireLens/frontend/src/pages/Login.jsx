import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Loader from "../components/Loader";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login, loading } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    try {
      await login(form);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.non_field_errors?.[0] || "Login failed.");
    }
  };

  return (
    <main className="auth-shell animated-page mx-auto grid min-h-[calc(100vh-8rem)] max-w-md place-items-center px-4 py-10">
      <form className="panel w-full p-6 dark:border-slate-800 dark:bg-slate-900" onSubmit={submit}>
        <h1 className="text-2xl font-bold text-ink dark:text-white">Welcome back</h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Log in to analyze resumes and match jobs.</p>
        <div className="mt-6 space-y-4">
          <input className="input" placeholder="Username" value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} required />
          <input className="input" placeholder="Password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
        </div>
        {error && <p className="mt-4 rounded-lg bg-rose-50 p-3 text-sm text-rose-700">{error}</p>}
        <button className="btn-primary mt-6 w-full" disabled={loading}>{loading ? <Loader label="Logging in" size="sm" /> : "Login"}</button>
        <p className="mt-4 text-center text-sm text-slate-500">No account? <Link className="font-semibold text-brand" to="/register">Register</Link></p>
      </form>
    </main>
  );
}
