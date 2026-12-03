"use client";

import type { webApiRouter } from "@acme/web-api";
import { createORPCClient } from "@orpc/client";
import { RPCLink } from "@orpc/client/fetch";
import type { RouterClient } from "@orpc/server";
import { createTanstackQueryUtils } from "@orpc/tanstack-query";
import type { QueryClient } from "@tanstack/react-query";
import { QueryClientProvider } from "@tanstack/react-query";
import type { ReactNode } from "react";
import { env } from "~/env";
import { createQueryClient } from "./query-client";

let clientQueryClientSingleton: QueryClient | undefined;
const getQueryClient = () => {
  if (typeof window === "undefined") {
    return createQueryClient();
  }

  return (clientQueryClientSingleton ??= createQueryClient());
};

const API_PATH = "/api/orpc";

const getApiOrigin = () => {
  if (env.NEXT_PUBLIC_WEB_API_URL) {
    return new URL(env.NEXT_PUBLIC_WEB_API_URL).origin;
  }
  if (typeof window !== "undefined") return window.location.origin;
  if (env.VERCEL_URL) return `https://${env.VERCEL_URL}`;
  return `http://localhost:${env.PORT}`;
};

const link = new RPCLink({
  origin: getApiOrigin(),
  url: API_PATH,
});

export const client: RouterClient<typeof webApiRouter> =
  globalThis.$client ?? createORPCClient(link);

export const orpc = createTanstackQueryUtils(client);

export function ORPCReactProvider(props: { children: ReactNode }) {
  const queryClient = getQueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      {props.children}
    </QueryClientProvider>
  );
}
