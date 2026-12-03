import { createHydrationOptions } from "@orpc/tanstack-query";
import {
  defaultShouldDehydrateQuery,
  QueryClient,
} from "@tanstack/react-query";

// oRPC's serializer keeps Date, Map, Set, BigInt, etc. intact across
// RSC prefetch -> client hydration, matching what RPCLink does on the wire.
const hydration = createHydrationOptions();

export const createQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 30 * 1000,
      },
      dehydrate: {
        ...hydration.dehydrate,
        shouldDehydrateQuery: (query) =>
          defaultShouldDehydrateQuery(query) ||
          query.state.status === "pending",
        shouldRedactErrors: () => false,
      },
      hydrate: hydration.hydrate,
    },
  });
