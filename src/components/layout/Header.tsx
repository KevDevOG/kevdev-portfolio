"use client";

import { useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";

const sections = [
  { hash: "proyectos", label: "projects" },
  { hash: "soluciones", label: "solutions" },
  { hash: "estudio", label: "studio" },
  { hash: "contacto", label: "contact" },
] as const;

export default function Header() {
  const t = useTranslations("Nav");
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header
      className="sobre-color sticky top-0 z-20 bg-cobalto text-white"
      onKeyDown={(event) => event.key === "Escape" && close()}
    >
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-30 focus:bg-tinta focus:px-4 focus:py-2"
      >
        {t("skip")}
      </a>
      <div className="marco flex min-h-16 items-center justify-between gap-3 lg:min-h-18">
        <Link href="/" aria-label={t("home")} className="flex min-h-11 items-center gap-2">
          <span className="flex h-9 w-12 items-center justify-center rounded-md bg-white">
            <Image src="/brand/kevdev-mark.png" alt="" width={36} height={22} />
          </span>
          <span className="whitespace-nowrap font-extrabold tracking-tight lg:text-lg">KevDev Studio</span>
        </Link>

        <nav aria-label={t("main")} className="hidden items-center gap-7 lg:flex">
          {sections.slice(0, 3).map(({ hash, label }) => (
            <Link
              key={hash}
              href={{ pathname: "/", hash }}
              className="flex min-h-11 items-center font-semibold underline-offset-8 hover:underline"
            >
              {t(label)}
            </Link>
          ))}
          <Link href={{ pathname: "/", hash: "contacto" }} className="boton ml-2 min-h-11! bg-amarillo! px-5! py-2! text-base! text-tinta!">
            {t("cta")}
          </Link>
        </nav>

        <div className="flex items-center gap-3 lg:hidden">
          <Link
            href={{ pathname: "/", hash: "contacto" }}
            onClick={close}
            className="enlace max-[359px]:hidden"
          >
            {t("contact")}
          </Link>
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

      <nav id="menu" aria-label={t("main")} hidden={!open} className="lg:hidden">
        <ul className="marco py-3">
          {sections.map(({ hash, label }) => (
            <li key={hash}>
              <Link
                href={{ pathname: "/", hash }}
                onClick={close}
                className="flex min-h-14 items-center text-3xl font-extrabold tracking-tight"
              >
                {t(label)}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
