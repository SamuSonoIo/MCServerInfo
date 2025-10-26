import { Elysia } from "elysia";
import { cors } from "@elysiajs/cors";
import { appRouter } from "./routers/_app";
import { auth } from "@/lib/auth";
import { fetchRequestHandler } from "@trpc/server/adapters/fetch";
import { createTRPCContext } from "./trpc";

const app = new Elysia()
  .use(cors({
    origin: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
    credentials: true,
  }))
  .mount(auth.handler)
  .all('/trpc/*', async ({ request }) => {
    const res = await fetchRequestHandler({
      endpoint: '/trpc',
      router: appRouter,
      req: request,
      createContext: async (opts) => {
        return createTRPCContext({
          headers: opts.req.headers,
        });
      },
    });

    return res;
  })
  .get("/", () => "Elysia + tRPC + BetterAuth Server")
  .listen(3001);

console.log(
  `🦊 Elysia server running at http://${app.server?.hostname}:${app.server?.port}`
);

export type App = typeof app;

