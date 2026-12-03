import { formatBytes, shortHash } from "../utils.js";

export default function AttachmentTable({ items }) {
  if (!items || items.length === 0) return <p className="hint">No attachments.</p>;
  return (
    <table className="table">
      <thead>
        <tr><th>File</th><th>Size</th><th>SHA-256</th><th>Flags</th></tr>
      </thead>
      <tbody>
        {items.map((a) => (
          <tr key={a.sha256 + a.filename}>
            <td className="wrap">{a.filename}</td>
            <td>{formatBytes(a.size)}</td>
            <td className="mono" title={a.sha256}>{shortHash(a.sha256)}</td>
            <td>
              {a.double_extension && <span className="chip bad">Double extension</span>}
              {a.risky_extension && <span className="chip bad">Executable / macro</span>}
              {!a.double_extension && !a.risky_extension && <span className="hint">-</span>}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
