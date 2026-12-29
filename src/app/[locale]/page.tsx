import { setRequestLocale } from "next-intl/server";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/home/Hero";
import GarageCase from "@/components/home/GarageCase";
import KevPhonesCase from "@/components/home/KevPhonesCase";
import Solutions from "@/components/home/Solutions";
import MoreWork from "@/components/home/MoreWork";
import Studio from "@/components/home/Studio";
import Questions from "@/components/home/Questions";
import Contact from "@/components/home/Contact";
import Alive from "@/components/home/Alive";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Header />
      <main id="contenido">
        <Hero />
        <div id="proyectos">
          <GarageCase />
          <KevPhonesCase />
        </div>
        <Solutions />
        <MoreWork />
        <Studio />
        <Questions />
        <Contact />
      </main>
      <Footer />
      <Alive />
    </>
  );
}
