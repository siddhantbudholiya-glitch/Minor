import Card from "./Card.jsx";
import RiskGauge from "./RiskGauge.jsx";
import ReasonBars from "./ReasonBars.jsx";
import AuthBadges from "./AuthBadges.jsx";
import HopTimeline from "./HopTimeline.jsx";
import GeoMap from "./GeoMap.jsx";
import UrlTable from "./UrlTable.jsx";
import AttachmentTable from "./AttachmentTable.jsx";
import EvidenceCard from "./EvidenceCard.jsx";

const VERDICT = {
  Critical: "Very likely malicious. Do not click links or open attachments.",
  High: "Likely malicious. Treat with extreme caution.",
  Medium: "Suspicious. Verify the sender through another channel.",
  Low: "No strong threat indicators found.",
};

export default function ResultView({ result }) {
  const { headers, risk, authentication, forensics, geolocation, urls, attachments, evidence } = result;
  return (
    <div className="result">
      <Card color={risk.score >= 50 ? "red" : "green"} className="summary">
        <div className="summary-grid">
          <RiskGauge score={risk.score} level={risk.level} />
          <div>
            <h2 className="verdict">{VERDICT[risk.level]}</h2>
            <dl className="kv">
              <dt>Subject</dt><dd>{headers.subject || "-"}</dd>
              <dt>From</dt><dd>{headers.from_name ? `${headers.from_name} <${headers.from_addr}>` : headers.from_addr}</dd>
              <dt>To</dt><dd>{headers.to || "-"}</dd>
              <dt>Date</dt><dd>{headers.date || "-"}</dd>
            </dl>
            <button className="btn small no-print" onClick={() => window.print()}>Print / Save as PDF report</button>
          </div>
        </div>
      </Card>

      <div className="grid-2">
        <Card title="Why was it flagged?" color="orange">
          <ReasonBars reasons={risk.reasons} />
        </Card>
        <Card title="Sender authentication" color="purple">
          <AuthBadges auth={authentication} spoofing={forensics.spoofing} />
        </Card>
      </div>

      <div className="grid-2">
        <Card title="Email path (Received chain)" color="teal">
          <HopTimeline hops={forensics.hops} origin={forensics.origin} />
        </Card>
        <Card title="Origin geolocation" color="green">
          <GeoMap geo={geolocation} />
        </Card>
      </div>

      <div className="grid-2">
        <Card title="Links found" color="blue">
          <UrlTable urls={urls} />
        </Card>
        <Card title="Attachments" color="blue">
          <AttachmentTable items={attachments} />
        </Card>
      </div>

      <Card title="Forensic evidence" color="purple">
        <EvidenceCard evidence={evidence} headers={headers} />
      </Card>
    </div>
  );
}
