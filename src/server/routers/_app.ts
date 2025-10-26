import { z } from 'zod';
import { protectedProcedure, publicProcedure, router } from '@/server/trpc';

export const appRouter = router({
  hello: publicProcedure
    .input(
      z.object({
        text: z.string(),
      }),
    )
    .query((opts) => {
      return {
        greeting: `hello ${opts.input.text}`,
      };
    }),
  
  testAuth: protectedProcedure
    .input(z.object({
      text: z.string(),
    }))
    .query(async ({ ctx, input }) => {
      return {
        greeting: `hello ${input.text}`,
        user: ctx.session.user,
      };
    }),
});

export type AppRouter = typeof appRouter;