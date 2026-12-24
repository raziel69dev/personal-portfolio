# Personal Portfolio

Next.js portfolio for an independent AI Product Developer / Technical Product Lead.

## Stack
- Next.js App Router, React, TypeScript
- Custom CSS, responsive dark interface
- Static metadata, robots.txt, sitemap.xml, JSON-LD Person

## Local development
```bash
npm ci
npm run dev
```

## Configuration
Edit `src/config/site.ts` before publishing:
- `url`: canonical public URL (replace example.com)
- `email` and `telegram`: public contact channels
- Project descriptions, role, and status

Do not publish secrets or private infrastructure details. Project stages and descriptions should be reviewed for accuracy before launch.

## Deploy
See `deploy.sh` and `deploy/ecosystem.config.cjs`. The app listens on 127.0.0.1:3200 behind Nginx. Nginx configuration is intentionally not changed automatically.
