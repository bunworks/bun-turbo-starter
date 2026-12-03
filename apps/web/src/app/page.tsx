import { Suspense } from "react";
import { ClientStatus } from "~/components/client-status";
import { StatusDetails } from "~/components/status-details";
import { StatusPanel } from "~/components/status-panel";
import { api } from "~/orpc/server";

async function ServerStatus() {
  const status = await api.system.status({ detailed: true });

  return (
    <StatusPanel title="Серверный вызов" badge="RSC in-process">
      <StatusDetails
        service={status.service}
        version={status.version}
        details={status.details}
      />
    </StatusPanel>
  );
}

function ServerStatusFallback() {
  return (
    <StatusPanel title="Серверный вызов" badge="RSC in-process">
      <p className="text-muted-foreground text-sm">Загрузка…</p>
    </StatusPanel>
  );
}

export default function Page() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col justify-center gap-10 px-6 py-16">
      <section className="max-w-3xl">
        <div className="mb-5 inline-flex rounded-full border border-border bg-card px-3 py-1 font-medium text-muted-foreground text-sm">
          apps/web · базовая заглушка
        </div>
        <h1 className="font-semibold text-4xl tracking-tight sm:text-5xl">
          Веб-приложение с подготовленным oRPC API
        </h1>
        <p className="mt-5 text-lg text-muted-foreground leading-8">
          Это минимальный публичный фронтенд. Типы API живут в{" "}
          <code className="mx-1 rounded bg-muted px-1.5 py-0.5 font-mono text-sm">
            packages/web-api
          </code>
          , HTTP endpoint доступен как{" "}
          <code className="mx-1 rounded bg-muted px-1.5 py-0.5 font-mono text-sm">
            /api/orpc
          </code>
          , а серверные компоненты вызывают роутер напрямую без лишнего
          HTTP-запроса.
        </p>
      </section>

      <section className="grid gap-5 md:grid-cols-2">
        <Suspense fallback={<ServerStatusFallback />}>
          <ServerStatus />
        </Suspense>
        <ClientStatus />
      </section>

      <section className="rounded-2xl border border-border bg-muted/50 p-5 text-muted-foreground text-sm">
        <span className="font-medium text-foreground">Следующий шаг:</span>{" "}
        добавляйте процедуры в{" "}
        <code className="mx-1 font-mono">packages/web-api/src/routers</code> и
        вызывайте их через <code className="mx-1 font-mono">api</code> в RSC или{" "}
        <code className="mx-1 font-mono">orpc</code> в клиентских компонентах.
      </section>
    </main>
  );
}
