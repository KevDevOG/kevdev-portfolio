import { useTranslations } from "next-intl";

export default function Questions() {
  const t = useTranslations("FAQ");

  return (
    <section aria-labelledby="preguntas-titulo" className="marco py-18 lg:py-28">
      <div className="max-w-[760px] lg:ml-auto">
        <h2 id="preguntas-titulo" className="titulo">{t("title")}</h2>
        <div className="mt-8 lg:mt-10">
          {([1, 2, 3, 4, 5, 8, 6, 7] as const).map((n) => (
            <details key={n} className="group border-b-2 border-tinta">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 text-xl font-bold leading-snug [&::-webkit-details-marker]:hidden">
                {t(`q${n}`)}
                <span aria-hidden="true" className="text-3xl font-normal leading-none text-noche group-open:rotate-45">+</span>
              </summary>
              <p className="max-w-[62ch] pb-6 text-lg">{t(`a${n}`)}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
