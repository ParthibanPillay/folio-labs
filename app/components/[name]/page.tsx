import { readFile } from "node:fs/promises";
import path from "node:path";
import { notFound } from "next/navigation";
import { demos } from "@/app/demos";
import registry from "@/registry.json";
import { CopyBlock } from "@/app/copy-block";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? registry.homepage;

async function getSource(name: string) {
  "use cache";
  return readFile(path.join(process.cwd(), "registry", `${name}.tsx`), "utf8");
}

// params are known at build time, so no loading shell is needed
export const instant = false;

export function generateStaticParams() {
  return registry.items.map(({ name }) => ({ name }));
}

export default async function ComponentPage({ params }: PageProps<"/components/[name]">) {
  const { name } = await params;
  const item = registry.items.find((i) => i.name === name);
  const demo = demos[name];
  if (!item || !demo) notFound();

  const source = await getSource(name);
  const code = "overflow-x-auto rounded-lg border border-border bg-muted p-4 text-sm";

  return (
    <main className="mx-auto w-full max-w-4xl space-y-10 px-6 pt-28 pb-16">
      <header>
        <h1 className="text-3xl font-semibold tracking-tight">{item.title}</h1>
        <p className="mt-2 text-muted-foreground">{item.description}</p>
      </header>

      <section aria-label="Preview" className="rounded-lg border border-border p-6">
        {demo.preview}
      </section>

      <section>
        <h2 className="mb-3 text-xl font-semibold">Install</h2>
        <p className="mb-3 text-sm text-muted-foreground">
          In a project without shadcn, run <code>npx shadcn@latest init</code> first.
        </p>
        <CopyBlock className={code} text={`npx shadcn@latest add ${siteUrl}/r/${name}.json`} />
        {demo.setup && (
          <>
            <p className="my-3 text-sm text-muted-foreground">{demo.setupNote ?? "Then add the provider to your root layout:"}</p>
            <CopyBlock className={code} text={demo.setup} />
          </>
        )}
      </section>

      <section>
        <h2 className="mb-3 text-xl font-semibold">Props</h2>
        <dl className="space-y-3">
          {demo.props.map(([prop, type, text]) => (
            <div key={prop}>
              <dt className="font-mono text-sm">{prop}: {type}</dt>
              <dd className="text-sm text-muted-foreground">{text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section>
        <h2 className="mb-3 text-xl font-semibold">Source</h2>
        <pre tabIndex={0} className={code}><code>{source}</code></pre>
      </section>
    </main>
  );
}
