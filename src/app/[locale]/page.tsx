import { setRequestLocale } from "next-intl/server";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/home/Hero";
import GarageCase from "@/components/home/GarageCase";
import KevPhonesCase from "@/components/home/KevPhonesCase";
import MoreWork from "@/components/home/MoreWork";
import Hello from "@/components/home/Hello";
import Services from "@/components/home/Services";
import TryIt from "@/components/home/TryIt";
import HowWeWork from "@/components/home/HowWeWork";
import ProjectsIntro from "@/components/home/ProjectsIntro";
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
        <Hello />
        <Services />
        <TryIt />
        <HowWeWork />
        <div id="proyectos">
          <ProjectsIntro />
          <GarageCase />
          <KevPhonesCase />
          <MoreWork />
        </div>
        <Questions />
        <Contact />
      </main>
      <Footer />
      <Alive />
    </>
  );
}
