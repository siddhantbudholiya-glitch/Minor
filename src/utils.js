export const LEVEL_COLORS = {
  Low: "#14956B",
  Medium: "#E8A12E",
  High: "#E8772E",
  Critical: "#E5384A",
};

export function formatBytes(n) {
  if (n == null) return "-";
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / 1024 / 1024).toFixed(1)} MB`;
}

export function hostOf(url) {
  try {
    return new URL(url).hostname.toLowerCase();
  } catch {
    return "";
  }
}

const SHORTENERS = ["bit.ly", "tinyurl.com", "t.co", "goo.gl", "ow.ly", "is.gd", "buff.ly", "cutt.ly", "rb.gy", "shorturl.at"];

export function urlTags(url) {
  const tags = [];
  const host = hostOf(url);
  if (SHORTENERS.includes(host)) tags.push("Shortened");
  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host)) tags.push("Raw IP");
  if (url.toLowerCase().startsWith("http://")) tags.push("No HTTPS");
  return tags;
}

export function shortHash(h, n = 12) {
  return h ? `${h.slice(0, n)}...${h.slice(-6)}` : "-";
}
