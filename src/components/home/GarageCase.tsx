"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import Letters from "./Letters";

type Side = "client" | "owner";

export default function GarageCase() {
  const t = useTranslations("Garage");
  const [side, setSide] = useState<Side>("owner");
  const counter = useRef<HTMLDivElement>(null);
  const previousTop = useRef<number | null>(null);

  const choose = (next: Side) => {
    previousTop.current = counter.current?.getBoundingClientRect().top ?? null;
    setSide(next);
  };

  // Al abrir un lado cambia la altura de lo que hay encima del mostrador.
  // Compensamos el desplazamiento para que el selector no se mueva bajo el dedo.
  useLayoutEffect(() => {
    if (previousTop.current === null || !counter.current) return;
    const delta = counter.current.getBoundingClientRect().top - previousTop.current;
    previousTop.current = null;
    window.scrollBy({ top: delta, behavior: "instant" });
  }, [side]);

  const steps = (prefix: "c" | "o") => (
    <ol className="space-y-5">
      {([1, 2, 3] as const).map((n) => (
        <li key={n} className="grid grid-cols-[1.75rem_1fr]">
          <span aria-hidden="true" className="text-xl font-bold leading-7">{n}</span>
          <p>
            <strong className="block font-bold">{t(`${prefix}${n}_t`)}</strong>
            {t(`${prefix}${n}`)}
          </p>
        </li>
      ))}
    </ol>
  );

  return (
    <section id="garage-studios" aria-labelledby="garage-titulo" className="overflow-clip bg-white">
      <noscript>
        {/* La capa `theme` va antes que `base`: su !important gana al [hidden] de Tailwind */}
        <style>{`@layer theme{#garage-studios [data-detalle]{display:grid!important}#garage-studios [data-resumen],#garage-studios fieldset{display:none!important}#garage-studios [data-banda]{min-height:4.5rem}}`}</style>
      </noscript>

      <div className="marco pt-14 lg:pt-20">
        <h2 id="garage-titulo">
          <span className="cartel nivel block text-[clamp(5rem,24vw,17rem)]"><Letters text="Garage Studios" /></span>
          <span className="voz mt-6 block max-w-[24ch] lg:mt-8">{t("title")}</span>
        </h2>
        <div className="mt-5 max-w-[56ch] text-lg lg:max-w-[27rem]">
          <p>{t("intro")}</p>
          <a href="https://garagestudios.es/" target="_blank" rel="noopener noreferrer" className="enlace mt-1">
            {t("visit")}
          </a>
        </div>
        {/* En escritorio la portada real sale por el borde derecho, junto al texto */}
        <Image
          src="/projects/garage-portada.webp"
          alt={t("home_alt")}
          width={1920}
          height={1000}
          sizes="(min-width: 1024px) 780px, 100vw"
          className="asoma mt-9 w-full rounded-xl lg:-mt-72 lg:mr-[-6rem] lg:ml-auto lg:w-[56%] lg:max-w-[780px]"
        />
      </div>

      {/* Arriba, el cliente */}
      <div className="marco pt-10 lg:pt-14">
        <p data-resumen hidden={side === "client"} className="max-w-[60ch] pb-10 text-lg lg:pb-14">
          {t("client_sum")}
        </p>
        <div data-detalle hidden={side !== "client"} className="grid gap-x-10 gap-y-9 pb-28 lg:grid-cols-12 lg:pb-0">
          <div className="lg:col-span-5 lg:pb-28">
            <h3 className="voz mb-7">{t("client_title")}</h3>
            {steps("c")}
          </div>
          <figure className="lg:col-span-6 lg:col-start-7 lg:pb-28">
            <Image
              src="/projects/garage-solicitud-ejemplo.webp"
              alt={t("shot_alt")}
              width={1066}
              height={960}
              sizes="(min-width: 1024px) 520px, 100vw"
              className="w-full max-w-[520px] rounded-xl"
            />
            <figcaption className="mt-3">{t("shot_caption")}</figcaption>
          </figure>
        </div>
      </div>

      {/* El mostrador es también el selector */}
      <div ref={counter} className="mostrador">
        <div data-banda className="marco relative py-3 lg:py-4">
          <fieldset className="flex gap-2 lg:gap-3">
            <legend className="sr-only">{t("legend")}</legend>
            {(["client", "owner"] as const).map((option) => (
              <label key={option} className={option === "owner" ? "max-md:flex-1" : "shrink-0"}>
                <input
                  type="radio"
                  name="lado"
                  value={option}
                  checked={side === option}
                  onChange={() => choose(option)}
                  className="sr-only"
                />
                <span className="lado lg:px-6 lg:text-[1.0625rem]">{t(option)}</span>
              </label>
            ))}
          </fieldset>
          <p
            className="nota-viajera"
            style={{ "--cruce": side === "client" ? "-4.25rem" : "4.25rem", "--giro": side === "client" ? "-3deg" : "2deg" } as React.CSSProperties}
          >
            {side === "client" ? t("note_client") : t("note_owner")}
          </p>
        </div>
      </div>

      {/* Abajo, el negocio */}
      <div className="sobre-tinta bg-tinta text-white">
        <div className="marco">
          <p data-resumen hidden={side === "owner"} className="max-w-[60ch] py-10 text-white lg:py-14">
            {t("owner_sum")}
          </p>
          <div data-detalle hidden={side !== "owner"} className="grid gap-x-10 gap-y-10 pb-16 pt-28 lg:grid-cols-12 lg:pb-24 lg:pt-20">
            <div className="lg:col-span-6">
              <h3 className="voz mb-7">{t("owner_title")}</h3>
              {steps("o")}
            </div>
            <div className="lg:col-span-5 lg:col-start-8 lg:pt-14">
              <h4 className="font-bold text-melocoton">{t("decision_t")}</h4>
              <p className="voz mt-2">{t("decision")}</p>
              <p className="mt-6">{t("private")}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
