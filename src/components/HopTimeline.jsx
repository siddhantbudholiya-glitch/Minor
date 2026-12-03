// Received chain, oldest -> newest. The hop the backend marks as "origin" is highlighted.
export default function HopTimeline({ hops, origin }) {
  if (!hops || hops.length === 0) return <p className="hint">No Received headers found.</p>;
  return (
    <ol className="hops">
      {hops.map((h, i) => {
        const isOrigin = origin && origin.hop_index === i;
        return (
          <li key={i} className={isOrigin ? "origin" : ""}>
            <div className="hop-dot">{i + 1}</div>
            <div className="hop-body">
              <div className="hop-title">
                {h.from_host || "unknown"} <span className="arrow">&rarr;</span> {h.by_host || "unknown"}
                {isOrigin && <em className="tag">Origin</em>}
              </div>
              <div className="hop-meta">
                {h.ips.length ? `IP: ${h.ips.join(", ")}` : "No IP in this hop"}
                {h.ips.length > 0 && h.public_ips.length === 0 && " (private)"}
                {h.timestamp && ` | ${new Date(h.timestamp).toUTCString()}`}
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
