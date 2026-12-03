import { os } from "@orpc/server";

export interface CreateWebORPCContextOptions {
  /** Request headers, kept on the context for procedures that need them. */
  headers: Headers;
}

export function createWebORPCContext(opts: CreateWebORPCContextOptions) {
  return {
    headers: opts.headers,
  };
}

const o = os.$context<ReturnType<typeof createWebORPCContext>>();

/**
 * Public procedure for the standalone web API surface.
 *
 * Auth, database access, and middleware can be added here later without
 * changing procedure call sites.
 */
export const publicProcedure = o.use(({ next }) => next());

export type WebORPCContext = ReturnType<typeof createWebORPCContext>;
