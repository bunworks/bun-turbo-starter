/**
 * Root router for the public web application API.
 *
 * Current route map:
 *
 *   system.status – readiness/status probe (public)
 */

import { systemRouter } from "./system";

export const webApiRouter = {
  system: systemRouter,
};

export type WebApiRouter = typeof webApiRouter;
