# castrodavid.dev

Index of the apps running on `castrodavid.dev` subdomains. Built with [Astro](https://astro.build).

## Add an app

Add an entry to `src/data/apps.ts`. Apps with `access: 'login'` are listed under "login required".

## Commands

```bash
pnpm install
pnpm dev      # http://localhost:4321
pnpm build    # outputs to dist/
pnpm format
```

## Deploy

Every push to `main` builds the site, syncs `dist/` to S3 (deleting anything else in the bucket) and invalidates CloudFront.
