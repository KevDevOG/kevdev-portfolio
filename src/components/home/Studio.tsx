import Image from "next/image";
import { useTranslations } from "next-intl";

export default function Studio() {
  const t = useTranslations("Studio");

  return (
    <section id="estudio" aria-labelledby="estudio-titulo">
      <div className="marco grid gap-x-10 pt-18 lg:grid-cols-12 lg:pt-30">
        <div className="lg:order-2 lg:col-span-6 lg:col-start-7 lg:self-center lg:pb-16">
          <h2 id="estudio-titulo" className="titulo max-w-[12ch]">{t("title")}</h2>
          <p className="mt-6 max-w-[46ch] text-lg">{t("p1")}</p>
          <p className="mt-4 max-w-[46ch] text-lg">{t("p2")}</p>
        </div>
        <Image
          src="/kevin-retrato.webp"
          alt={t("photo_alt")}
          width={1260}
          height={1600}
          sizes="(min-width: 1024px) 490px, 100vw"
          className="mt-10 aspect-[6/7] w-full max-w-[490px] object-cover object-bottom lg:order-1 lg:col-span-5 lg:mt-0"
        />
      </div>
      <div className="mostrador" />
      <div className="marco pb-18 pt-12 lg:pb-28 lg:pt-16">
        <h3 className="text-2xl font-semibold tracking-tight lg:text-3xl">{t("steps_title")}</h3>
        <ol className="mt-8 grid gap-x-10 gap-y-8 md:grid-cols-3">
          {(["s1", "s2", "s3"] as const).map((step, index) => (
            <li key={step}>
              <span aria-hidden="true" className="voz text-cobalto">{index + 1}</span>
              <h4 className="mt-1 text-lg font-semibold">{t(`${step}_t`)}</h4>
              <p className="mt-1">{t(step)}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
