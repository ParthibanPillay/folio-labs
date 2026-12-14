"use client";
import { useState } from "react";

export function CopyBlock({ text, className }: { text: string; className: string }) {
  const [done, setDone] = useState(false);
  return (
    <div className="relative">
      <pre tabIndex={0} className={`${className} pr-16`}>{text}</pre>
      <button
        type="button"
        onClick={() => navigator.clipboard.writeText(text).then(() => { setDone(true); setTimeout(() => setDone(false), 1500); })}
        className="absolute right-2 top-2 rounded-md border border-border bg-background px-2 py-1 text-xs hover:bg-accent"
      >
        {done ? "Copied" : "Copy"}
      </button>
    </div>
  );
}
