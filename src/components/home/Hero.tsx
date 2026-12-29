import Image from "next/image";
import { useTranslations } from "next-intl";
import CounterNotes from "./CounterNotes";

const phone =
  "absolute bottom-0 overflow-hidden rounded-t-[1.75rem] border-[7px] border-b-0 border-tinta bg-black lg:rounded-t-[2.5rem] lg:border-[10px] lg:border-b-0";

export default function Hero() {
  const t = useTranslations("Hero");
  const s = useTranslations("Solutions");
  const k = useTranslations("Kev");
  const notes = [
    ...(["r1", "r2", "r3", "r4", "r5"] as const).map((row) => ({
      ask: s(`${row}_v`),
      solution: s(`${row}_h`),
    })),
    { ask: t("extra_v"), solution: t("extra_h") },
  ];

  return (
    <section
      aria-labelledby="titular"
      className="sobre-color relative flex min-h-[calc(100svh-4rem)] flex-col overflow-hidden bg-cobalto lg:h-[calc(100svh-4.5rem)] lg:max-h-[860px] lg:min-h-[600px]"
    >
      <div className="marco text-white lg:absolute lg:inset-x-0 lg:top-0">
        <h1 id="titular" className="cartel pt-6 text-[clamp(3.25rem,18vw,7.5rem)] lg:max-w-[4.6em] lg:pt-8 lg:text-[min(10.4vw,16.6svh,9.4rem)]">
          {t("title")}
        </h1>
      </div>

      <CounterNotes
        notes={notes}
        tidyLabel={t("bell_tidy")}
        messLabel={t("bell_mess")}
        footer={
          <>
            <a href="#contacto" className="boton order-2 max-lg:w-full lg:order-1">
              {t("cta")}
            </a>
            <p className="order-3 max-w-[44ch] font-medium leading-snug lg:order-2 lg:text-xl lg:leading-snug">{t("text")}</p>
          </>
        }
      >
        <div className="marco absolute inset-0">
          <div className={`${phone} right-2 h-[88%] w-[44%] max-w-[210px] md:right-10 lg:right-5 lg:h-[76%] lg:w-[24vw] lg:max-w-[340px]`}>
            <Image
              src="/projects/kevphones-valoracion-movil.webp"
              alt={k("shot_alt")}
              width={1170}
              height={1992}
              sizes="(min-width: 1024px) 340px, 210px"
              loading="eager"
              className="w-full"
            />
          </div>
          <div className={`${phone} right-[38%] h-[74%] w-[46%] max-w-[210px] md:right-52 lg:right-[min(19.5vw,17.5rem)] lg:h-[63%] lg:w-[20.5vw] lg:max-w-[290px]`}>
            <Image
              src="/projects/garage-reservas-movil.webp"
              alt={t("shot_alt")}
              width={1170}
              height={1980}
              sizes="(min-width: 1024px) 310px, 210px"
              loading="eager"
              className="w-full"
            />
          </div>
        </div>
      </CounterNotes>
    </section>
  );
}
