import type { InferRouterInputs, InferRouterOutputs } from "@orpc/server";

import type { WebApiRouter } from "./routers";

/** Inference helpers for input types. */
type WebRouterInputs = InferRouterInputs<WebApiRouter>;

/** Inference helpers for output types. */
type WebRouterOutputs = InferRouterOutputs<WebApiRouter>;

export { createWebORPCContext } from "./orpc";
export { type WebApiRouter, webApiRouter } from "./routers";
export type { WebRouterInputs, WebRouterOutputs };
