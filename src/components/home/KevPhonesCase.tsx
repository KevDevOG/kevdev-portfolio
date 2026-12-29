import Image from "next/image";
import { useTranslations } from "next-intl";

export default function KevPhonesCase() {
  const t = useTranslations("Kev");

  return (
    <section id="kevphones" aria-labelledby="kev-titulo" className="overflow-clip bg-niebla">
      <div className="marco pt-14 lg:pt-20">
        <h2 id="kev-titulo">
          <span className="cartel estira block text-[clamp(3.5rem,18.4vw,15.25rem)]">KevPhones</span>
          <span className="voz mt-6 block max-w-[24ch] lg:mt-8">{t("title")}</span>
        </h2>
        <div className="grid gap-x-10 gap-y-10 lg:grid-cols-12">
          <div className="mt-5 text-lg lg:col-span-6 lg:pb-20">
            <p className="max-w-[50ch]">{t("text")}</p>
            <p className="my-5 w-fit max-w-full -rotate-1 bg-cielo px-4 py-3 font-bold leading-tight">{t("own")}</p>
            <a href="https://kevphones.es/cotizar" target="_blank" rel="noopener noreferrer" className="enlace mt-2">
              {t("visit")}
            </a>
            <h3 className="voz mt-10">{t("owner_t")}</h3>
            <p className="mt-2 max-w-[50ch]">{t("owner")}</p>
          </div>
          <figure className="lg:col-span-5 lg:col-start-8 lg:-mt-14 lg:self-end">
            <figcaption className="mb-3">{t("shot_caption")}</figcaption>
            <div className="inspecciona h-[380px] w-[290px] overflow-hidden rounded-t-[2.5rem] border-[10px] border-b-0 border-tinta bg-black lg:h-[600px] lg:w-[420px]">
              <Image
                src="/projects/kevphones-valoracion-movil.webp"
                alt={t("shot_alt")}
                width={1170}
                height={1992}
                sizes="(min-width: 1024px) 420px, 290px"
                className="w-full"
              />
            </div>
          </figure>
        </div>
      </div>
      <div className="mostrador despliega py-6 lg:py-8">
        <p className="marco voz">{t("voice")}</p>
      </div>
    </section>
  );
}
