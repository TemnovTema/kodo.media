import type { ReactNode } from "react";

export function CatalogShell({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="min-w-0">
      <h1 className="sr-only">{title}</h1>
      {children}
    </section>
  );
}
