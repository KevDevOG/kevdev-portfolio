import Image from "next/image";
import { useTranslations } from "next-intl";

export default function MoreWork() {
  const t = useTranslations("More");

  return (
    <section aria-label={t("title")} className="overflow-hidden bg-niebla">
      <article className="marco grid gap-x-10 gap-y-8 py-14 lg:grid-cols-12 lg:py-20">
        <h2 className="cartel estira text-[clamp(4.5rem,21vw,17rem)] lg:col-span-12">Luz y Lila</h2>
        <div className="text-lg lg:col-span-4 lg:self-end">
          <p>{t("luz")}</p>
          <a href="https://luzylila.es" target="_blank" rel="noopener noreferrer" className="enlace mt-1">{t("luz_visit")}</a>
        </div>
        <Image
          src="/projects/luz-y-lila-portada.webp"
          alt={t("luz_alt")}
          width={2000}
          height={1100}
          sizes="(min-width: 1024px) 820px, 100vw"
          className="asoma w-full rounded-xl lg:col-span-8"
        />
      </article>
      <article className="marco">
        <div className="grid items-end gap-x-10 gap-y-5 border-t-4 border-tinta py-12 lg:grid-cols-12 lg:py-16">
          <h2 className="titulo lg:col-span-8">{t("cfc_t")}</h2>
          <div className="text-lg lg:col-span-4">
            <p>{t("cfc")}</p>
            <a href="https://cfclaspalmas.com" target="_blank" rel="noopener noreferrer" className="enlace mt-1">{t("cfc_visit")}</a>
          </div>
        </div>
      </article>
    </section>
  );
}
