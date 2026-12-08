"use client";

import { Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Navbar } from "@/registry/navbar";

const links = [
  { label: "Home", href: "/" },
  { label: "Components", href: "/components" },
];

// masked so the mark takes the text colour and follows the theme toggle
const brand = (
  <span className="flex items-center gap-2">
    <span aria-hidden className="size-6 bg-current [mask:url(/icon.svg)_center/contain_no-repeat]" />
    folio-labs
  </span>
);

const githubHref = "https://github.com/ParthibanPillay/folio-labs";

function ActiveNavbar() {
  const pathname = usePathname();
  const activeHref = pathname.startsWith("/components") ? "/components" : pathname;
  return <Navbar brand={brand} links={links} activeHref={activeHref} linkAs={Link} githubHref={githubHref} />;
}

// usePathname needs a Suspense boundary on prerendered dynamic routes
export function SiteNavbar() {
  return (
    <Suspense fallback={<Navbar brand={brand} links={links} linkAs={Link} githubHref={githubHref} />}>
      <ActiveNavbar />
    </Suspense>
  );
}
