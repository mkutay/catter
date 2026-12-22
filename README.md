# Catter

My personal website. For the old versions, see commits [699b5d8](https://github.com/mkutay/catter/tree/699b5d8b1c4e596aa07d33d1540b6b6bfed264e1) and [6d8c765](https://github.com/mkutay/catter/tree/6d8c76524fa78fd084a5eb3f9d7ecc52b1458515).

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
```

## Deployment

Deploy the included Dockerfile in Coolify on port `3000` and set the HTTP health-check path to `/`. The app requires no deployment environment variables.

```sh
docker build -t catter .
docker run --rm -p 3000:3000 catter
```
