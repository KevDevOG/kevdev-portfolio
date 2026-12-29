"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { EXAMPLE_EVENT, type ExampleDetail } from "./TryIt";

/** Todo lo que hace Kevin, ordenado como el mostrador: lo que ve el cliente y lo que ayuda por dentro. */
const menu = [
  { group: "front", items: ["web", "shop", "booking", "quote"] },
  { group: "found", items: ["seo", "maps", "brand", "words"] },
  { group: "back", items: ["custom", "auto", "connect", "ai"] },
  { group: "after", items: ["care", "measure"] },
] as const;

type Item = (typeof menu)[number]["items"][number];
const all: Item[] = menu.flatMap(({ items }) => [...items]);

export default function Services() {
  const t = useTranslations("Services");
  const [marked, setMarked] = useState<Item[]>([]);
  const order = all.filter((item) => marked.includes(item));

  const toggle = (item: Item) =>
    setMarked((current) => (current.includes(item) ? current.filter((other) => other !== item) : [...current, item]));

  const send = () => {
    const detail: ExampleDetail = {
      source: "carta",
      message: order.length ? t("draft", { list: order.map((item) => t(item)).join(", ") }) : "",
    };
    window.dispatchEvent(new CustomEvent(EXAMPLE_EVENT, { detail }));
  };

  return (
    <section id="que-hago" aria-labelledby="que-hago-titulo" className="overflow-clip bg-crema">
      <div className="marco py-16 lg:py-24">
        <h2 id="que-hago-titulo" className="titulo">{t("title")}</h2>
        <p className="mt-5 max-w-[46ch] text-xl">{t("intro")}</p>

        <div className="mt-10 grid gap-x-14 gap-y-12 lg:mt-14 lg:grid-cols-[minmax(0,1fr)_21rem]">
          <div className="space-y-9 lg:space-y-12">
            {menu.map(({ group, items }) => (
              <fieldset key={group}>
                <legend className="voz mb-3 lg:mb-4">{t(group)}</legend>
                {items.map((item) => (
                  <label key={item} className="block">
                    <input type="checkbox" value={item} checked={marked.includes(item)} onChange={() => toggle(item)} className="sr-only" />
                    <span className="renglon">
                      <svg viewBox="0 0 32 32" aria-hidden="true" className="renglon-marca">
                        <rect x="2" y="2" width="28" height="28" fill="#ffffff" stroke="#121a2e" strokeWidth="3" />
                        <path d="M8 17l6 6L27 5" pathLength="1" fill="none" stroke="#121a2e" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <span className="cartel text-[1.625rem] leading-[0.98]! lg:text-[2.5rem]">{t(item)}</span>
                      <span className="col-start-2 leading-snug lg:text-lg lg:leading-snug xl:col-start-3">{t(`${item}_d`)}</span>
                    </span>
                  </label>
                ))}
              </fieldset>
            ))}
          </div>

          {/* Lo que se va marcando se apunta aquí y llega escrito al formulario */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="rotate-1 bg-white p-6 shadow-[0_12px_28px_rgb(0_0_0/0.16)] lg:p-7">
              <h3 className="voz border-b-2 border-tinta pb-3">{t("note")}</h3>
              {order.length ? (
                <ul className="mt-4 space-y-1.5 text-xl font-bold leading-tight">
                  {order.map((item) => <li key={item} className="apuntado">{t(item)}</li>)}
                </ul>
              ) : (
                <p className="mt-4 text-lg">{t("empty")}</p>
              )}
              <a href="#contacto" onClick={send} className="boton mt-6 w-full px-4! text-center">
                {order.length ? t("send") : t("send_empty")}
              </a>
            </div>
          </div>
        </div>
      </div>
      <p role="status" className="sr-only">{order.length > 0 && t("count", { count: order.length })}</p>
    </section>
  );
}
