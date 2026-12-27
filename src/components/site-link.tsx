import Link from "next/link";
import type { ComponentProps } from "react";
import { pendingRoutes } from "@/data/navigation";

type SiteLinkProps = Omit<ComponentProps<"a">, "href"> & { href: string };

/** The only link used across the site: handles external URLs and routes not migrated yet. */
export function SiteLink({ href, ...props }: SiteLinkProps) {
  if (href.startsWith("http")) {
    return <a href={href} target="_blank" rel="noopener noreferrer" {...props} />;
  }
  if (!href.startsWith("/")) {
    return <a href={href} {...props} />;
  }
  return <Link href={href} prefetch={pendingRoutes.has(href) ? false : undefined} {...props} />;
}
