import { useState } from "react";
import { formatBytes } from "../utils.js";

export default function EvidenceCard({ evidence, headers }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(evidence.sha256);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard may be blocked; ignore */
    }
  };
  return (
    <>
      <p className="hint">The hash is a fingerprint of the original .eml file. If even one byte changes, the hash changes, so it proves the evidence was not altered.</p>
      <div className="hash-row">
        <code className="mono">{evidence.sha256}</code>
        <button className="btn small" onClick={copy}>{copied ? "Copied" : "Copy"}</button>
      </div>
      <dl className="kv">
        <dt>File size</dt><dd>{formatBytes(evidence.size_bytes)}</dd>
        <dt>Message-ID</dt><dd className="mono wrap">{headers.message_id || "-"}</dd>
        <dt>Date header</dt><dd>{headers.date || "-"}</dd>
      </dl>
    </>
  );
}
