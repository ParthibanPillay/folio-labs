import { cn } from "@/lib/utils";

const link =
  "inline-flex items-center rounded-sm text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring pointer-coarse:min-h-11";

export function Footer({
  links,
  note,
  className,
}: {
  links: { label: string; href: string }[];
  note?: string;
  className?: string;
}) {
  return (
    <footer className={cn("flex flex-wrap items-center justify-between gap-4 border-t border-border py-6 text-sm", className)}>
      {note && <p className="text-muted-foreground">{note}</p>}
      <nav aria-label="Footer">
        <ul className="flex flex-wrap gap-4">
          {links.map((item) => (
            <li key={item.href}>
              <a href={item.href} className={link}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      {/* "#top" scrolls to the top natively, no element or script needed */}
      <a href="#top" className={link}>
        Back to top <span aria-hidden>&nbsp;↑</span>
      </a>
    </footer>
  );
}
