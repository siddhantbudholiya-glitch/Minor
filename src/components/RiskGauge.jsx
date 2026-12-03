import { LEVEL_COLORS } from "../utils.js";

export default function RiskGauge({ score, level }) {
  const color = LEVEL_COLORS[level] || "#1E6FD9";
  const len = Math.PI * 80;
  const dash = (Math.max(0, Math.min(100, score)) / 100) * len;
  const arc = "M20 100 A80 80 0 0 1 180 100";
  return (
    <div className="gauge">
      <svg viewBox="0 0 200 118" role="img" aria-label={`Risk score ${score} out of 100`}>
        <path d={arc} fill="none" stroke="#DCE6F5" strokeWidth="16" strokeLinecap="round" />
        <path d={arc} fill="none" stroke={color} strokeWidth="16" strokeLinecap="round" strokeDasharray={`${dash} ${len}`} />
        <text x="100" y="88" textAnchor="middle" className="gauge-score" fill={color}>{score}</text>
        <text x="100" y="110" textAnchor="middle" className="gauge-sub">out of 100</text>
      </svg>
      <div className="level-badge" style={{ background: color }}>{level} risk</div>
    </div>
  );
}
