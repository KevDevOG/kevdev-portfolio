import Image from "next/image";
import { useTranslations } from "next-intl";

export default function MoreWork() {
  const t = useTranslations("More");

  return (
    <section aria-labelledby="otros-titulo" className="bg-arena">
      <div className="marco grid gap-x-10 gap-y-12 py-18 lg:grid-cols-12 lg:py-24">
        <h2 id="otros-titulo" className="titulo lg:col-span-12">{t("title")}</h2>
        <article className="lg:col-span-8">
          <Image
            src="/projects/luz-y-lila-portada.webp"
            alt={t("luz_alt")}
            width={2000}
            height={1100}
            sizes="(min-width: 1024px) 820px, 100vw"
            className="w-full"
          />
          <h3 className="mt-6 text-2xl font-semibold tracking-tight">{t("luz_t")}</h3>
          <p className="mt-2 max-w-[58ch]">{t("luz")}</p>
          <a href="https://luzylila.es" target="_blank" rel="noopener noreferrer" className="enlace mt-1">{t("luz_visit")}</a>
        </article>
        <article className="border-t-8 border-cobalto pt-6 lg:col-span-4 lg:self-end">
          <h3 className="text-2xl font-semibold tracking-tight">{t("cfc_t")}</h3>
          <p className="mt-2">{t("cfc")}</p>
          <a href="https://cfclaspalmas.com" target="_blank" rel="noopener noreferrer" className="enlace mt-1">{t("cfc_visit")}</a>
        </article>
      </div>
    </section>
  );
}
