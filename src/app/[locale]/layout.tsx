import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import Visits from "@/components/layout/Visits";
import { routing } from "@/i18n/routing";
import "../globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  axes: ["opsz", "wdth"],
  display: "swap",
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });
  const image = {
    url: "/brand/kevdev-studio-og.png",
    width: 1200,
    height: 630,
    alt: t("title"),
  };

  return {
    metadataBase: new URL("https://iamkevdev.es"),
    title: t("title"),
    description: t("description"),
    authors: [{ name: "Kevin Ochoa González" }],
    openGraph: {
      title: t("title"),
      description: t("description"),
      url: `/${locale}`,
      siteName: "KevDev Studio",
      locale: locale === "es" ? "es_ES" : "en_GB",
      type: "website",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: t("description"),
      images: [image.url],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  // Solo se envían al navegador los textos de los componentes interactivos.
  const { Nav, Services, TryIt, Garage, Contact, Footer } = await getMessages();

  return (
    <html lang={locale} className={bricolage.variable}>
      <body className="font-sans">
        <NextIntlClientProvider messages={{ Nav, Services, TryIt, Garage, Contact, Footer }}>
          {children}
        </NextIntlClientProvider>
        <Visits />
      </body>
    </html>
  );
}
