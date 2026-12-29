import Image from "next/image";
import { useTranslations } from "next-intl";

const notes = [
  { key: "n1", look: "bg-cielo -rotate-2" },
  { key: "n2", look: "bg-melocoton rotate-1" },
  { key: "n3", look: "bg-crema -rotate-1" },
] as const;

export default function Hello() {
  const t = useTranslations("Hello");

  return (
    <section id="kevin" aria-labelledby="kevin-titulo" className="overflow-clip bg-white">
      <div className="marco grid gap-x-10 gap-y-10 py-14 lg:grid-cols-12 lg:grid-rows-[auto_1fr_auto] lg:py-24">
        <h2 id="kevin-titulo" className="cartel text-[clamp(4rem,19vw,8rem)] lg:col-span-7 lg:text-[clamp(8rem,12vw,10.75rem)]">{t("title")}</h2>
        <div className="space-y-5 text-xl lg:col-span-6 lg:text-2xl lg:leading-snug">
          <p>{t("p1")}</p>
          <p>{t("p2")}</p>
          <p className="font-bold">{t("p3")}</p>
        </div>
        <div data-vivo className="rotate-2 max-lg:mx-1 max-lg:max-w-md lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1 lg:self-start">
          <Image
            src="/kevin-ochoa.webp"
            alt={t("photo_alt")}
            width={1200}
            height={1320}
            sizes="(min-width: 500px) 480px, 100vw"
            className="cae aspect-square w-full border-[10px] border-white object-cover object-[50%_30%] shadow-[0_14px_34px_rgb(0_0_0/0.2)] lg:aspect-[10/11] lg:border-[12px]"
            style={{ "--i": 0 } as React.CSSProperties}
          />
        </div>
        <ul data-vivo className="grid gap-4 md:grid-cols-3 lg:col-span-12 lg:mt-4 lg:gap-6">
          {notes.map(({ key, look }, index) => (
            <li key={key} className={look}>
              <p className="cae voz px-5 py-5 md:text-2xl lg:px-7 lg:py-6 xl:text-[2.25rem]" style={{ "--i": index } as React.CSSProperties}>{t(key)}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
