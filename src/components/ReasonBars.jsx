// "Why was this flagged?" - one bar per reason, longer bar = bigger contribution.
// Phase 2 (ML + SHAP) will return reasons in the same {points, reason} shape.
export default function ReasonBars({ reasons }) {
  if (!reasons || reasons.length === 0) {
    return <p className="hint">No risk indicators were found in this email.</p>;
  }
  const max = Math.max(...reasons.map((r) => r.points), 1);
  return (
    <ul className="reasons">
      {reasons.map((r, i) => (
        <li key={i}>
          <div className="reason-text">{r.reason}</div>
          <div className="reason-bar">
            <span style={{ width: `${(r.points / max) * 100}%` }} />
            <b>+{r.points}</b>
          </div>
        </li>
      ))}
    </ul>
  );
}
