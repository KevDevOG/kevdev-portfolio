"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

const businesses = ["pelu", "taller", "bar", "tienda", "clases", "otro"] as const;

/** El ejemplo elegido viaja al formulario para no tener que escribirlo dos veces. */
export const EXAMPLE_EVENT = "kevdev:ejemplo";
export type ExampleDetail = { business: string; message: string };

export default function Examples() {
  const t = useTranslations("Examples");
  const [business, setBusiness] = useState<(typeof businesses)[number]>("pelu");
  const [touched, setTouched] = useState(false);

  const want = () => {
    const detail: ExampleDetail = {
      business: business === "otro" ? "" : t(`${business}_name`),
      message: t("draft", { solution: t(`${business}_sol`) }),
    };
    window.dispatchEvent(new CustomEvent(EXAMPLE_EVENT, { detail }));
  };

  const heading = (number: number, label: string) => (
    <h3 className="mb-4 flex items-baseline gap-2.5 text-xl font-bold">
      <span aria-hidden="true" className="cartel text-5xl">{number}</span>
      {label}
    </h3>
  );

  return (
    <section id="que-hago" aria-labelledby="que-hago-titulo" className="bg-niebla">
      <div className="marco py-16 lg:py-24">
        <h2 id="que-hago-titulo" className="titulo">{t("title")}</h2>
        <p className="mt-5 max-w-[46ch] text-xl">{t("intro")}</p>

        <fieldset className="mt-8 flex flex-wrap gap-2 lg:gap-3">
          <legend className="sr-only">{t("legend")}</legend>
          {businesses.map((option) => (
            <label key={option}>
              <input
                type="radio"
                name="negocio"
                value={option}
                checked={business === option}
                onChange={() => {
                  setTouched(true);
                  setBusiness(option);
                }}
                className="sr-only"
              />
              <span className="lado lg:px-5">{t(`${option}_name`)}</span>
            </label>
          ))}
        </fieldset>

        {/* El mostrador visto desde arriba: tu cliente a un lado, tú al otro y la nota en medio */}
        <div aria-live="polite" className="mt-8">
          <div key={business} data-cambia={touched || undefined} className="escena grid lg:min-h-[21rem] lg:grid-cols-[1.1fr_0.9fr_1.1fr]">
            <div className="bg-white p-6 lg:p-9">
              {heading(1, t("s1"))}
              <p className="escena-voz voz">{t(`${business}_say`)}</p>
              <p className="mt-4 max-w-[36ch] text-lg lg:text-xl">{t(`${business}_ask`)}</p>
            </div>
            <div className="border-y-[10px] border-melocoton-oscuro bg-melocoton p-6 max-lg:border-b-0 lg:border-x-[10px] lg:border-y-0 lg:px-6 lg:py-9">
              {heading(2, t("s2"))}
              <div className="escena-nota -rotate-2 bg-white p-5 shadow-[0_10px_22px_rgb(0_0_0/0.18)]">
                <p className="text-2xl font-bold tracking-tight">{t(`${business}_t1`)}</p>
                <p className="mt-2 border-t-2 border-tinta pt-2 text-lg">{t(`${business}_t2`)}</p>
                <p className="text-lg">{t(`${business}_t3`)}</p>
              </div>
            </div>
            <div className="sobre-color bg-noche p-6 text-white lg:p-9">
              {heading(3, t("s3"))}
              <p className="escena-fin max-w-[30ch] voz">{t(`${business}_do`)}</p>
            </div>
          </div>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
            <p className="text-xl">
              {t("called")}{" "}
              <span key={business} data-cambia={touched || undefined} className="sello escena-sello ml-1 font-bold">{t(`${business}_sol`)}</span>
            </p>
            <a href="#contacto" onClick={want} className="boton max-[359px]:px-5 max-[359px]:text-lg">{t("want")}</a>
          </div>
        </div>

        <p className="mt-10 max-w-[60ch] text-lg">{t("also")}</p>
      </div>
    </section>
  );
}
