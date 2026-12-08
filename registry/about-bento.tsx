"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { cn } from "@/lib/utils";

function everySecond(update: () => void) {
  const timer = setInterval(update, 1000);
  return () => clearInterval(timer);
}

function LocalTime({ timeZone }: { timeZone: string }) {
  // empty on the server, so prerendered HTML never holds a stale time
  const time = useSyncExternalStore(
    everySecond,
    () => new Intl.DateTimeFormat(undefined, { timeStyle: "short", timeZone }).format(new Date()),
    () => "",
  );
  return <span className="tabular-nums">{time || " "}</span>;
}

function Tile({ label, children, className }: { label: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn("rounded-xl border border-border bg-card/60 p-5 text-card-foreground backdrop-blur-xl", className)}>
      <h3 className="text-sm text-muted-foreground">{label}</h3>
      <p className="mt-2 font-medium">{children}</p>
    </div>
  );
}

export function AboutBento({
  bio,
  location,
  timeZone,
  focus,
  className,
}: {
  bio: string;
  location?: string;
  timeZone?: string;
  focus?: string;
  className?: string;
}) {
  return (
    // dense flow lets small tiles fill the gaps when one is left out
    <div className={cn("grid grid-flow-dense gap-4 sm:grid-cols-3", className)}>
      <Tile label="About" className="sm:col-span-2">{bio}</Tile>
      {location && <Tile label="Location">{location}</Tile>}
      {timeZone && (
        <Tile label="Local time">
          <LocalTime timeZone={timeZone} />
        </Tile>
      )}
      {focus && <Tile label="Current focus" className="sm:col-span-2">{focus}</Tile>}
    </div>
  );
}
