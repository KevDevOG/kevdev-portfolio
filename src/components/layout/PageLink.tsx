"use client";

import type { ComponentProps } from "react";
import { useLocale } from "next-intl";
import { Link, getPathname, usePathname } from "@/i18n/routing";

type PageHref = Parameters<typeof getPathname>[0]["href"];

/**
 * Dentro de la misma página es un enlace de Next. Hacia otra página o idioma es
 * un enlace normal: así el navegador hace la transición del mostrador
 * (`@view-transition` en globals.css) sin JavaScript.
 */
export default function PageLink({ href, locale, ...rest }: ComponentProps<typeof Link>) {
  const current = useLocale();
  const pathname = usePathname();
  const target = typeof href === "string" ? href : href.pathname;

  if (target === pathname && (!locale || locale === current)) return <Link href={href} {...rest} />;
  // getPathname no incluye el ancla (#contacto), así que se añade aquí.
  const hash = typeof href === "string" || !href.hash ? "" : `#${href.hash.replace(/^#/, "")}`;
  return <a href={getPathname({ href: href as PageHref, locale: locale || current }) + hash} {...rest} />;
}
