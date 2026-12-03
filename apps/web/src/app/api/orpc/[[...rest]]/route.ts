import { createWebORPCContext, webApiRouter } from "@acme/web-api";
import { RPCHandler } from "@orpc/server/fetch";

const handler = new RPCHandler(webApiRouter);

async function handleRequest(request: Request) {
  const { response } = await handler.handle(request, {
    prefix: "/api/orpc",
    context: createWebORPCContext({ headers: request.headers }),
  });

  return response ?? new Response("Not found", { status: 404 });
}

export const HEAD = handleRequest;
export const GET = handleRequest;
export const POST = handleRequest;
export const PUT = handleRequest;
export const PATCH = handleRequest;
export const DELETE = handleRequest;
