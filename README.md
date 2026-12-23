# castrodavid.dev

Plain HTML index of the apps on `castrodavid.dev` subdomains. No framework, no build. To add an app, copy an `<li>` in `index.html`.

## Deploy

```bash
aws s3 cp index.html s3://castrodavid-dev/
aws s3 cp favicon.svg s3://castrodavid-dev/
aws cloudfront create-invalidation --distribution-id EV84ZPG4PX5VS --paths "/*"
```
