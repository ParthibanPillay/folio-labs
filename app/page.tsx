import Link from "next/link";
import { AnimatedHero } from "@/registry/animated-hero";
import { ShineCard } from "@/registry/shine-card";
import registry from "@/registry.json";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-5xl px-6 pt-20 pb-24">
      <AnimatedHero
        title="Build a portfolio that stands out"
        subtitle="Accessible, animated components for developer portfolios."
        actions={[{ label: "Browse components", href: "/components" }]}
      />
      <h2 className="sr-only">Showcase</h2>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {registry.items.map((item) => (
          <li key={item.name}>
            <ShineCard
              title={item.title}
              description={item.description}
              // a new component needs 16:9 pictures at these two paths
              image={`/thumbnails/${item.name}.png`}
              imageDark={`/thumbnails/${item.name}-dark.png`}
              href={`/components/${item.name}`}
              linkAs={Link}
              className="h-full"
            />
          </li>
        ))}
      </ul>
    </main>
  );
}
