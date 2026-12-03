import { useRef, useState } from "react";
import Card from "./Card.jsx";

export default function UploadCard({ onAnalyze, onDemo, loading, online }) {
  const inputRef = useRef(null);
  const [file, setFile] = useState(null);
  const [drag, setDrag] = useState(false);

  return (
    <Card title="Analyze an email" color="blue">
      <div
        className={`dropzone ${drag ? "drag" : ""}`}
        onClick={() => inputRef.current && inputRef.current.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setDrag(true);
        }}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDrag(false);
          if (e.dataTransfer.files[0]) setFile(e.dataTransfer.files[0]);
        }}
      >
        <input ref={inputRef} type="file" accept=".eml,message/rfc822" hidden onChange={(e) => e.target.files[0] && setFile(e.target.files[0])} />
        <svg viewBox="0 0 64 48" width="64" height="48" fill="none" stroke="#1E6FD9" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
          <rect x="3" y="4" width="58" height="40" rx="5" />
          <polyline points="4,8 32,30 60,8" />
        </svg>
        <p className="dz-main">{file ? file.name : "Drop a .eml file here, or click to browse"}</p>
        <p className="dz-sub">{file ? `${(file.size / 1024).toFixed(1)} KB` : "Gmail: open the email, then menu (three dots) > Download message"}</p>
      </div>

      <div className="row">
        <button className="btn primary" disabled={!file || loading} onClick={() => onAnalyze(file)}>
          {loading ? "Analyzing..." : "Analyze email"}
        </button>
        <button className="btn" onClick={() => onDemo("phishing")}>Demo: phishing email</button>
        <button className="btn" onClick={() => onDemo("legit")}>Demo: safe email</button>
      </div>
      {!online && (
        <p className="hint warn">
          Backend is not reachable, so "Analyze email" will fail. Start FastAPI (see README) or use the demo buttons.
        </p>
      )}
    </Card>
  );
}
