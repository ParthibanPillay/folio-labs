"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

export type Contribution = { date: string; count: number };

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

const SHADES = [
  "bg-muted",
  "bg-blue-200 dark:bg-blue-900",
  "bg-blue-400 dark:bg-blue-700",
  "bg-blue-600 dark:bg-blue-500",
  "bg-blue-800 dark:bg-blue-300",
];

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export function GithubActivity({ data, className }: { data: Contribution[]; className?: string }) {
  const years = [...new Set(data.map((d) => d.date.slice(0, 4)))].sort().reverse();
  const [pickedYear, setYear] = useState("");
  const [month, setMonth] = useState(-1); // -1 is the whole year
  const year = years.includes(pickedYear) ? pickedYear : years[0];

  if (!year) return <p className={cn("text-sm text-muted-foreground", className)}>No contributions to show.</p>;

  const counts = new Map(data.map((d) => [d.date, d.count]));
  // shades are relative to the busiest day of the year, so months stay comparable
  const max = Math.max(1, ...data.filter((d) => d.date.startsWith(year)).map((d) => d.count));

  // all date maths is in UTC, so a visitor's time zone cannot shift a day
  const start = Date.UTC(Number(year), Math.max(month, 0), 1);
  const end = Date.UTC(Number(year), month < 0 ? 12 : month + 1, 1);
  const offset = new Date(start).getUTCDay();
  const days = Array.from({ length: (end - start) / 86_400_000 }, (_, i) => {
    const day = new Date(start + i * 86_400_000);
    const date = day.toISOString().slice(0, 10);
    return {
      date,
      day,
      count: counts.get(date) ?? 0,
      column: Math.floor((offset + i) / 7) + 2, // column 1 holds the weekday names
      row: day.getUTCDay() + 2, // row 1 holds the month names
    };
  });

  const total = days.reduce((sum, d) => sum + d.count, 0);
  const period = month < 0 ? year : `${MONTHS[month]} ${year}`;
  const summary = `${total} ${total === 1 ? "contribution" : "contributions"} in ${period}`;
  const size = month < 0 ? "0.625rem" : "1.75rem";

  return (
    <div className={cn("rounded-xl border border-border bg-card/60 p-5 text-card-foreground backdrop-blur-xl", className)}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p role="status" className="font-medium">{summary}</p>
        <div className="flex flex-wrap items-center gap-2">
          <div role="group" aria-label="Year" className="flex flex-wrap gap-2">
            {years.map((y) => (
              <button
                key={y}
                type="button"
                aria-pressed={y === year}
                onClick={() => setYear(y)}
                className={cn("rounded-full border border-border px-3 py-1 text-sm hover:bg-muted aria-pressed:bg-primary aria-pressed:text-primary-foreground pointer-coarse:min-h-11", focusRing)}
              >
                {y}
              </button>
            ))}
          </div>
          <select
            aria-label="Month"
            value={month}
            onChange={(e) => setMonth(Number(e.target.value))}
            className={cn("rounded-full border border-border bg-card px-3 py-1 text-sm pointer-coarse:min-h-11", focusRing)}
          >
            <option value={-1}>All year</option>
            {MONTHS.map((name, i) => (
              <option key={name} value={i}>{name}</option>
            ))}
          </select>
        </div>
      </div>

      <div tabIndex={0} role="region" aria-label="Contribution grid" className={cn("mt-4 overflow-x-auto pb-2", focusRing)}>
        <div
          role="img"
          aria-label={summary}
          className="grid w-max gap-[3px] text-[10px] leading-none text-muted-foreground"
          style={{ gridTemplateColumns: `auto repeat(${days.at(-1)!.column - 1}, ${size})`, gridTemplateRows: `auto repeat(7, ${size})` }}
        >
          {["Mon", "Wed", "Fri"].map((name, i) => (
            <span key={name} className="self-center pr-1" style={{ gridColumn: 1, gridRow: i * 2 + 3 }}>{name}</span>
          ))}
          {days.filter((d) => d.day.getUTCDate() === 1).map((d) => (
            <span key={d.date} className="pb-1" style={{ gridColumn: `${d.column} / span 2`, gridRow: 1 }}>
              {MONTHS[d.day.getUTCMonth()].slice(0, 3)}
            </span>
          ))}
          {days.map((d) => (
            <span
              key={d.date}
              title={`${d.date}: ${d.count}`}
              className={cn("rounded-[2px]", SHADES[d.count && Math.ceil((d.count / max) * 4)])}
              style={{ gridColumn: d.column, gridRow: d.row }}
            />
          ))}
        </div>
      </div>

      <div aria-hidden="true" className="mt-2 flex items-center justify-end gap-1 text-xs text-muted-foreground">
        Less
        {SHADES.map((shade) => (
          <span key={shade} className={cn("size-2.5 rounded-[2px]", shade)} />
        ))}
        More
      </div>
    </div>
  );
}
