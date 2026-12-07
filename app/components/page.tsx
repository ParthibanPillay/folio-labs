import type { Metadata } from "next";
import Link from "next/link";
import registry from "@/registry.json";

export const metadata: Metadata = { title: "Components · folio-labs" };

export default function ComponentsPage() {
  return (
    <main className="mx-auto w-full max-w-5xl px-6 pt-28 pb-24">
      <h1 className="text-3xl font-semibold tracking-tight">Components</h1>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {registry.items.map((item) => (
          <li key={item.name}>
            <Link
              href={`/components/${item.name}`}
              className="block h-full rounded-lg border border-border p-4 hover:bg-muted"
            >
              <span className="font-medium">{item.title}</span>
              <span className="block text-sm text-muted-foreground">{item.description}</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
