# Web App (Next.js)

Frontend app for this monorepo.

## Routing Policy

- Default user entrypoint: `http://localhost:9080` (APISIX)
- Do not use `http://localhost:3000` as primary entry for normal testing
- API calls must use `/api/*` only

APISIX handles:

- `/*` -> Next.js on `localhost:3000`
- `/api/*` -> Encore on `localhost:4000` (with path rewrite)

## Run Frontend

From this directory:

```bash
pnpm dev
```

## UI Components

Add shadcn components from workspace root:

```bash
pnpm dlx shadcn@latest add {component-name}
```
