# Vercel Deployment (Frontend) — PRENNITHE S G

## 1) Environment variable
In Vercel, add:

- `VITE_API_URL` = your Render backend base URL (e.g. `https://your-backend.onrender.com`)

## 2) Build command
Vercel will detect Vite, but use:
- Build Command: `npm run build`

## 3) Output
Vercel should use `dist/` output folder (standard for Vite).

## 4) Notes
- Contact form calls `${VITE_API_URL}/api/contact`
- Ensure CORS allows your Vercel domain (configured in `server/src/app.js`).

