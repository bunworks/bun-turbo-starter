import type { webApiRouter } from "@acme/web-api";
import type { RouterClient } from "@orpc/server";

declare global {
  // eslint-disable-next-line no-var
  var $client: RouterClient<typeof webApiRouter> | undefined;
}
