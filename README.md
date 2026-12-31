# castrodavid.dev

Plain HTML index of the apps on `castrodavid.dev` subdomains. No framework, no build. To add an app, copy an `<li>` in `public/index.html`.

## Deploy

Open a pull request. GitHub Actions checks the HTML, and merging to `main` publishes everything in `public/` to https://castrodavid.dev. Files removed from `public/` are removed from the site too.

To undo a deploy, revert its pull request and merge the revert.

The workflow signs in to AWS with the role `castrodavid-dev-github-deploy`, which only `main` of this repository can use, so it needs no stored AWS keys.
