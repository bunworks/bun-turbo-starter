import type { ReactNode } from "react";

export function StatusPanel(props: {
  title: string;
  badge: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-sm">
      <div className="mb-5 flex items-center justify-between gap-4">
        <h2 className="font-semibold text-lg">{props.title}</h2>
        <span className="rounded-full bg-secondary px-3 py-1 font-medium text-secondary-foreground text-xs">
          {props.badge}
        </span>
      </div>
      {props.children}
    </section>
  );
}
