# Agents

## Dev Commands
- `pnpm dev` - Start dev server at localhost:3000
- `pnpm build` - Production build (`output: 'standalone'`)
- `pnpm lint` - ESLint
- `npx tsc --noEmit` - Typecheck (builds skip type errors, run it manually)

## Architecture
- Next.js App Router project (app/page.tsx is the entrypoint)
- Path alias: `@/*` maps to project root
- Components live in `components/`, UI primitives in `components/ui/`
- Site data (contact info, projects, legal links) lives in `lib/site.ts` — single source of truth
- Animations: GSAP (`lib/gsap.ts` registers plugins) for hero and project bento; CSS for the rest
- No tests configured

## Notable Config
- `next.config.mjs`: `output: 'standalone'`, `ignoreBuildErrors: true` - TypeScript errors do not block builds
- `tsconfig.json`: Strict mode enabled
- `pnpm` with `hono` override to `4.12.25`
- Tailwind CSS v4 (uses `@tailwindcss/postcss`). If a new class does not apply in dev, delete `.next` and restart

## Deploy (production)
Production (https://hectorcastillo.net) runs on the owner's homelab, not on Vercel:
Cloudflare → Nginx → PM2 → Next.js standalone, in a Proxmox LXC (CT 107, `192.168.1.59`, 1 vCPU / 512 MiB).

Deploy from the local Windows machine:

```powershell
.\deploy.ps1
```

What it does:
1. `pnpm build` locally (the LXC is too small to compile)
2. Copies `.next/static`, `public/` and `.env.local` into `.next/standalone`
3. Packs `standalone/` (~50 MB) into `%TEMP%\opencode\landing-standalone.tar.gz` and uploads it with `scp`
4. On the server: `pm2 delete landing-page` → extract into `/var/www/hectorcastillo/landing-page/.next/standalone` → `pm2 start server.js --name landing-page` → `pm2 save` → curl checks

Notes:
- It deploys the **working tree as-is**; it does not depend on git commits or branches.
- SSH: `ssh -i ~/.ssh/id_ed25519 root@192.168.1.59`. Logs: `pm2 logs landing-page`.
- After deploying, verify `https://hectorcastillo.net/` (and changed routes) return 200.
- Full server setup: `DEPLOY_PROXMOX.md`.

## Git
- The owner makes commits manually. Do not commit or offer to commit.

## v0
- The project was created with v0 (v0.app/chat/projects/prj_WrQNdDImHuKwTXCNM0cLQiRKIqBU). Production is not served from v0/Vercel; use `deploy.ps1`.
