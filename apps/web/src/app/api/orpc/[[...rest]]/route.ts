import { createWebORPCContext, webApiRouter } from "@acme/web-api";
import { RPCHandler } from "@orpc/server/fetch";
import { CORSHandlerPlugin } from "@orpc/server/plugins";
import { env } from "~/env";

const handler = new RPCHandler(webApiRouter, {
  plugins: [
    new CORSHandlerPlugin({
      origin: env.WEB_API_ALLOWED_ORIGINS,
    }),
  ],
});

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
export const OPTIONS = handleRequest;
