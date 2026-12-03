export function StatusDetails(props: {
  service: string;
  version: string;
  details: string | null;
}) {
  return (
    <div className="grid gap-3 text-sm">
      <dl className="grid gap-3">
        <div className="flex items-center justify-between gap-4">
          <dt className="text-muted-foreground">Статус</dt>
          <dd className="font-medium text-emerald-600">ok</dd>
        </div>
        <div className="flex items-center justify-between gap-4">
          <dt className="text-muted-foreground">Сервис</dt>
          <dd className="font-mono text-xs">{props.service}</dd>
        </div>
        <div className="flex items-center justify-between gap-4">
          <dt className="text-muted-foreground">Версия</dt>
          <dd className="font-mono text-xs">{props.version}</dd>
        </div>
      </dl>
      {props.details ? (
        <p className="rounded-lg bg-muted p-3 text-muted-foreground text-xs">
          {props.details}
        </p>
      ) : null}
    </div>
  );
}
