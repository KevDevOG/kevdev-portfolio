"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname } from "@/i18n/routing";
import PageLink from "./PageLink";

const social = [
  { name: "Instagram", href: "https://www.instagram.com/iamkevdev" },
  { name: "TikTok", href: "https://www.tiktok.com/@iamkevdev" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/iamkevdev/" },
  { name: "GitHub", href: "https://github.com/KevDevOG" },
];

const link = "inline-flex min-h-11 items-center underline-offset-4 hover:underline";

export default function Footer() {
  const t = useTranslations("Footer");
  const locale = useLocale();
  const pathname = usePathname();
  const other = locale === "es" ? "en" : "es";

  return (
    <footer className="sobre-tinta border-t border-tinta-suave bg-tinta text-white">
      <div className="marco grid gap-x-10 gap-y-6 py-10 md:grid-cols-[1.4fr_1fr_1fr] lg:py-14">
        <div>
          <p className="max-w-[34ch]">{t("line")}</p>
          <PageLink href={pathname} locale={other} lang={other} className={`${link} mt-3`}>
            {t("language")}
          </PageLink>
        </div>
        <nav aria-label={t("legal")}>
          <ul>
            <li><PageLink href="/aviso-legal" className={link}>{t("legal_notice")}</PageLink></li>
            <li><PageLink href="/privacidad" className={link}>{t("privacy")}</PageLink></li>
            <li><PageLink href="/cookies" className={link}>{t("cookies")}</PageLink></li>
          </ul>
        </nav>
        <nav aria-label={t("social")}>
          <ul>
            {social.map(({ name, href }) => (
              <li key={name}>
                <a href={href} rel="noopener noreferrer" target="_blank" className={link}>{name}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
