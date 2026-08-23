import Image from "next/image";
import { Award, Target } from "lucide-react";
import SectionHeading from "./SectionHeading";

export default function About() {
  const stats = [
    { number: "7+", label: "Años de experiencia" },
    { number: "50+", label: "Proyectos ejecutados" },
    { number: "100%", label: "Satisfacción del cliente" },
    { number: "24/7", label: "Soporte técnico" },
  ];

  const values = [
    {
      title: "Compromiso",
      description:
        "Nos alineamos completamente con los objetivos de nuestros clientes, garantizando resultados que superan las expectativas.",
    },
    {
      title: "Excelencia técnica",
      description:
        "Garantizamos calidad respaldada por experiencia y metodologías probadas en cada proyecto.",
    },
    {
      title: "Innovación",
      description:
        "Aplicamos tecnologías y metodologías modernas que generan valor tangible y ventajas competitivas.",
    },
    {
      title: "Sostenibilidad",
      description:
        "Actuamos con ética, respeto y transparencia, priorizando el impacto positivo en el medio ambiente.",
    },
  ];

  return (
    <section
      id="nosotros"
      className="py-20 md:py-28 bg-background"
      aria-label="Sobre Torhann Ingeniería S.A.S. en Colombia"
    >
      <div className="container mx-auto px-4">
        <SectionHeading
          index="01"
          kicker="Nosotros"
          title={
            <>
              Líderes en ingeniería integral
              <span className="text-highlight"> en Colombia</span>
            </>
          }
        >
          Transformamos ideas en soluciones sostenibles con estándares
          internacionales de calidad, innovación y compromiso con el futuro de{" "}
          <strong className="text-primary font-medium">Colombia</strong>.
        </SectionHeading>

        <section
          className="grid grid-cols-2 md:grid-cols-4 border border-primary/12 mb-16 md:mb-20"
          aria-label="Estadísticas de la empresa"
        >
          {stats.map((stat) => (
            <article
              key={stat.label}
              className="p-5 md:p-8 border-primary/12 border-r last:border-r-0 odd:border-b md:odd:border-b-0 md:border-b-0 [&:nth-child(-n+2)]:border-b md:[&:nth-child(-n+2)]:border-b-0"
            >
              <div className="font-display text-3xl md:text-4xl font-semibold text-primary tabular-nums">
                {stat.number}
              </div>
              <div className="mt-2 text-xs md:text-sm text-muted uppercase tracking-[0.12em]">
                {stat.label}
              </div>
            </article>
          ))}
        </section>

        <section className="grid lg:grid-cols-2 gap-10 md:gap-16 items-start mb-16 md:mb-20">
          <figure className="relative">
            <Image
              src="/equipo.png"
              alt="Equipo de ingenieros de Torhann trabajando en campo en Colombia"
              width={600}
              height={500}
              className="w-full h-auto object-cover"
            />
            <figcaption className="mt-3 flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-muted">
              <Award className="h-3.5 w-3.5 text-highlight" aria-hidden />
              Certificaciones ISO · Calidad
            </figcaption>
          </figure>

          <article>
            <h3 className="font-display text-2xl md:text-3xl font-semibold text-primary mb-6">
              Experiencia que transforma
            </h3>
            <div className="space-y-4 text-sm md:text-base text-muted leading-relaxed">
              <p>
                Somos una empresa colombiana especializada en{" "}
                <strong className="text-primary font-medium">
                  ingeniería civil, ambiental y agroindustrial
                </strong>
                , con más de 7 años de experiencia en el diseño y ejecución de
                soluciones integrales en Colombia.
              </p>
              <p>
                Nuestro equipo interdisciplinario combina expertise técnico con
                metodologías innovadoras para transformar desafíos complejos en
                oportunidades de crecimiento sostenible.
              </p>
              <p>
                Trabajamos con estándares internacionales y nos alineamos con
                las metas de sostenibilidad de Colombia 2050.
              </p>
            </div>

            <div className="mt-8 grid md:grid-cols-2 gap-px bg-primary/12 border border-primary/12">
              <article className="bg-light p-5 md:p-6">
                <h4 className="flex items-center gap-2 font-display text-lg font-semibold text-primary mb-3">
                  <Target className="h-4 w-4 text-highlight" aria-hidden />
                  Misión
                </h4>
                <p className="text-sm text-muted leading-relaxed">
                  Identificar, gestionar y resolver las necesidades técnicas,
                  operativas y estratégicas de nuestros clientes, ofreciendo
                  soluciones innovadoras y sostenibles.
                </p>
              </article>
              <article className="bg-light p-5 md:p-6">
                <h4 className="font-display text-lg font-semibold text-primary mb-3">
                  Visión
                </h4>
                <p className="text-sm text-muted leading-relaxed">
                  Ser en 2030 una empresa líder a nivel nacional en servicios de
                  ingeniería y consultoría integral, reconocida por transformar
                  necesidades en soluciones efectivas.
                </p>
              </article>
            </div>
          </article>
        </section>

        <section>
          <h3 className="font-display text-2xl md:text-3xl font-semibold text-primary mb-8">
            Valores que nos definen
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-primary/12 border border-primary/12">
            {values.map((value, i) => (
              <article key={value.title} className="bg-light p-6 md:p-8">
                <span className="font-display text-xs tabular-nums tracking-[0.18em] text-highlight">
                  0{i + 1}
                </span>
                <h4 className="mt-3 font-display text-lg font-semibold text-primary">
                  {value.title}
                </h4>
                <p className="mt-3 text-sm text-muted leading-relaxed">
                  {value.description}
                </p>
              </article>
            ))}
          </div>
        </section>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Torhann Ingeniería S.A.S.",
            description:
              "Empresa colombiana líder en servicios de ingeniería civil, ambiental y agroindustrial",
            url: "https://torhanningenieriasas.com",
            logo: "https://torhanningenieriasas.com/logotC.png",
            foundingDate: "2017",
            numberOfEmployees: "10-50",
            address: {
              "@type": "PostalAddress",
              addressCountry: "CO",
              addressRegion: "Colombia",
            },
            contactPoint: {
              "@type": "ContactPoint",
              telephone: "+57-302-840-4105",
              contactType: "customer service",
              areaServed: "CO",
              availableLanguage: "Spanish",
            },
            areaServed: {
              "@type": "Country",
              name: "Colombia",
            },
            knowsAbout: [
              "Ingeniería Civil",
              "Ingeniería Ambiental",
              "Ingeniería Agroindustrial",
              "Gestión de Proyectos",
              "Consultoría Técnica",
              "Sostenibilidad",
              "Normativas ISO",
              "Topografía con Drones",
            ],
            award: [
              "Certificaciones ISO",
              "Estándares Internacionales de Calidad",
            ],
            slogan: "Soluciones Innovadoras · Resultados Reales",
          }),
        }}
      />
    </section>
  );
}
