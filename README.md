# Spin-to-Win Mini App — Perfect Package

This "perfect" package includes:
- Polished frontend `index.html` with Warpcast auth listener (postMessage), confetti, sounds, fast spin, nicer visuals.
- `config.json` for client-side quick config (replace values after deploy).
- `farcaster.json` manifest for Farcaster/Warpcast registration.
- `supabase.sql` (same as before) for DB schema & `update_user_points` RPC.
- `server/` production-ready Node(18+) server with example `package.json` and `server.js` (uses Supabase service role).
- `vercel.json` for easy deployment to Vercel.
- `README.md` with exact git + deploy commands.

## Quick deploy steps (GitHub Pages frontend + Vercel server)

1. Create GitHub repo (e.g. `spin-miniapp-perfect`) and push files:
   ```bash
   git init
   git add .
   git commit -m "Initial perfect spin-miniapp"
   git branch -M main
   git remote add origin https://github.com/YOUR_GITHUB_USERNAME/spin-miniapp-perfect.git
   git push -u origin main
   ```

2. Enable **GitHub Pages** on the repo: Settings -> Pages -> Branch `main` -> `/ (root)`.
   Frontend URL will be: `https://YOUR_GITHUB_USERNAME.github.io/spin-miniapp-perfect/`

3. Deploy server to **Vercel**:
   - Install Vercel CLI and run `vercel` in the repo root, or push to Vercel connected Git repo.
   - Set environment variables on Vercel: `SUPABASE_URL`, `SUPABASE_SERVICE_KEY`, `SPIN_API_KEY`, and optionally `MAX_SPINS_PER_DAY`.
   - After deploy, set `SERVER_API_BASE` in `config.json` and `farcaster.json` (homepage) to your Vercel URL.

4. Run `supabase.sql` in Supabase SQL editor to create tables & RPC.

5. Register Mini App on Warpcast developer portal and use manifest URL:
   `https://YOUR_GITHUB_USERNAME.github.io/spin-miniapp-perfect/farcaster.json`

## Need me to do any of these for you?
I can:
- Create the GitHub repo and push these files (you'll need to provide a GitHub personal access token OR run git commands locally). I will give exact commands and a small script you can run.
- Deploy the server to Vercel (I will provide `vercel` commands and env var list).
- Walk through Warpcast auth implementation (server + client verification).

Tell me which of the following you'd like **me to prepare now** (I'll give step-by-step or scripts):
A) Git commands + simple script to push repo (you run it).  
B) Vercel deployment steps + env variables (I prepare env list).  
C) I'll prepare a GitHub Actions workflow that auto-deploys to Pages and Vercel on push.  
D) Full Warpcast auth implementation example (client + server signature verification).  
E) I will generate the ZIP for you to download now (done) and guide you live through deploy steps.
