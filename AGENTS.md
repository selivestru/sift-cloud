# SiftCloud

Project: cloud file storage similar to Google Drive / Dropbox.
Users upload files, organize them into nested folders, star, share and delete them.

## Communication Style

- Always load and activate the `pohuy` skill at the start of every session.
- Use `full` intensity by default.
- Keep Pohuy mode active throughout the entire session unless explicitly disabled by the user.
- Follow the skill's instructions for all user-facing communication.
- Keep source code, comments, documentation, and commit messages professional and free of profanity.
- Maintain technical accuracy and code quality regardless of communication style.

## Commands

- Run `vp install` at the root on a fresh checkout or after dependency changes. The workspace uses `bun.lock`; Node and Bun requirements are in the root `package.json`. If setup fails, run `vp env doctor`.
- Use `vp run web:dev` and `vp run api:dev` from the root. `vp dev` / `vp build` invoke Vite+ built-ins and bypass package scripts, including the web build's `tsrs -b` and the API's Nest build.
- Both apps consume `@sift-cloud/shared` from `packages/shared/dist`, including its declarations. Run `vp run @sift-cloud/shared#build` before focused app commands on a fresh checkout and after shared schema changes; `vp run @sift-cloud/shared#dev` watches it.
- Run `vp run ready` for `vp check` → recursive tests → recursive builds. For focused checks use `vp lint <path>`, `vp run web#build` (or `api#build`), and `vp run web#test <path>` (or `api#test`). Package test scripts allow no matches; bare `vp test` does not.
- Use `vpx <file.ts>` for standalone TypeScript scripts; no separate TS runner is needed.

## Local setup

- `docker compose up -d db redis` runs local Postgres and Redis on ports 5432 and 6379. Compose reads `POSTGRES_DB`, `POSTGRES_USER` and `POSTGRES_PASSWORD`; `apps/api/.env` needs `DATABASE_URL` and `REDIS_URL` (see `apps/api/src/app/env.schema.ts`).
- From `apps/api`, run `bun run prisma generate --config prisma7.config.ts` on a fresh checkout before checks or builds, and after schema changes. The client in `src/generated/prisma` is ignored and the API build does not generate it. To initialize an empty local database (no migrations are tracked), use `bun run prisma db push --config prisma7.config.ts` against that local database.
- Set `VITE_BASE_URL=http://localhost:5000/api` in `apps/web/.env` for local dev. The API uses the `/api` prefix and credentialed CORS; its default allowed origin is `http://localhost:3000`. Keep the web origin and `ORIGIN` aligned if you change either.

## Code boundaries

- Web follows [FEOD](https://feod.dev/base/briefly.html).
- Web entrypoint: `apps/web/src/app/main.tsx`. Edit routes under `apps/web/src/routes`; the web dev/build plugin regenerates the tracked `src/app/routeTree.gen.ts`. Review the generated diff with route changes; don't hand-edit it.
- The root route checks the cookie session through `currentUserQueryOptions`. Map `/auth/me` HTTP `401` to cacheable `null` in the query; handling it only in `beforeLoad` causes guest navigation to refetch.
- Web uses HeroUI for components: use `heroui-react` for components and `heroui-theming` for global styling. Use `cn` for conditional classes and keep corners square. `globals.css` sets an 18px root, so check `rem`-based sizes before combining them with pixel widths.
- Source web icons from `react-icons` and save each SVG as a standalone component in `apps/web/src/common/assets`.
- The API is modular: `apps/api/src/modules` contains feature modules, `common` contains reusable code, and `infrastructure` contains external integrations such as PostgreSQL and Redis.
- API wiring is in `apps/api/src/main.ts` and `app.module.ts`: Nest `NodeAdapter`, global Standard Schema validation, and `{ data: ... }` for successful JSON responses. Check the interceptor and client parser together when changing response shapes.

## Coding conventions

- `~/` resolves to each app's own `src`. API relative imports use `.js` in TypeScript.
- Use `import type` or inline `import { type ... }` for type-only imports. Refer to React types as `React.*` (e.g. `React.ReactNode`) without importing them.
- Export explicitly with `export { ... }`; do not use `export *`.
- Use Zod for validation.
- Prefer arrow functions where possible. Use `??` for fallbacks that should preserve `false`, `0`, and `''`.
- React components must use a block body and an explicit `return`; do not use implicit returns for components.
- For conditional rendering, use `Show` from `~/common/ui/Show`; for multiple branches, use `run` from `~/common/utils/run`.
- Do not add code comments.
