import { useTranslations } from "next-intl";

export default function Studio() {
  const t = useTranslations("Studio");

  return (
    <section id="estudio" aria-labelledby="estudio-titulo" className="bg-niebla">
      <div className="sobre-color sube bg-noche text-white">
      <div className="marco grid gap-x-10 gap-y-8 py-16 lg:grid-cols-12 lg:py-28">
        <h2 id="estudio-titulo" className="cartel text-[clamp(3.75rem,16vw,10rem)] lg:col-span-12">{t("title")}</h2>
        <div className="space-y-4 text-xl lg:col-span-6 lg:col-start-7">
          <p>{t("p1")}</p>
          <p>{t("p2")}</p>
        </div>
      </div>
      </div>
      <div className="bg-white text-tinta">
        <div className="marco pt-14 lg:pt-20">
          <h3 className="voz">{t("steps_title")}</h3>
          <ol data-vivo className="mt-8 grid gap-x-10 gap-y-9 md:grid-cols-3">
            {(["s1", "s2", "s3"] as const).map((step, index) => (
              <li key={step} className="text-lg">
                <span aria-hidden="true" className="cartel cae inline-block text-noche text-[6.5rem] lg:text-[9rem]" style={{ "--i": index } as React.CSSProperties}>{index + 1}</span>
                <h4 className="mt-2 text-2xl font-bold leading-tight tracking-tight">{t(`${step}_t`)}</h4>
                <p className="mt-2">{t(step)}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
