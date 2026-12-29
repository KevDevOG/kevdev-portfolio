"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { contact } from "@/lib/contact";
import { EXAMPLE_EVENT, type ExampleDetail } from "./TryIt";

type Field = "name" | "message";

// Lo justo para ver despegar el avión. Más de un segundo y Safari bloquearía la pestaña nueva.
const TAKEOFF = 900;

export default function Contact() {
  const t = useTranslations("Contact");
  const form = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [url, setUrl] = useState<string | null>(null);
  const [draft, setDraft] = useState({ name: "", business: "", message: "" });
  const [flying, setFlying] = useState(false);
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  // La carta y la prueba rellenan el mensaje, cada una con su frase, sin pisar lo que ya se haya escrito.
  useEffect(() => {
    const filled: Record<string, string> = {};
    const parts = { carta: "", prueba: "" };
    const receive = (event: Event) => {
      const { source, business, message } = (event as CustomEvent<ExampleDetail>).detail;
      const put = (key: "business" | "message", text: string) => {
        const field = form.current?.elements.namedItem(key) as HTMLInputElement | null;
        if (!field || (field.value && field.value !== filled[key])) return;
        field.value = filled[key] = text;
        setDraft((current) => ({ ...current, [key]: text }));
      };
      if (business) put("business", business);
      parts[source] = message;
      put("message", [parts.carta, parts.prueba].filter(Boolean).join(" "));
      setErrors((current) => ({ ...current, message: undefined }));
    };
    window.addEventListener(EXAMPLE_EVENT, receive);
    return () => window.removeEventListener(EXAMPLE_EVENT, receive);
  }, []);

  const compose = (name: string, business: string, message: string) =>
    [
      t("wa_intro", { name }),
      business && t("wa_business", { business }),
      message && t("wa_need", { message }),
    ].filter(Boolean) as string[];

  const clear = (field: Field) => setErrors((current) => ({ ...current, [field]: undefined }));

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (flying) return;
    const data = new FormData(event.currentTarget);
    const value = (key: string) => String(data.get(key) ?? "").trim();
    const name = value("name");
    const business = value("business");
    const message = value("message");

    const next: Partial<Record<Field, string>> = {};
    if (!name) next.name = t("err_name");
    if (!message) next.message = t("err_message");
    setErrors(next);

    const first = (["name", "message"] as const).find((field) => next[field]);
    if (first) {
      setUrl(null);
      form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    const text = compose(name, business, message).join("\n");
    const target = `${contact.whatsapp}?text=${encodeURIComponent(text)}`;
    const open = () => {
      setUrl(target);
      window.open(target, "_blank", "noopener,noreferrer");
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      open();
      return;
    }
    setFlying(true);
    timers.current = [window.setTimeout(open, TAKEOFF), window.setTimeout(() => setFlying(false), 2000)];
  };

  const invalid = (field: Field) => ({
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `${field}-error` : undefined,
    onChange: () => errors[field] && clear(field),
  });

  const error = (field: Field) =>
    errors[field] && (
      <p id={`${field}-error`} className="mt-2 text-[0.9375rem] font-bold text-error">
        {errors[field]}
      </p>
    );

  return (
    <section id="contacto" aria-labelledby="contacto-titulo" className="bg-tinta">
      <div className="mostrador despliega h-14 lg:h-20" />
      <div className="marco grid gap-x-10 gap-y-10 pb-18 lg:grid-cols-12 lg:pb-28">
        <div className="sobre-tinta pt-14 text-white lg:col-span-5 lg:pt-24">
          <h2 id="contacto-titulo" className="titulo max-w-[9ch]">{t("title")}</h2>
          <p className="mt-7 max-w-[42ch] text-xl">{t("text")}</p>
          <h3 className="mt-10 font-bold">{t("direct")}</h3>
          <ul className="mt-1">
            <li><a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="enlace">{t("whatsapp")}</a></li>
            <li><a href={contact.phone} className="enlace">{t("call")}</a></li>
            <li><a href={contact.email} className="enlace">{t("email")}</a></li>
          </ul>
        </div>

        {/* El formulario se apoya sobre el mostrador */}
        <form
          ref={form}
          noValidate
          onSubmit={submit}
          onInput={(event) => {
            const data = new FormData(event.currentTarget);
            const value = (key: string) => String(data.get(key) ?? "").trim();
            setDraft({ name: value("name"), business: value("business"), message: value("message") });
          }}
          className="relative z-5 space-y-6 rounded-xl bg-white p-5 md:p-9 lg:col-span-6 lg:col-start-7 lg:-mt-14"
        >
          <div>
            <label htmlFor="name" className="mb-2 block font-bold">{t("name")}</label>
            <input id="name" name="name" autoComplete="name" required className="campo" {...invalid("name")} />
            {error("name")}
          </div>
          <div>
            <label htmlFor="business" className="mb-2 block font-bold">{t("business")}</label>
            <input id="business" name="business" autoComplete="organization" aria-describedby="business-hint" className="campo" />
            <p id="business-hint" className="mt-2 text-[0.9375rem] text-tinta-suave">{t("business_hint")}</p>
          </div>
          <div>
            <label htmlFor="message" className="mb-2 block font-bold">{t("message")}</label>
            <textarea id="message" name="message" rows={5} required className="campo" {...invalid("message")} />
            {error("message")}
          </div>
          {/* La nota muestra el mensaje tal como saldrá. Al enviarlo se pliega y despega. */}
          <div className="pista" data-vuela={flying || undefined}>
            <p className="mb-2 font-bold">{t("preview")}</p>
            <div className="billete">
              <div className="billete-papel">
                <p className="billete-texto">
                  {compose(draft.name || "___", draft.business, draft.message).map((line, index) => (
                    <span key={index} className="block">{line}</span>
                  ))}
                </p>
              </div>
            </div>
          </div>
          <div>
            <button type="submit" className="boton w-full cursor-pointer max-[359px]:px-4 max-[359px]:whitespace-normal md:w-auto">{t("submit")}</button>
            <h3 className="mt-6 font-bold">{t("then")}</h3>
            <ol className="mt-1 list-decimal space-y-1 pl-5">
              <li>{t("then1")}</li>
              <li>{t("then2")}</li>
              <li>{t("then3")}</li>
            </ol>
            <p className="mt-3 text-[0.9375rem] text-tinta-suave">{t("private")}</p>
            <div role="status">
              {url && (
                <p className="mt-4 border-l-8 border-melocoton pl-4">
                  {t("opened")}{" "}
                  <a href={url} target="_blank" rel="noopener noreferrer" className="font-bold underline underline-offset-4">
                    {t("retry")}
                  </a>
                </p>
              )}
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
