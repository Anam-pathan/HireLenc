import { UploadCloud } from "lucide-react";
import { useRef, useState } from "react";
import api from "../api/axios";
import Loader from "./Loader";

export default function ResumeUpload({ onUploaded }) {
  const inputRef = useRef(null);
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleFile = (selected) => {
    setError("");
    setMessage("");
    if (!selected) return;
    if (!selected.name.match(/\.(pdf|docx)$/i)) {
      setError("Upload a PDF or DOCX resume.");
      return;
    }
    setFile(selected);
  };

  const upload = async () => {
    if (!file) {
      setError("Choose a resume first.");
      return;
    }
    const formData = new FormData();
    formData.append("file", file);
    setLoading(true);
    setError("");
    try {
      const res = await api.post("/resumes/upload/", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setMessage("Resume uploaded and analyzed successfully.");
      setFile(null);
      onUploaded?.(res.data);
    } catch (err) {
      setError(err.response?.data?.file?.[0] || err.response?.data?.detail || "Upload failed. Check the backend server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="panel relative p-5 dark:border-slate-800 dark:bg-slate-900">
      <div
        className="upload-zone grid cursor-pointer place-items-center rounded-lg border-2 border-dashed border-slate-300 bg-slate-50/85 px-6 py-10 text-center transition hover:border-brand hover:bg-blue-50 dark:border-slate-700 dark:bg-slate-950 dark:hover:bg-slate-900"
        onClick={() => inputRef.current?.click()}
        onDragOver={(event) => event.preventDefault()}
        onDrop={(event) => {
          event.preventDefault();
          handleFile(event.dataTransfer.files[0]);
        }}
      >
        <UploadCloud className="mb-3 text-brand" size={38} />
        <p className="font-semibold text-ink dark:text-white">{file ? file.name : "Drop your resume here"}</p>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">PDF or DOCX, up to 10 MB</p>
        <input ref={inputRef} type="file" className="hidden" accept=".pdf,.docx" onChange={(event) => handleFile(event.target.files[0])} />
        {loading && <div className="processing-overlay"><Loader label="Analyzing resume" /></div>}
      </div>
      <button className="btn-primary mt-4 w-full" onClick={upload} disabled={loading}>{loading ? <Loader label="Analyzing PDF" size="sm" /> : "Upload Resume"}</button>
      {message && <p className="mt-3 rounded-lg bg-emerald-50 p-3 text-sm text-emerald-700">{message}</p>}
      {error && <p className="mt-3 rounded-lg bg-rose-50 p-3 text-sm text-rose-700">{error}</p>}
    </div>
  );
}
