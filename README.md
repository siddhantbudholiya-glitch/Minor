# Frontend - Email Threat Detection, Geolocation & Digital Forensics

React + Vite dashboard for the project. It talks to the FastAPI backend (`POST /analyze`),
and also works **without the backend** using built-in demo data.

## 1. Run it (demo mode, no backend needed)

Install Node.js 18+ first (https://nodejs.org), then:

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173 and click **"Demo: phishing email"**.

## 2. Connect the real backend

In a second terminal, from the project root (where `backend/` is):

```bash
pip install -r requirements.txt
uvicorn backend.app.main:app --reload
```

Keep `npm run dev` running. The header badge turns to **"Backend online"**. Now upload any `.eml` file.
(Vite forwards `/api/*` to http://127.0.0.1:8000, see `vite.config.js`, so there are no CORS problems.)

## 3. Where to look

| You want to change | File |
|---|---|
| Page layout, tabs, state | `src/App.jsx` |
| Top header / tabs / backend status | `src/components/Header.jsx` |
| Upload box, demo buttons | `src/components/UploadCard.jsx` |
| Whole result page (which cards, what order) | `src/components/ResultView.jsx` |
| Risk meter | `src/components/RiskGauge.jsx` |
| "Why flagged" bars | `src/components/ReasonBars.jsx` |
| SPF/DKIM/DMARC + spoofing chips | `src/components/AuthBadges.jsx` |
| Received-chain timeline | `src/components/HopTimeline.jsx` |
| Map | `src/components/GeoMap.jsx` |
| Links / attachments / hash | `UrlTable.jsx`, `AttachmentTable.jsx`, `EvidenceCard.jsx` |
| Scan history + stats | `src/components/History.jsx` |
| Colours, fonts, spacing | `src/styles.css` |
| Backend URL / API calls | `src/api.js`, `vite.config.js` |
| Demo data (= API response shape) | `src/mockData.js` |

## 4. API contract (what the backend returns)

See `src/mockData.js` - it has the exact JSON shape of `POST /analyze`
(`risk`, `authentication`, `forensics`, `geolocation`, `urls`, `attachments`, `evidence`, `headers`).
If the backend team changes a field name, update the components and `mockData.js` together.

## 5. Next steps for the frontend

- Replace the keyword reasons with SHAP explanations once the ML model is ready (same `{points, reason}` shape).
- Add Gmail connect (OAuth) button + auto-refresh of the inbox scan.
- Add login and user management page (architecture slide).
- Add real push notifications (browser Notification API / WebSocket) for the Notifications box.

## 6. Deploy (Vercel, free)

1. Push the `frontend` folder to a GitHub repository.
2. Go to https://vercel.com, sign in with GitHub, click **Add New > Project**, pick the repo.
3. Settings: **Framework Preset = Vite**, **Root Directory = frontend** (if the repo root is the whole project),
   Build Command `npm run build`, Output Directory `dist`. Click **Deploy**.
4. You get a link like `https://your-project.vercel.app`. Without a backend it runs in **demo mode** (use the demo buttons).
5. When the backend is deployed (Render/Railway), add the environment variable
   `VITE_API_URL = https://your-backend-url` in Vercel (Settings > Environment Variables) and **Redeploy**.
   On the backend, allow your Vercel domain with FastAPI `CORSMiddleware`.

No-GitHub option: run `npm run build`, then drag the generated `dist` folder onto https://app.netlify.com/drop.
