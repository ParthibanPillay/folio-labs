"use client";

import { useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { cn } from "@/lib/utils";

export type Project = {
  title: string;
  description: string;
  tags: string[];
  href?: string;
};

export function ProjectGrid({
  projects,
  className,
}: {
  projects: Project[];
  className?: string;
}) {
  const [active, setActive] = useState("All");
  const filters = ["All", ...new Set(projects.flatMap((p) => p.tags))];
  const visible =
    active === "All" ? projects : projects.filter((p) => p.tags.includes(active));

  return (
    <MotionConfig reducedMotion="user">
      <div className={cn("@container", className)}>
        <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              aria-pressed={active === filter}
              onClick={() => setActive(filter)}
              className="rounded-full border border-border px-3 py-1 text-sm pointer-coarse:min-h-11 pointer-coarse:min-w-11 text-foreground hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-pressed:bg-primary aria-pressed:text-primary-foreground"
            >
              {filter}
            </button>
          ))}
        </div>
        <p role="status" className="sr-only">
          {visible.length} projects shown
        </p>

        <ul className="relative mt-6 grid gap-4 @lg:grid-cols-2 @3xl:grid-cols-3">
          <AnimatePresence initial={false} mode="popLayout">
            {visible.map((project) => (
              <motion.li
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="rounded-lg border border-border bg-card p-4 text-card-foreground"
              >
                <h3 className="font-medium">
                  {project.href ? (
                    <a href={project.href} className="underline underline-offset-4">
                      {project.title}
                    </a>
                  ) : (
                    project.title
                  )}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">{project.description}</p>
                <p className="mt-3 text-xs text-muted-foreground">{project.tags.join(" · ")}</p>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </div>
    </MotionConfig>
  );
}
