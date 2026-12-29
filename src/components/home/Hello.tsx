import { useTranslations } from "next-intl";

const notes = [
  { key: "n1", look: "bg-cielo -rotate-2" },
  { key: "n2", look: "bg-melocoton rotate-1 lg:ml-10" },
  { key: "n3", look: "bg-crema -rotate-1 lg:ml-3" },
] as const;

export default function Hello() {
  const t = useTranslations("Hello");

  return (
    <section id="kevin" aria-labelledby="kevin-titulo" className="overflow-clip bg-white">
      <div className="marco grid gap-x-10 gap-y-10 py-14 lg:grid-cols-12 lg:py-24">
        <h2 id="kevin-titulo" className="cartel text-[clamp(4rem,19vw,12.5rem)] lg:col-span-12">{t("title")}</h2>
        <div className="space-y-5 text-xl lg:col-span-6 lg:text-2xl lg:leading-snug">
          <p>{t("p1")}</p>
          <p>{t("p2")}</p>
          <p className="font-bold">{t("p3")}</p>
        </div>
        <ul data-vivo className="grid content-start gap-4 lg:col-span-5 lg:col-start-8">
          {notes.map(({ key, look }, index) => (
            <li key={key} className={look}>
              <p className="cae voz px-5 py-5 lg:px-7 lg:py-6" style={{ "--i": index } as React.CSSProperties}>{t(key)}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
