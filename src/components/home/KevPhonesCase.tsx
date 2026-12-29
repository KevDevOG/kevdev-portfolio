import Image from "next/image";
import { useTranslations } from "next-intl";

export default function KevPhonesCase() {
  const t = useTranslations("Kev");

  return (
    <section id="kevphones" aria-labelledby="kev-titulo" className="bg-arena">
      <div className="marco grid gap-x-10 pt-18 lg:grid-cols-12 lg:pt-28">
        <div className="lg:order-2 lg:col-span-6 lg:col-start-7 lg:pb-24">
          <h2 id="kev-titulo" className="titulo max-w-[15ch]">{t("title")}</h2>
          <p className="mt-6 max-w-[50ch]">{t("text")}</p>
          <p className="mt-3 max-w-[50ch] font-semibold">{t("own")}</p>
          <a href="https://kevphones.es/cotizar" target="_blank" rel="noopener noreferrer" className="enlace mt-2">
            {t("visit")}
          </a>
          <p className="voz mt-10 max-w-[14ch] lg:mt-16">{t("voice")}</p>
        </div>
        <figure className="mt-10 lg:order-1 lg:col-span-5 lg:mt-0 lg:self-end">
          <figcaption className="mb-3 text-[0.9375rem] text-tinta-suave">{t("shot_caption")}</figcaption>
          <div className="h-[340px] w-[270px] overflow-hidden rounded-t-[4px] lg:h-[560px] lg:w-[380px]">
            <Image
              src="/projects/kevphones-valoracion-movil.webp"
              alt={t("shot_alt")}
              width={1170}
              height={1992}
              sizes="(min-width: 1024px) 380px, 270px"
              className="w-full"
            />
          </div>
        </figure>
      </div>
      <div className="mostrador" />
      <div className="marco grid gap-x-10 gap-y-2 py-10 lg:grid-cols-12 lg:py-14">
        <h3 className="text-2xl font-semibold tracking-tight lg:col-span-5 lg:text-3xl">{t("owner_t")}</h3>
        <p className="max-w-[55ch] text-lg lg:col-span-6 lg:col-start-7">{t("owner")}</p>
      </div>
    </section>
  );
}
