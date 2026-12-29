import { useTranslations } from "next-intl";
import CounterNotes from "./CounterNotes";
import Letters from "./Letters";

export default function Hero() {
  const t = useTranslations("Hero");
  const s = useTranslations("Solutions");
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
      className="sobre-color relative flex min-h-[calc(100svh-4rem)] flex-col overflow-hidden bg-noche lg:h-[calc(100svh-4.5rem)] lg:max-h-[860px] lg:min-h-[600px]"
    >
      <div className="marco text-white lg:absolute lg:inset-x-0 lg:top-0">
        <h1 id="titular" className="cartel pt-4 text-[clamp(2.75rem,15.7vw,7.5rem)] lg:max-w-[4.6em] lg:pt-8 lg:text-[min(10.4vw,16.6svh,9.4rem)]">
          <Letters text={t("title")} />
        </h1>
      </div>

      <CounterNotes
        notes={notes}
        tidyLabel={t("bell_tidy")}
        messLabel={t("bell_mess")}
        tidyShort={t("bell_tidy_short")}
        messShort={t("bell_mess_short")}
        titleId="titular"
        footer={
          <>
            <a href="#contacto" className="boton max-lg:min-h-14 max-lg:px-5 max-lg:text-base max-[359px]:px-3.5">
              {t("cta")}
            </a>
            <p className="order-3 max-w-[44ch] font-medium leading-snug max-lg:w-full lg:order-2 lg:text-xl lg:leading-snug">{t("text")}</p>
          </>
        }
      />
    </section>
  );
}
