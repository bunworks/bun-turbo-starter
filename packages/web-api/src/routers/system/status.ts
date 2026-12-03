import { z } from "zod";

import { publicProcedure } from "../../orpc";

/**
 * Readiness/status probe for the web API.
 *
 * @example client.system.status({ detailed: true })
 */
export const status = publicProcedure
  .input(
    z.object({
      detailed: z.boolean().default(false),
    }),
  )
  .handler(({ input }) => {
    return {
      status: "ok" as const,
      service: "@acme/web-api",
      version: "0.1.0",
      details: input.detailed ? "oRPC web API is ready to extend" : null,
    };
  });
