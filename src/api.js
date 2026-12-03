// All backend calls live here.
// - Local dev: Vite proxies /api -> http://127.0.0.1:8000 (see vite.config.js), so BASE = "/api".
// - Deployed:  set the VITE_API_URL environment variable (e.g. https://my-backend.onrender.com)
//              on Vercel/Netlify. If it is not set, the site runs in demo mode.
const BASE = (import.meta.env.VITE_API_URL || "/api").replace(/\/$/, "");

export async function checkHealth() {
  try {
    const res = await fetch(`${BASE}/health`);
    return res.ok;
  } catch {
    return false;
  }
}

export async function analyzeFile(file) {
  const form = new FormData();
  form.append("file", file);
  const res = await fetch(`${BASE}/analyze`, { method: "POST", body: form });
  if (!res.ok) {
    let detail = `Server returned ${res.status}`;
    try {
      const body = await res.json();
      if (body.detail) detail = body.detail;
    } catch {
      /* ignore */
    }
    throw new Error(detail);
  }
  return res.json();
}
