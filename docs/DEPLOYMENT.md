# Deployment

Cloudflare Pages is connected to the GitHub repository. A push to `main` builds the site and publishes it at [rorfost.pages.dev](https://rorfost.pages.dev). Pushes to other branches get a preview address. GitHub Actions verifies code and does not deploy.

## Release a change

1. Open a pull request. Wait for the `CI / verify` check, and look at the Cloudflare preview on a phone and on a desktop.
2. Merge it into `main`. Cloudflare Pages builds and publishes it.
3. Open the live site and check the change.

Cloudflare does not wait for CI. To block a merge that fails, add a GitHub ruleset for `main` that requires `CI / verify`.

## Local production preview

`npm run preview:production` builds the site and serves it with Wrangler on port 8787, with the same routing and 404 page as production. The browser tests use it too. `wrangler.jsonc` exists for this.

## Roll back

In the Cloudflare dashboard, open the Pages project, choose an earlier deployment and roll back to it. Then fix the cause on a branch.

## Custom domain

Add the domain in the Pages project and follow the DNS steps. Then change the default origin, as described in [Configuration](CONFIGURATION.md#public-site-origin).
