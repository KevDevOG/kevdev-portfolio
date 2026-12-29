import { useTranslations } from "next-intl";

export default function ProjectsIntro() {
  const t = useTranslations("Projects");

  return (
    <div className="marco pt-16 lg:pt-28">
      <h2 className="titulo max-w-[13ch]">{t("title")}</h2>
      <p className="mt-5 max-w-[44ch] text-xl">{t("intro")}</p>
    </div>
  );
}
