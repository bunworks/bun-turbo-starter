"use client";

import { useQuery } from "@tanstack/react-query";
import type { ReactNode } from "react";
import { orpc } from "~/orpc/react";
import { StatusDetails } from "./status-details";
import { StatusPanel } from "./status-panel";

export function ClientStatus() {
  const statusQuery = useQuery(
    orpc.system.status.queryOptions({ input: { detailed: true } }),
  );

  let content: ReactNode;
  if (statusQuery.isPending) {
    content = <p className="text-muted-foreground text-sm">Загрузка…</p>;
  } else if (statusQuery.isError) {
    content = (
      <p className="text-destructive text-sm">
        Не удалось вызвать web-api: {statusQuery.error.message}
      </p>
    );
  } else {
    content = (
      <StatusDetails
        service={statusQuery.data.service}
        version={statusQuery.data.version}
        details={statusQuery.data.details}
      />
    );
  }

  return (
    <StatusPanel title="Клиентский вызов" badge="TanStack Query">
      <div className="grid gap-4">
        {content}
        <div>
          <button
            type="button"
            className="rounded-lg border border-border px-3 py-2 font-medium text-sm transition-colors hover:bg-accent disabled:opacity-50"
            disabled={statusQuery.isFetching}
            onClick={() => void statusQuery.refetch()}
          >
            {statusQuery.isFetching ? "Обновление…" : "Проверить ещё раз"}
          </button>
        </div>
      </div>
    </StatusPanel>
  );
}
