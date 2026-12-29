import { useTranslations } from "next-intl";

const rows = ["r1", "r2", "r3", "r4", "r5"] as const;

export default function Solutions() {
  const t = useTranslations("Solutions");

  return (
    <section id="soluciones" aria-labelledby="soluciones-titulo" className="marco py-18 lg:py-30">
      <h2 id="soluciones-titulo" className="titulo max-w-[13ch]">{t("title")}</h2>
      <p className="mt-6 max-w-[50ch] text-xl">{t("intro")}</p>

      {/* La línea melocotón es el mostrador visto desde arriba: separa los dos lados */}
      <table role="table" className="mt-10 block w-full text-left lg:mt-16 lg:table">
        <thead role="rowgroup" className="sr-only lg:not-sr-only lg:table-header-group">
          <tr role="row" className="lg:table-row">
            <th role="columnheader" scope="col" className="w-[46%] pb-5 pr-8 font-bold">{t("col_voice")}</th>
            <th role="columnheader" scope="col" className="w-[32%] border-l-8 border-melocoton pb-5 pl-8 font-bold">{t("col_get")}</th>
            <th role="columnheader" scope="col" className="pb-5 pl-6 font-bold">{t("col_how")}</th>
          </tr>
        </thead>
        <tbody role="rowgroup" className="block lg:table-row-group">
          {rows.map((row) => (
            <tr role="row" key={row} data-vivo className="block pb-10 last:pb-0 lg:table-row">
              <th role="rowheader" scope="row" className="voz block pb-3 lg:table-cell lg:py-5 lg:pr-8">{t(`${row}_v`)}</th>
              <td role="cell" className="block border-l-8 border-melocoton pl-4 text-lg lg:table-cell lg:py-5 lg:pl-8 lg:align-middle">
                {t(`${row}_g`)}
              </td>
              <td role="cell" className="block border-l-8 border-melocoton pl-4 font-bold lg:table-cell lg:border-0 lg:py-5 lg:pl-6 lg:align-middle">
                <span className="sello">{t(`${row}_h`)}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <p className="mt-12 max-w-[58ch] text-lg lg:ml-[46%] lg:mt-16 lg:pl-10">{t("also")}</p>
    </section>
  );
}
