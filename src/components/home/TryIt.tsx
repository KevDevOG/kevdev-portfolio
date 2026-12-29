"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useTranslations } from "next-intl";
import { ding } from "./ding";
import { NAME_LIMIT, exampleLink, readExample } from "./exampleLink";
import TradeScene, { Mark, drawnGroup } from "./TradeScene";
import { TradeIcon, trades, type Trade } from "./tradeIcons";

/** Lo elegido viaja al formulario para no tener que escribirlo dos veces. */
export const EXAMPLE_EVENT = "kevdev:ejemplo";
export type ExampleDetail = { source: "carta" | "prueba"; business?: string; message: string };

type Stage = "ask" | "got" | "done";
const never = () => () => {};
const options = [1, 2, 3] as const;
const stages: Stage[] = ["ask", "got", "done"];
const paint: Record<Trade, string> = {
  pelu: "bg-crema",
  taller: "bg-cielo",
  bar: "bg-melocoton",
  tienda: "bg-crema",
  clases: "bg-cielo",
  otro: "bg-melocoton",
};

export default function TryIt() {
  const t = useTranslations("TryIt");
  // Un enlace personalizado trae el negocio puesto; lo que se elija aquí manda sobre él.
  const guest = readExample(useSyncExternalStore(never, () => window.location.search, () => ""));
  const [chosen, setTrade] = useState<Trade | null>(null);
  const [typed, setName] = useState<string | null>(null);
  const trade = chosen ?? guest.trade ?? "pelu";
  const name = typed ?? guest.name;
  const [share, setShare] = useState<{ link: string; copied: boolean } | null>(null);
  const [picks, setPicks] = useState<{ a: 1 | 2 | 3; b: 1 | 2 | 3 }>({ a: 1, b: 1 });
  const [stage, setStage] = useState<Stage>("ask");
  const [answer, setAnswer] = useState<"ok" | "alt">("ok");
  const [moved, setMoved] = useState(false);
  const scene = useRef<HTMLDivElement>(null);
  const phone = useRef<HTMLDivElement>(null);
  const desk = useRef<HTMLDivElement>(null);
  const arrived = useRef(0);

  const shown = name.trim() || t(`${trade}_default`);
  const a = t(`${trade}_a${picks.a}`);
  const b = t(`${trade}_b${picks.b}`);

  const go = (next: Stage) => {
    setMoved(true);
    setStage(next);
  };

  const restart = () => {
    setPicks({ a: 1, b: 1 });
    go("ask");
  };

  // El foco acompaña a la nota. En el móvil solo se ve un lado, así que también se coloca la escena.
  useEffect(() => {
    if (!moved) return;
    (stage === "got" ? desk : phone).current?.focus({ preventScroll: true });
    if (window.matchMedia("(max-width: 1023px)").matches) scene.current?.scrollIntoView({ block: "start" });
  }, [stage, moved]);

  const want = () => {
    const detail: ExampleDetail = {
      source: "prueba",
      business: name.trim() || (trade === "otro" ? "" : t(`${trade}_name`)),
      message: t("draft", { solution: t(`${trade}_sol`) }),
    };
    window.dispatchEvent(new CustomEvent(EXAMPLE_EVENT, { detail }));
  };

  // En el móvil abre el menú de compartir; en el ordenador copia. Si no se puede, enseña el enlace.
  const sendLink = async () => {
    const link = exampleLink(name, trade);
    if (navigator.share && window.matchMedia("(pointer: coarse)").matches) {
      try {
        await navigator.share({ url: link });
        return;
      } catch (error) {
        if ((error as Error).name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(link);
      setShare({ link, copied: true });
    } catch {
      setShare({ link, copied: false });
    }
  };

  const choice = (group: "a" | "b") => (
    <fieldset>
      <legend className="mb-1.5 font-bold">{t(`${trade}_q${group}`)}</legend>
      {drawnGroup[trade] === group ? (
        <TradeScene
          trade={trade}
          name={`prueba-${group}`}
          value={picks[group]}
          labels={[t(`${trade}_${group}1`), t(`${trade}_${group}2`), t(`${trade}_${group}3`)]}
          onPick={(pick) => setPicks({ ...picks, [group]: pick })}
        />
      ) : (
      <div className="flex flex-wrap gap-1.5">
        {options.map((n) => (
          <label key={n}>
            <input
              type="radio"
              name={`prueba-${group}`}
              checked={picks[group] === n}
              onChange={() => setPicks({ ...picks, [group]: n })}
              className="sr-only"
            />
            <span className="opcion">{t(`${trade}_${group}${n}`)}</span>
          </label>
        ))}
      </div>
      )}
    </fieldset>
  );

  return (
    <section id="prueba" aria-labelledby="prueba-titulo" className="overflow-clip bg-niebla">
      <div className="marco pb-10 pt-16 lg:pb-12 lg:pt-24">
        <h2 id="prueba-titulo" className="titulo max-w-[16ch]">{guest.name ? t("guest_title", { name: guest.name }) : t("title")}</h2>
        <p className="mt-5 max-w-[48ch] text-xl">{guest.name ? t("guest_intro") : t("intro")}</p>

        <fieldset className="mt-8 grid grid-cols-3 gap-2 lg:grid-cols-6 lg:gap-3">
          <legend className="sr-only">{t("legend")}</legend>
          {trades.map((option) => (
            <label key={option}>
              <input
                type="radio"
                name="negocio"
                value={option}
                checked={trade === option}
                onChange={() => {
                  setTrade(option);
                  setPicks({ a: 1, b: 1 });
                  setStage("ask");
                  setMoved(false);
                  setShare(null);
                }}
                className="sr-only"
              />
              <span className="oficio">
                <TradeIcon trade={option} className="w-10 lg:w-14" />
                {t(`${option}_name`)}
              </span>
            </label>
          ))}
        </fieldset>

        <div className="mt-6 max-w-md">
          <label htmlFor="negocio-nombre" className="mb-2 block font-bold">{t("name_label")}</label>
          <input
            id="negocio-nombre"
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              setShare(null);
            }}
            maxLength={NAME_LIMIT}
            autoComplete="off"
            placeholder={t(`${trade}_default`)}
            className="campo"
          />
        </div>
      </div>

      <div ref={scene} data-paso={stage} data-movido={moved || undefined} className="prueba">
        <ol className="marco grid grid-cols-3 gap-2 pb-3 lg:gap-5 lg:pb-4">
          {stages.map((step, index) => (
            <li key={step} aria-current={stage === step ? "step" : undefined} className="paso">
              <span aria-hidden="true" className="cartel max-lg:hidden lg:text-5xl">{index + 1}</span>
              {t(`step_${step}`)}
            </li>
          ))}
        </ol>

        <div className="lg:grid lg:grid-cols-[1fr_9rem_1fr]">
          {/* El lado del cliente: su móvil, con la web del visitante */}
          <div className="prueba-cliente bg-white px-5 py-6 lg:py-12">
            <div ref={phone} tabIndex={-1} role="group" aria-label={t("phone_label", { name: shown })} className="movil">
              <div className={`${paint[trade]} flex items-center gap-3 px-4 py-4`}>
                <TradeIcon trade={trade} className="w-10 shrink-0" />
                <p className="cartel min-w-0 text-[1.875rem] leading-[0.95]! [overflow-wrap:anywhere]">{shown}</p>
              </div>
              {stage === "ask" && (
                <div className="space-y-4 p-4">
                  {choice("a")}
                  {choice("b")}
                  <button
                    type="button"
                    onClick={(event) => {
                      arrived.current = event.timeStamp;
                      ding(0.38);
                      go("got");
                    }}
                    className="boton w-full cursor-pointer px-4!"
                  >
                    {t(`${trade}_send`)}
                  </button>
                </div>
              )}
              {stage !== "ask" && (
                <div className="space-y-3 p-4 text-lg leading-snug">
                  <p className="globo ml-auto bg-niebla">{a}. {b}.</p>
                  {stage === "got" ? (
                    <p className="text-tinta-suave">{t("waiting")}</p>
                  ) : (
                    <p className="globo globo-respuesta bg-melocoton font-bold">{t(`${trade}_reply_${answer}`, { a, b })}</p>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* El mostrador, con el timbre que suena al llegar la nota */}
          <div aria-hidden="true" className="prueba-mostrador flex items-center justify-center bg-melocoton py-3 lg:py-0">
            <svg key={stage} data-suena={stage === "got"} viewBox="0 0 96 72" className="w-14 lg:w-24">
              <g className="timbre-pulsador">
                <rect x="43" y="4" width="10" height="18" fill="#121a2e" />
                <rect x="36" y="2" width="24" height="9" rx="4.5" fill="#121a2e" />
              </g>
              <path className="timbre-campana" d="M10 56a38 38 0 0 1 76 0Z" fill="#ffffff" stroke="#121a2e" strokeWidth="5" strokeLinejoin="round" />
              <rect x="3" y="56" width="90" height="13" rx="4" fill="#121a2e" />
            </svg>
          </div>

          {/* El lado del visitante: le llega la nota y contesta */}
          <div className="prueba-negocio sobre-color bg-noche px-5 py-8 text-white lg:py-12">
            <div ref={desk} tabIndex={-1} role="group" aria-label={t("desk_label", { name: shown })} className="mx-auto max-w-[24rem] outline-none">
              {stage === "ask" ? (
                <div className="hueco">
                  <p className="voz">{t("empty")}</p>
                </div>
              ) : (
                <>
                  <p className="voz mb-6">{stage === "got" ? t("arrived") : t("closed")}</p>
                  <div className="prueba-nota relative -rotate-2 bg-white p-6 text-tinta shadow-[0_12px_26px_rgb(0_0_0/0.35)]">
                    <p className="text-3xl font-bold leading-none tracking-tight">{t(`${trade}_new`)}</p>
                    <div className="mt-4 flex items-center justify-between gap-4 border-t-2 border-tinta pt-4">
                      <p className="text-xl leading-snug">{a}<br />{b}</p>
                      <Mark trade={trade} pick={picks[drawnGroup[trade]]} className={trade === "taller" ? "w-36 shrink-0 max-[359px]:w-24" : "w-24 shrink-0"} />
                    </div>
                    {stage === "done" && (
                      <p className="prueba-sello">{t(`${trade}_stamp_${answer}`)}</p>
                    )}
                  </div>
                  {stage === "got" && (
                    <div className="prueba-respuestas mt-8 grid gap-3">
                      {(["ok", "alt"] as const).map((reply) => (
                        <button
                          key={reply}
                          type="button"
                          onClick={(event) => {
                            // Un doble toque al pedir cae justo aquí: no cuenta como respuesta.
                            if (event.timeStamp - arrived.current < 600) return;
                            setAnswer(reply);
                            go("done");
                          }}
                          className={`boton cursor-pointer whitespace-normal text-center leading-tight ${reply === "ok" ? "bg-melocoton! text-tinta!" : "border-2 border-white bg-transparent!"}`}
                        >
                          {t(`${trade}_${reply}`)}
                        </button>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="marco grid gap-x-16 gap-y-12 pb-16 pt-9 lg:grid-cols-[1.2fr_1fr] lg:pb-24 lg:pt-12">
        <div>
        <p className="voz max-w-[34ch]">{stage === "done" ? t("end") : t("sum")}</p>
        <p className="mt-5 text-xl">
          {t("called")} <span className="sello ml-1 font-bold">{t(`${trade}_sol`)}</span>
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a href="#contacto" onClick={want} className="boton max-[359px]:px-5 max-[359px]:text-lg">{t("want")}</a>
          {stage !== "ask" && (
            <button type="button" onClick={restart} className="enlace cursor-pointer text-lg">{t("again")}</button>
          )}
          {name.trim() && (
            <button type="button" onClick={sendLink} className="enlace cursor-pointer text-lg">{t("share")}</button>
          )}
        </div>
        <div role="status">
          {share && (
            <p className="mt-4 border-l-8 border-melocoton pl-4 text-lg">
              {share.copied ? t("shared", { name: name.trim() }) : t("share_manual")}{" "}
              <a href={share.link} className="break-all font-bold underline underline-offset-4">{share.link}</a>
            </p>
          )}
        </div>
        <p className="mt-10 max-w-[60ch] text-lg">{t("also")}</p>
        </div>
        {/* La misma petición sin la web: se entiende mejor justo después de haberlo probado */}
        {stage === "done" && (
          <div className="sueltos">
            <h3 className="voz">{t("loose")}</h3>
            <ul className="mt-5 space-y-2 text-lg leading-snug">
              {([1, 2, 3, 4, 5] as const).map((n) => (
                <li key={n} style={{ "--i": n } as React.CSSProperties} className="globo globo-respuesta bg-white">{t(`${trade}_m${n}`)}</li>
              ))}
            </ul>
            <p className="mt-5 text-lg">{t("loose_end")}</p>
          </div>
        )}
      </div>
      <p role="status" className="sr-only">
        {stage === "got" && `${t(`${trade}_new`)}. ${a}. ${b}.`}
        {stage === "done" && t(`${trade}_reply_${answer}`, { a, b })}
      </p>
    </section>
  );
}
