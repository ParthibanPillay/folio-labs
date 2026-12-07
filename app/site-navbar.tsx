"use client";

import { Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Navbar } from "@/registry/navbar";

const links = [
  { label: "Home", href: "/" },
  { label: "Components", href: "/components" },
];

function ActiveNavbar() {
  const pathname = usePathname();
  const activeHref = pathname.startsWith("/components") ? "/components" : pathname;
  return <Navbar brand="folio-labs" links={links} activeHref={activeHref} linkAs={Link} />;
}

// usePathname needs a Suspense boundary on prerendered dynamic routes
export function SiteNavbar() {
  return (
    <Suspense fallback={<Navbar brand="folio-labs" links={links} linkAs={Link} />}>
      <ActiveNavbar />
    </Suspense>
  );
}
