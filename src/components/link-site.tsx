import Link from "next/link";
import type { ComponentProps } from "react";
import { rotasPendentes } from "@/data/navegacao";

type LinkSiteProps = Omit<ComponentProps<"a">, "href"> & { href: string };

/** Link único do site: resolve sozinho endereços externos e rotas ainda não migradas. */
export function LinkSite({ href, ...props }: LinkSiteProps) {
  if (href.startsWith("http")) {
    return <a href={href} target="_blank" rel="noopener noreferrer" {...props} />;
  }
  if (!href.startsWith("/")) {
    return <a href={href} {...props} />;
  }
  return <Link href={href} prefetch={rotasPendentes.has(href) ? false : undefined} {...props} />;
}
