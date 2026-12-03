import Card from "./Card.jsx";
import { LEVEL_COLORS } from "../utils.js";

export default function History({ items, onOpen, onClear }) {
  const total = items.length;
  const threats = items.filter((i) => i.result.risk.score >= 50).length;
  const avg = total ? Math.round(items.reduce((s, i) => s + i.result.risk.score, 0) / total) : 0;

  return (
    <>
      <div className="stats">
        <Card color="blue"><div className="stat"><b>{total}</b><span>Emails scanned</span></div></Card>
        <Card color="red"><div className="stat"><b>{threats}</b><span>Threats (score 50+)</span></div></Card>
        <Card color="purple"><div className="stat"><b>{avg}</b><span>Average risk score</span></div></Card>
      </div>
      <Card title="Scan history" color="teal">
        {total === 0 ? (
          <p className="hint">No scans yet. Analyze an email (or a demo) and it will appear here. History is kept in this browser only.</p>
        ) : (
          <>
            <table className="table">
              <thead>
                <tr><th>Time</th><th>Subject</th><th>From</th><th>Score</th><th></th></tr>
              </thead>
              <tbody>
                {items.map((i) => (
                  <tr key={i.id}>
                    <td>{new Date(i.time).toLocaleString()}</td>
                    <td className="wrap">{i.result.headers.subject || i.filename}</td>
                    <td className="wrap">{i.result.headers.from_addr}</td>
                    <td>
                      <span className="score-pill" style={{ background: LEVEL_COLORS[i.result.risk.level] }}>
                        {i.result.risk.score} {i.result.risk.level}
                      </span>
                    </td>
                    <td><button className="btn small" onClick={() => onOpen(i.result)}>Open</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
            <button className="btn small danger" onClick={onClear}>Clear history</button>
          </>
        )}
      </Card>
    </>
  );
}
