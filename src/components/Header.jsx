export default function Header({ tab, setTab, online }) {
  const tabs = [
    { id: "analyze", label: "Analyze" },
    { id: "history", label: "History" },
  ];
  return (
    <header className="app-header">
      <div className="brand">
        <svg viewBox="0 0 110 132" width="46" height="55" fill="none" stroke="#fff" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
          <path d="M55 3 L106 20 V64 C106 98 82 118 55 129 C28 118 4 98 4 64 V20 Z" fill="#1D5DC0" />
          <rect x="28" y="46" width="54" height="38" rx="4" fill="#fff" />
          <polyline points="29,48 55,69 81,48" stroke="#1D5DC0" />
        </svg>
        <div>
          <h1>AI-Powered Email Threat Detection, Geolocation &amp; Digital Forensics System</h1>
          <p className="tagline">Smarter Emails. Safer Users. Stronger Digital Evidence.</p>
        </div>
      </div>
      <nav className="tabs">
        {tabs.map((t) => (
          <button key={t.id} className={`tab ${tab === t.id ? "active" : ""}`} onClick={() => setTab(t.id)}>
            {t.label}
          </button>
        ))}
        <span className={`status ${online ? "on" : "off"}`} title="FastAPI backend status">
          <i /> {online ? "Backend online" : "Backend offline (demo mode)"}
        </span>
      </nav>
    </header>
  );
}
