# Catter Developer & Agent Guide

Catter is a single-page Next.js App Router site. Use Bun for dependency
installation and package scripts.

- `src/app/page.tsx` contains the homepage copy and layout.
- `src/app/layout.tsx` contains page metadata, font setup, and the production
  Plausible script in the document head.
- `src/app/favicon.ico` and `src/app/robots.ts` provide the root favicon and
  robots file.
- `src/styles/fonts.ts` configures Zodiak, Cabinet Grotesk, and IBM Plex Mono.
  Tailwind and the base styles are in `src/styles/globals.css`.

Install with `bun install --frozen-lockfile`. Run `bun run check` for Biome and
`bun run typecheck` for TypeScript. Use `bun run build` to verify the production
build.

The Dockerfile serves the standalone build on port `3000`. The Docker and
Coolify health checks use `/`.
