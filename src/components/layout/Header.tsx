"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import Logo from "./Logo";
import PageLink from "./PageLink";

const sections = [
  { hash: "kevin", label: "who" },
  { hash: "que-hago", label: "what" },
  { hash: "como", label: "how" },
  { hash: "proyectos", label: "projects" },
  { hash: "contacto", label: "contact" },
] as const;

export default function Header() {
  const t = useTranslations("Nav");
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header
      className="sobre-color sticky top-0 z-20 bg-noche text-white"
      onKeyDown={(event) => event.key === "Escape" && close()}
    >
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-30 focus:bg-tinta focus:px-4 focus:py-2"
      >
        {t("skip")}
      </a>
      <div className="marco flex min-h-16 items-center justify-between gap-3 lg:min-h-18">
        <PageLink href="/" aria-label={t("home")} className="flex min-h-11 items-center gap-2.5">
          <Logo className="h-7 w-auto lg:h-7.5" />
          <span className="whitespace-nowrap font-extrabold tracking-tight lg:text-lg">KevDev Studio</span>
        </PageLink>

        <nav aria-label={t("main")} className="hidden items-center gap-7 lg:flex">
          {sections.slice(0, -1).map(({ hash, label }) => (
            <PageLink
              key={hash}
              href={{ pathname: "/", hash }}
              className="flex min-h-11 items-center font-semibold underline-offset-8 hover:underline"
            >
              {t(label)}
            </PageLink>
          ))}
          <PageLink href={{ pathname: "/", hash: "contacto" }} className="boton ml-2 min-h-11! bg-melocoton! px-5! py-2! text-base! text-tinta!">
            {t("cta")}
          </PageLink>
        </nav>

        <div className="flex items-center gap-3 lg:hidden">
          <PageLink
            href={{ pathname: "/", hash: "contacto" }}
            onClick={close}
            className="enlace max-[379px]:hidden"
          >
            {t("contact")}
          </PageLink>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen(!open)}
            className="min-h-11 min-w-16 cursor-pointer rounded-full border-2 border-white px-3 font-bold"
          >
            {open ? t("close") : t("open")}
          </button>
        </div>
      </div>

      <nav id="menu" aria-label={t("main")} hidden={!open} className="menu bg-melocoton text-tinta lg:hidden">
        <ul className="marco py-3">
          {sections.map(({ hash, label }, index) => (
            <li key={hash} style={{ "--i": index } as React.CSSProperties}>
              <PageLink
                href={{ pathname: "/", hash }}
                onClick={close}
                className="flex min-h-14 items-center text-3xl font-extrabold tracking-tight"
              >
                {t(label)}
              </PageLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
