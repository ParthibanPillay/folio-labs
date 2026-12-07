"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

export function SkillsMarquee({
  skills,
  duration = 20,
  className,
}: {
  skills: string[];
  duration?: number;
  className?: string;
}) {
  const [paused, setPaused] = useState(false);

  return (
    <div className={cn("group", className)} data-paused={paused}>
      {/* React 19 hoists and dedupes this, so no global CSS to install */}
      <style href="folio-marquee" precedence="default">
        {"@keyframes folio-marquee { to { transform: translateX(-100%) } }"}
      </style>

      <div className="flex overflow-hidden">
        {/* two copies make the loop seamless; the second is decorative */}
        {[false, true].map((copy) => (
          <ul
            key={String(copy)}
            aria-hidden={copy || undefined}
            style={{ animationDuration: `${duration}s` }}
            className={cn(
              "flex min-w-full shrink-0 justify-around gap-3 pr-3",
              "animate-[folio-marquee_20s_linear_infinite] group-hover:[animation-play-state:paused] group-data-[paused=true]:[animation-play-state:paused]",
              "motion-reduce:min-w-0 motion-reduce:shrink motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:justify-start",
              copy && "motion-reduce:hidden",
            )}
          >
            {skills.map((skill) => (
              <li
                key={skill}
                className="rounded-full border border-border px-4 py-1.5 text-sm whitespace-nowrap text-foreground"
              >
                {skill}
              </li>
            ))}
          </ul>
        ))}
      </div>

      <button
        type="button"
        onClick={() => setPaused(!paused)}
        className="mt-3 rounded-md border border-border px-3 py-1 text-xs pointer-coarse:min-h-11 text-muted-foreground hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:hidden"
      >
        {paused ? "Play" : "Pause"} animation
      </button>
    </div>
  );
}
