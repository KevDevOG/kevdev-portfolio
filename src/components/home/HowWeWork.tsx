import { useTranslations } from "next-intl";

export default function HowWeWork() {
  const t = useTranslations("How");

  return (
    <section id="como" aria-labelledby="como-titulo" className="bg-niebla">
      <div className="sobre-color sube bg-noche text-white">
        <div className="marco py-20 lg:py-32">
          <h2 id="como-titulo" className="titulo max-w-[12ch]">{t("title")}</h2>
          <p className="mt-5 max-w-[44ch] text-xl">{t("intro")}</p>
          <ol className="mt-12 lg:mt-16">
            {(["s1", "s2", "s3", "s4"] as const).map((step, index) => (
              <li key={step} data-vivo className="grid grid-cols-[4rem_1fr] gap-x-4 border-t-2 border-white/30 py-8 lg:grid-cols-[8rem_1fr] lg:gap-x-8 lg:py-10">
                <span aria-hidden="true" className="cartel cae inline-block justify-self-start text-[5.5rem] text-melocoton lg:text-[9rem]">{index + 1}</span>
                <div>
                  <h3 className="voz">{t(`${step}_t`)}</h3>
                  <dl className="mt-4 grid gap-x-10 gap-y-4 text-lg md:grid-cols-2">
                    {(["me", "you"] as const).map((who) => (
                      <div key={who}>
                        <dt className="font-bold text-melocoton">{t(who)}</dt>
                        <dd>{t(`${step}_${who}`)}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
