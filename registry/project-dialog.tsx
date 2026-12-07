"use client";

import { useId, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { cn } from "@/lib/utils";

const button =
  "rounded-md border border-border px-3 py-1.5 text-sm pointer-coarse:min-h-11 text-foreground hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export function ProjectDialog({
  title,
  children,
  triggerLabel = "View details",
  className,
}: {
  title: string;
  children: ReactNode;
  triggerLabel?: string;
  className?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [open, setOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <style href="folio-dialog" precedence="default">
        {"html:has(.folio-dialog[open]) { overflow: hidden }"}
      </style>
      <button
        type="button"
        aria-haspopup="dialog"
        className={button}
        onClick={() => {
          ref.current?.showModal();
          setOpen(true);
        }}
      >
        {triggerLabel}
      </button>

      {/* The <dialog> stays open until the exit animation ends, then close() returns focus */}
      <dialog
        ref={ref}
        aria-labelledby={titleId}
        className="folio-dialog m-auto w-[min(32rem,calc(100%-2rem))] bg-transparent p-0 backdrop:bg-black/50"
        onCancel={(e) => {
          e.preventDefault();
          setOpen(false);
        }}
        onClose={() => setOpen(false)}
        onClick={(e) => {
          // the panel fills the dialog, so this target means the backdrop
          if (e.target === e.currentTarget) setOpen(false);
        }}
      >
        <AnimatePresence onExitComplete={() => ref.current?.close()}>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.2 }}
              className={cn("rounded-lg border border-border bg-card p-6 text-card-foreground", className)}
            >
              <h2 id={titleId} className="text-xl font-semibold">
                {title}
              </h2>
              <div className="mt-3 text-sm text-muted-foreground">{children}</div>
              <button type="button" autoFocus className={cn(button, "mt-6")} onClick={() => setOpen(false)}>
                Close
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </dialog>
    </MotionConfig>
  );
}
