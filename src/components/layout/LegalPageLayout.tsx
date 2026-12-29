import Header from "./Header";
import Footer from "./Footer";

interface LegalSection {
  label: string;
  value?: string;
  text?: string;
}

export default function LegalPageLayout({
  title,
  sections,
}: {
  title: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <Header />
      <main id="contenido" className="marco py-14 lg:py-24">
        <h1 className="titulo">{title}</h1>
        <div className="mt-10 max-w-[65ch] space-y-8 lg:mt-14">
          {sections.map((section) => (
            <section key={section.label}>
              <h2 className="text-xl font-semibold tracking-tight">{section.label}</h2>
              {section.value && <p className="mt-1">{section.value}</p>}
              {section.text && <p className="mt-1">{section.text}</p>}
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
