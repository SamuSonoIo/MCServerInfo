import { initTRPC, TRPCError } from "@trpc/server";
import { auth, Session } from "../lib/auth";

export const createTRPCContext = async (opts: { headers: Headers }) => {
  const isInternalService =
    opts.headers.get('Authorization') ===
    `Bearer ${process.env.INTERNAL_SERVICE_TOKEN}`;

  let session: Session | null = null;

  if (!isInternalService) {
    session = (await auth.api.getSession({
      headers: opts.headers,
    })) as Session | null;
  }

  return {
    isInternalService,
    session,
    ...opts,
  };
};

type Context = Awaited<ReturnType<typeof createTRPCContext>>;

const t = initTRPC.context<Context>().create();

export const router = t.router;
export const publicProcedure = t.procedure;

export const protectedProcedure = t.procedure.use(async ({ ctx, next }) => {
  if (!ctx.session && !ctx.isInternalService) {
    throw new TRPCError({ code: "UNAUTHORIZED" });
  }
  return next({
    ctx: {
      ...ctx,
      session: ctx.session!,
    },
  });
});