import Image from "next/image";
import { useTranslations } from "next-intl";

export default function Hero() {
  const t = useTranslations("Hero");
  const received = ["service", "date", "contact", "left"] as const;

  return (
    <section aria-labelledby="titular">
      <div className="marco grid gap-x-10 overflow-x-clip pt-9 md:pt-14 lg:grid-cols-12 lg:pt-16">
        <div className="lg:col-span-8 lg:pb-20">
          <p className="font-medium text-tinta-suave">{t("place")}</p>
          <h1
            id="titular"
            className="mt-4 max-w-[12ch] text-[clamp(2.75rem,1.55rem+5.1vw,6rem)] font-semibold leading-[1.01] tracking-[-0.04em]"
          >
            {t("title")}
          </h1>
          <p className="mt-6 max-w-[52ch] text-lg lg:mt-8">{t("text")}</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
            <a href="#contacto" className="boton">{t("cta")}</a>
            <a href="#proyectos" className="enlace">{t("projects")}</a>
          </div>
        </div>

        {/* El móvil se apoya detrás del mostrador */}
        <figure className="mt-12 flex items-end gap-5 lg:col-span-4 lg:mt-0 lg:flex-col lg:items-end lg:justify-end lg:gap-3">
          <figcaption className="order-2 pb-24 text-[0.9375rem] leading-snug text-tinta-suave lg:order-1 lg:w-[380px] lg:pb-0">
            {t("client_side")}
          </figcaption>
          <div className="order-1 h-[300px] w-[210px] shrink-0 overflow-hidden rounded-t-[4px] md:h-[380px] md:w-[270px] lg:order-2 lg:h-[540px] lg:w-[380px]">
            <Image
              src="/projects/garage-reservas-movil.webp"
              alt={t("shot_alt")}
              width={1170}
              height={1980}
              sizes="(min-width: 1024px) 380px, 270px"
              loading="eager"
              fetchPriority="high"
              className="w-full"
            />
          </div>
        </figure>
      </div>

      <div className="mostrador">
        <div className="marco relative h-full">
          <p className="nota absolute right-5 top-1/2 w-[15.5rem] -translate-y-1/2 md:w-[21rem] lg:right-[23.5rem] lg:w-[25rem] lg:text-2xl">
            {t("note")}
          </p>
        </div>
      </div>

      <div className="sobre-tinta bg-tinta text-white">
        <div className="marco grid gap-x-10 gap-y-6 pb-14 pt-20 lg:grid-cols-12 lg:pb-20 lg:pt-24">
          <h2 className="text-2xl font-semibold tracking-tight lg:col-span-4 lg:text-3xl">{t("owner_side")}</h2>
          <div className="lg:col-span-8">
            <dl className="grid grid-cols-2 gap-x-6 gap-y-6 md:grid-cols-4">
              {received.map((item) => (
                <div key={item}>
                  <dt className="text-[0.9375rem] text-cobalto-claro">{t(`${item}_l`)}</dt>
                  <dd className="mt-1 font-semibold leading-snug">{t(`${item}_v`)}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-8 text-[0.9375rem] text-arena">{t("caption")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
