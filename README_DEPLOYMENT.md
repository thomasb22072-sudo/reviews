# CJ’s Landscaping Frontend – Vercel Deployment Guide

This repository is ready to deploy on Vercel.

## Prerequisites
- GitHub account (repo owner: thomasb22072-sudo)
- Vercel account
- Backend already deployed (Render recommended) and reachable via HTTPS

## Files Included
- package.json – scripts and dependencies
- vite.config.js – Vite configuration
- index.html – app entry
- src/ – React components and app
- public/ – static assets (favicon, etc.)
- tailwind.config.js, postcss.config.js – styling config
- vercel.json – Vercel build hints

## Environment Variables
Set this in Vercel → Project → Settings → Environment Variables:
- `VITE_BACKEND_URL` = `https://api.cjslandscaping.net` (or your Render backend URL)

The frontend reads this as the API base.

## Deploy Steps
1. Create a new GitHub repo named `cjs-landscaping-frontend`.
2. Push these frontend files to the repo.
3. In Vercel, click New Project → Import from GitHub → select `cjs-landscaping-frontend`.
4. Confirm settings:
   - Build command: `npm run build`
   - Output directory: `dist`
   - Framework: Vite (auto)
5. Add Environment Variable:
   - `VITE_BACKEND_URL` as described above
6. Deploy → get your live URL.

## Custom Domain
Attach `cjslandscaping.net`:
- In Vercel → Project → Settings → Domains → Add domain `cjslandscaping.net`
- DNS:
  - Apex (cjslandscaping.net): A record → `76.76.21.21`
  - www (www.cjslandscaping.net): CNAME → `cname.vercel-dns.com`
- After DNS propagates, set `cjslandscaping.net` as primary.

## Notes
- Do not hardcode the backend URL in code; always use `import.meta.env.VITE_BACKEND_URL`.
- If you change backend domain later, update the Vercel env var and redeploy.
- For review submissions to persist, ensure your backend has valid `DATABASE_URL` and `DATABASE_NAME` configured.
