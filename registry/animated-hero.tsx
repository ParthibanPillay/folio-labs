"use client";

import { Fragment } from "react";
import { MotionConfig, motion } from "motion/react";
import { cn } from "@/lib/utils";

const container = { visible: { transition: { staggerChildren: 0.08 } } };
const item = { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } };

export function AnimatedHero({
  title,
  subtitle,
  actions = [],
  as: Heading = "h1",
  className,
}: {
  title: string;
  subtitle?: string;
  actions?: { label: string; href: string }[];
  as?: "h1" | "h2";
  className?: string;
}) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className={cn("py-12", className)}
        variants={container}
        initial="hidden"
        animate="visible"
      >
        <Heading className="text-4xl font-semibold tracking-tight text-balance text-foreground sm:text-5xl">
          {title.split(" ").map((word, i) => (
            // real spaces between spans, so screen readers and wrapping behave
            <Fragment key={i}>
              <motion.span className="inline-block" variants={item}>
                {word}
              </motion.span>{" "}
            </Fragment>
          ))}
        </Heading>
        {subtitle && (
          <motion.p className="mt-4 text-lg text-muted-foreground" variants={item}>
            {subtitle}
          </motion.p>
        )}
        {actions.length > 0 && (
          <motion.div className="mt-8 flex flex-wrap gap-3" variants={item}>
            {actions.map((action, i) => (
              <a
                key={action.href}
                href={action.href}
                className={cn(
                  "inline-flex items-center rounded-md px-4 py-2 text-sm pointer-coarse:min-h-11 font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                  i === 0
                    ? "bg-primary text-primary-foreground"
                    : "border border-border text-foreground hover:bg-muted",
                )}
              >
                {action.label}
              </a>
            ))}
          </motion.div>
        )}
      </motion.div>
    </MotionConfig>
  );
}
