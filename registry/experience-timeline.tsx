"use client";

import { MotionConfig, motion } from "motion/react";
import { cn } from "@/lib/utils";

export type Experience = {
  role: string;
  company: string;
  period: string;
  description?: string;
};

export function ExperienceTimeline({
  items,
  className,
}: {
  items: Experience[];
  className?: string;
}) {
  return (
    // "user" drops the slide for people who prefer reduced motion, keeps the fade
    <MotionConfig reducedMotion="user">
      <ol className={cn("border-l border-border", className)}>
        {items.map((item) => (
          <motion.li
            key={`${item.company}-${item.role}-${item.period}`}
            className="relative pb-10 pl-6 last:pb-0"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <span
              aria-hidden
              className="absolute top-1.5 -left-[5px] size-[9px] rounded-full bg-primary"
            />
            <p className="text-sm text-muted-foreground">{item.period}</p>
            <h3 className="mt-1 font-medium text-foreground">
              {item.role} · {item.company}
            </h3>
            {item.description && (
              <p className="mt-2 text-sm text-muted-foreground">
                {item.description}
              </p>
            )}
          </motion.li>
        ))}
      </ol>
    </MotionConfig>
  );
}
