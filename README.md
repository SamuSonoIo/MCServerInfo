Next Template — Minimal Guide

## Stack
- Next.js 16 (App Router), React 19, TypeScript
- Elysia (Bun) server on port 3001
- tRPC v11 for end‑to‑end types
- BetterAuth (sessions) + MongoDB (Mongoose)
- Tailwind CSS v4 + Radix UI components

## Run with Bun only
Prerequisites: Bun installed (`https://bun.sh`) and MongoDB available.

1) Install deps
```bash
bun install
```

2) Dev (client + server)
```bash
bun run dev
```

3) Start API server only
```bash
bun run start:server
```

Env you typically need (`.env`):
```
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_TRPC_URL=http://localhost:3001/trpc
NEXT_PUBLIC_AUTH_URL=http://localhost:3001
BETTER_AUTH_SECRET=replace-with-a-strong-secret
BETTER_AUTH_URL=http://localhost:3001
DATABASE_URL=mongodb://127.0.0.1:27017/next-template
```

## Create a server route (Elysia)
Add a handler in `src/server/index.ts`:
```ts
app.get("/ping", () => ({ ok: true }));
```
Restart (or rely on `--watch`) and call `http://localhost:3001/ping`.

## Create a tRPC procedure
Edit `src/server/routers/_app.ts`:
```ts
import { z } from "zod";
import { publicProcedure, router } from "@/server/trpc";

export const appRouter = router({
  hello: publicProcedure
    .input(z.object({ text: z.string() }))
    .query(({ input }) => ({ greeting: `hello ${input.text}` })),
});
```

Use it on the client (example):
```ts
const { data } = trpc.hello.useQuery({ text: "client" });
```
