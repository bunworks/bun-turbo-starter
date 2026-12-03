import "server-only";

import { createWebORPCContext, webApiRouter } from "@acme/web-api";
import { createRouterClient } from "@orpc/server";
import { createTanstackQueryUtils } from "@orpc/tanstack-query";
import { headers } from "next/headers";
import { cache } from "react";

const createServerContext = cache(async () => {
  const heads = new Headers(await headers());
  heads.set("x-orpc-source", "rsc");

  return createWebORPCContext({ headers: heads });
});

/**
 * Optimized SSR caller: server components invoke the router in-process
 * instead of making an HTTP request to their own app.
 *
 * @see {@link https://orpc.dev/docs/adapters/next#optimize-ssr}
 */
globalThis.$client = createRouterClient(webApiRouter, {
  context: createServerContext,
});

export const api = globalThis.$client;

const getClient = () => {
  const client = globalThis.$client;
  if (!client) throw new Error("oRPC client not initialized");
  return client;
};

export const orpc = createTanstackQueryUtils(getClient());
