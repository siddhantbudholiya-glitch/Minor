const tone = (v) => (v === "pass" ? "good" : ["fail", "softfail", "permerror"].includes(v) ? "bad" : "neutral");

const SPOOF_LABELS = {
  from_returnpath_mismatch: "From and Return-Path domains differ",
  from_replyto_mismatch: "Reply-To goes to a different domain",
  suspicious_tld: "High-abuse sender TLD",
  display_name_spoof: "Display name impersonates a brand",
  lookalike_domain: "Look-alike domain",
};

export default function AuthBadges({ auth, spoofing }) {
  const flags = Object.entries(SPOOF_LABELS).filter(([k]) => spoofing && spoofing[k]);
  return (
    <>
      <div className="auth-row">
        {["spf", "dkim", "dmarc"].map((k) => (
          <div key={k} className={`auth auth-${tone(auth[k])}`}>
            <span>{k.toUpperCase()}</span>
            <b>{auth[k]}</b>
          </div>
        ))}
      </div>
      <h4 className="sub">Spoofing checks</h4>
      {flags.length === 0 ? (
        <p className="hint">No spoofing indicators found.</p>
      ) : (
        <div className="chips">
          {flags.map(([k, label]) => (
            <span key={k} className="chip bad">{label}</span>
          ))}
          {spoofing.brand_claimed && <span className="chip">Claimed brand: {spoofing.brand_claimed}</span>}
        </div>
      )}
    </>
  );
}
