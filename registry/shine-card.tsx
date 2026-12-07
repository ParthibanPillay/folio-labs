import { Fragment, type ElementType } from "react";
import { cn } from "@/lib/utils";

// a conic gradient, masked down to a 1px ring, with its angle animated
const glowLine = `
@property --folio-angle { syntax: "<angle>"; inherits: false; initial-value: 0deg }
@keyframes folio-glow-line { to { --folio-angle: 360deg } }
.folio-glow-line {
  position: absolute; inset: 0; padding: 1px; border-radius: inherit; pointer-events: none;
  background: conic-gradient(from var(--folio-angle), var(--border) 0 70%, var(--foreground) 90%, var(--border) 93%);
  mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  mask-composite: exclude;
  animation: folio-glow-line 4s linear infinite;
}
@media (prefers-reduced-motion: reduce) { .folio-glow-line { animation: none } }
`;

export function ShineCard({
  title,
  description,
  image,
  imageDark,
  imageAlt = "",
  href,
  linkAs: Link = "a",
  className,
}: {
  title: string;
  description: string;
  image?: string;
  imageDark?: string;
  imageAlt?: string;
  href?: string;
  linkAs?: ElementType;
  className?: string;
}) {
  return (
    <article
      className={cn(
        "group relative isolate overflow-hidden rounded-xl text-card-foreground",
        // frosted surface; the 1px edge is drawn by the glow line below
        "bg-card/60 p-px backdrop-blur-xl",
        "has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-ring",
        className,
      )}
    >
      <style href="folio-glow-line" precedence="default">{glowLine}</style>
      <span aria-hidden className="folio-glow-line" />

      {/* one pass per theme; lazy images that are display:none are not downloaded */}
      {image &&
        [
          { src: image, theme: imageDark && "dark:hidden" },
          { src: imageDark, theme: "hidden dark:block" },
        ].map(
          ({ src, theme }) =>
            src && (
              <Fragment key={theme || "any"}>
                {/* depth: an enlarged, blurred copy of the picture behind the content */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt="" aria-hidden loading="lazy" className={cn("absolute inset-0 -z-10 size-full scale-125 object-cover opacity-30 blur-2xl", theme)} />
                {/* plain <img> works in any React app and with any image host */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt={imageAlt} loading="lazy" className={cn("aspect-video w-full object-cover", theme)} />
              </Fragment>
            ),
        )}
      <div className="p-4">
        <h3 className="font-medium">
          {href ? (
            // the ::after stretches the link over the whole card
            <Link href={href} className="outline-none after:absolute after:inset-0">
              {title}
            </Link>
          ) : (
            title
          )}
        </h3>
        <p className="mt-1 line-clamp-1 text-sm text-foreground/80">{description}</p>
      </div>

      {/* the shine: white over a picture, theme-tinted on a plain card */}
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-linear-to-r from-transparent to-transparent",
          "motion-safe:group-hover:left-[150%] motion-safe:group-hover:transition-[left] motion-safe:group-hover:duration-700",
          "motion-safe:group-focus-within:left-[150%] motion-safe:group-focus-within:transition-[left] motion-safe:group-focus-within:duration-700",
          image ? "via-white/40" : "via-foreground/10",
        )}
      />
    </article>
  );
}
