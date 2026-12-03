import { describe, expect, it } from "bun:test";
import { call } from "@orpc/server";

import { createWebORPCContext } from "../../orpc";
import { status } from "./status";

const context = () => createWebORPCContext({ headers: new Headers() });

describe("system.status", () => {
  it("returns a compact readiness payload by default", async () => {
    const result = await call(
      status,
      { detailed: false },
      { context: context() },
    );

    expect(result).toEqual({
      status: "ok",
      service: "@acme/web-api",
      version: "0.1.0",
      details: null,
    });
  });

  it("returns details when requested", async () => {
    const result = await call(
      status,
      { detailed: true },
      { context: context() },
    );

    expect(result.details).toBe("oRPC web API is ready to extend");
  });
});
