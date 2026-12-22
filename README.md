# Catter

Catter is Mehmet Kutay Bozkurt’s personal site. It serves a static homepage at
`/`, a favicon, and `robots.txt`. The production homepage uses self-hosted
Plausible for analytics.

## Development

```sh
bun install --frozen-lockfile
bun run dev
```

Open http://localhost:3000.

```sh
bun run check
bun run typecheck
bun run build
bun run e2e
```

Playwright uses the production build. Install the browser binaries with
`bunx playwright install` if needed.

## Deployment

Deploy the included Dockerfile in Coolify on port `3000` and set the HTTP
health-check path to `/`. The app requires no deployment environment
variables.

```sh
docker build -t catter .
docker run --rm -p 3000:3000 catter
```
