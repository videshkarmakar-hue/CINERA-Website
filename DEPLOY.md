# CINÉRA Website — Deployment

## Live site

- **Production URL:** https://cinera-videsh.vercel.app
- **Vercel project:** `videsh/cinera.videsh` (`prj_wIcYyBiBJHTUJMDuqIgAPASNRnq7`)
- Every push to `main` creates a new production deployment; the alias above
  always points to the latest one. Check `npx vercel ls` for the current ID.
- Deployments made during this release:
  - Git auto-deploy of `9f4d6a2`: https://cineravidesh-efj7a7kus-videsh.vercel.app
  - CLI deploy of the same commit: https://cineravidesh-7e83e8vwp-videsh.vercel.app

## Deployed changes

- APK download URL and metadata updated to `v2.0.3.1`
  (`https://github.com/videshkarmakar-hue/CINERA/releases/download/v2.0.3.1/cinera-v2.0.3.1.apk`).

## Preflight (passed)

- `npm run lint` — TypeScript check passed.
- `npm run build` — Vite production build passed.
- `npm run dev` not required; no env vars are read by the client bundle.
- Verified the live JS bundle contains the `v2.0.3.1` URL and `APK_META` values.

## Host configuration

The Vercel project had no framework/output settings (`framework: null`,
`outputDirectory: null`), so a plain deploy would have served `public/` instead
of the built app. Added `vercel.json`:

```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "framework": "vite",
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "installCommand": "bun install"
}
```

`bun install` is required because the repo is locked with `bun.lock`;
`npm install` fails with an `ERESOLVE` peer-dependency conflict
(`esbuild@0.25` vs `vite@8` requiring `^0.27 || ^0.28`).

## Redeploy

From this directory (Vercel CLI must be logged in):

```bash
npx vercel --prod --yes
```

To check the live build:

```bash
npx vercel inspect https://cinera-videsh.vercel.app --logs
```

The repo is linked via `.vercel/project.json`. Keep `.vercel/` and `.env*`
out of git (they are gitignored). If a custom domain is added later, set the
Vercel-provided A/CNAME records at the registrar; HTTPS is automatic.

## Notes / watch list

- Deployment Protection is enabled (`vercel_authentication`) on the project;
  verify the public site is reachable in an incognito browser.
- The Vite config emits a harmless warning about `__dirname` with
  `configLoader: 'native'`; the build still succeeds.
- After each GitHub push, confirm Vercel's git deploy uses the same settings
  and the new APK URL appears on the live site.
