import { urlTags } from "../utils.js";

export default function UrlTable({ urls }) {
  if (!urls || urls.length === 0) return <p className="hint">No links found in this email.</p>;
  return (
    <table className="table">
      <thead>
        <tr><th>URL</th><th>Flags</th></tr>
      </thead>
      <tbody>
        {urls.map((u) => {
          const tags = urlTags(u);
          return (
            <tr key={u}>
              <td className="mono wrap">{u}</td>
              <td>
                {tags.length === 0 ? <span className="hint">-</span> : tags.map((t) => <span key={t} className="chip bad">{t}</span>)}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
