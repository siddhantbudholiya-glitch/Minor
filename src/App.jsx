import { useEffect, useState } from "react";
import Header from "./components/Header.jsx";
import UploadCard from "./components/UploadCard.jsx";
import ResultView from "./components/ResultView.jsx";
import History from "./components/History.jsx";
import { analyzeFile, checkHealth } from "./api.js";
import { MOCK_LEGIT, MOCK_PHISHING } from "./mockData.js";

const STORAGE_KEY = "ef_history_v1";

function loadHistory() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

export default function App() {
  const [tab, setTab] = useState("analyze");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [online, setOnline] = useState(false);
  const [history, setHistory] = useState(loadHistory);

  useEffect(() => {
    checkHealth().then(setOnline);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
    } catch {
      /* storage full or blocked */
    }
  }, [history]);

  const show = (res, filename) => {
    setResult(res);
    setTab("analyze");
    setHistory((h) => [{ id: Date.now(), time: new Date().toISOString(), filename, result: res }, ...h].slice(0, 20));
  };

  const handleAnalyze = async (file) => {
    setLoading(true);
    setError("");
    try {
      show(await analyzeFile(file), file.name);
    } catch (e) {
      setError(`Could not analyze the email: ${e.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleDemo = (kind) => {
    setError("");
    show(kind === "phishing" ? MOCK_PHISHING : MOCK_LEGIT, `demo-${kind}.eml`);
  };

  return (
    <div className="app">
      <Header tab={tab} setTab={setTab} online={online} />
      <main className="container">
        {tab === "analyze" && (
          <>
            <div className="no-print">
              <UploadCard onAnalyze={handleAnalyze} onDemo={handleDemo} loading={loading} online={online} />
            </div>
            {error && <div className="error">{error}</div>}
            {result && <ResultView result={result} />}
          </>
        )}
        {tab === "history" && (
          <History
            items={history}
            onOpen={(r) => {
              setResult(r);
              setTab("analyze");
            }}
            onClear={() => setHistory([])}
          />
        )}
      </main>
      <footer className="footer">Team project | Email Threat Detection, Geolocation &amp; Digital Forensics</footer>
    </div>
  );
}
