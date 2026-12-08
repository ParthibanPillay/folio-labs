"use client";

import { useId, useRef, useState, type ElementType, type ReactNode } from "react";
import { MotionConfig, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

export type NavLink = { label: string; href: string };

const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const item = `inline-flex items-center rounded-full px-3 py-1.5 text-sm pointer-coarse:min-h-11 ${focus}`;
const icon = `${item} justify-center text-foreground hover:bg-muted pointer-coarse:min-w-11`;

export function Navbar({
  brand,
  links,
  activeHref,
  githubHref,
  linkAs: Link = "a",
  hideOnScroll = true,
  className,
}: {
  brand: ReactNode;
  links: NavLink[];
  activeHref?: string;
  githubHref?: string;
  linkAs?: ElementType;
  hideOnScroll?: boolean;
  className?: string;
}) {
  const id = useId();
  const header = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    // never hide from a keyboard user or while the menu is open
    const busy =
      header.current?.querySelector(":focus-visible") || menu.current?.matches(":popover-open");
    setHidden(hideOnScroll && !busy && y > 80 && y > (scrollY.getPrevious() ?? 0));
  });

  const github = githubHref && (
    <a href={githubHref} className={cn(item, "text-muted-foreground hover:text-foreground")}>
      GitHub
    </a>
  );

  return (
    <MotionConfig reducedMotion="user">
      <motion.header
        ref={header}
        layoutRoot
        animate={{ y: hidden ? "-150%" : 0 }}
        transition={{ duration: 0.25 }}
        onFocus={() => setHidden(false)}
        className={cn("pointer-events-none fixed inset-x-0 top-4 z-50 px-4", className)}
      >
        <nav
          aria-label="Main"
          className="pointer-events-auto mx-auto flex max-w-3xl items-center gap-2 rounded-full border border-border bg-background/60 py-2 pr-2 pl-4 backdrop-blur-md"
        >
          <Link href="/" className={cn("mr-auto rounded-sm font-semibold text-foreground", focus)}>
            {brand}
          </Link>

          <ul className="hidden gap-1 sm:flex">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={link.href === activeHref ? "true" : undefined}
                  className={cn(item, "relative text-muted-foreground hover:text-foreground aria-current:text-foreground")}
                >
                  {link.href === activeHref && (
                    <motion.span layoutId={`${id}-highlight`} className="absolute inset-0 rounded-full bg-muted" />
                  )}
                  <span className="relative">{link.label}</span>
                </Link>
              </li>
            ))}
          </ul>
          <span className="hidden sm:contents">{github}</span>

          <button
            type="button"
            aria-label="Toggle color theme"
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
            className={icon}
          >
            <svg aria-hidden viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" />
            </svg>
          </button>

          <button type="button" aria-label="Menu" popoverTarget={id} className={cn(icon, "sm:hidden")}>
            <svg aria-hidden viewBox="0 0 24 24" className="size-5" stroke="currentColor" strokeWidth="2">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>

          {/* native popover: Escape and outside taps close it */}
          <div
            ref={menu}
            id={id}
            popover="auto"
            className="inset-auto top-20 right-4 m-0 w-48 rounded-2xl border border-border bg-card p-2 text-card-foreground shadow-lg sm:hidden"
          >
            <div className="flex flex-col" onClick={() => menu.current?.hidePopover()}>
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={link.href === activeHref ? "true" : undefined}
                  className={cn(item, "text-muted-foreground aria-current:bg-muted aria-current:text-foreground")}
                >
                  {link.label}
                </Link>
              ))}
              {github}
            </div>
          </div>
        </nav>
      </motion.header>
    </MotionConfig>
  );
}
