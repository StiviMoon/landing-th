import {
  Building,
  Target,
  Camera,
  BookOpen,
  Leaf,
  Zap,
  ArrowRight,
  Phone,
} from "lucide-react";
import SectionHeading from "./SectionHeading";

export default function Services() {
  const services = [
    {
      icon: Building,
      title: "Obras y Diseño",
      description:
        "Diseño, ejecución y supervisión de obras civiles. Interventoría técnica y administrativa. Planeación estructural, hidráulica, geotécnica y sanitaria.",
      features: [
        "Diseño estructural",
        "Supervisión de obras",
        "Interventoría técnica",
        "Planeación hidráulica",
      ],
    },
    {
      icon: Target,
      title: "Consultoría Especializada",
      description:
        "Cambio climático, ordenamiento territorial y gestión de cuencas. Gestión del riesgo. Evaluación de proyectos (MGA). Lean Six Sigma, HACCP, BPM.",
      features: [
        "Gestión de cuencas",
        "Evaluación MGA",
        "Lean Six Sigma",
        "HACCP y BPM",
      ],
    },
    {
      icon: Camera,
      title: "Marketing Digital",
      description:
        "Creación de contenido audiovisual profesional. Diseño de estrategias para captar clientes potenciales. Gestión de presencia en redes sociales.",
      features: [
        "Contenido audiovisual",
        "Estrategias digitales",
        "Gestión de redes",
        "Captación de leads",
      ],
    },
    {
      icon: BookOpen,
      title: "Capacitación Empresarial",
      description:
        "Normativas técnicas y sanitarias. Procesos técnicos y pausas activas. Bienestar organizacional.",
      features: [
        "Normativas técnicas",
        "Pausas activas",
        "Bienestar organizacional",
        "Capacitación continua",
      ],
    },
    {
      icon: Leaf,
      title: "Sostenibilidad",
      description:
        "Planes de manejo ambiental. Implementación de Bonos de Carbono. Estrategias de adaptación al cambio climático. Aseguramiento de calidad en alimentos.",
      features: [
        "Manejo ambiental",
        "Bonos de Carbono",
        "Adaptación climática",
        "Calidad alimentaria",
      ],
    },
    {
      icon: Zap,
      title: "Drones y Geoespacial",
      description:
        "Levantamientos topográficos de alta precisión. Seguimiento de obras, agricultura y urbanismo. Análisis visual para toma de decisiones.",
      features: [
        "Topografía de precisión",
        "Seguimiento de obras",
        "Agricultura de precisión",
        "Análisis geoespacial",
      ],
    },
  ];

  return (
    <section
      id="servicios"
      className="py-20 md:py-28 bg-light"
      aria-label="Servicios de ingeniería en Colombia"
    >
      <div className="container mx-auto px-4">
        <SectionHeading
          index="02"
          kicker="Servicios"
          title={
            <>
              Soluciones integrales en ingeniería
              <span className="text-highlight"> para Colombia</span>
            </>
          }
        >
          Servicios especializados en distintas ramas de la ingeniería,
          adaptados a cada cliente con estándares internacionales de calidad.
        </SectionHeading>

        <section
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-primary/12 border border-primary/12 mb-12"
          aria-label="Catálogo de servicios de ingeniería"
        >
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <article key={service.title} className="bg-light p-6 md:p-8">
                <div className="flex items-center justify-between mb-5">
                  <Icon
                    className="h-5 w-5 text-highlight"
                    strokeWidth={1.5}
                    aria-hidden
                  />
                  <span className="font-display text-xs tabular-nums tracking-[0.18em] text-muted">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="font-display text-xl font-semibold text-primary mb-3">
                  {service.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed mb-5">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="text-sm text-primary/80 pl-3 border-l border-highlight"
                    >
                      {feature}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </section>

        <section className="border border-primary/12 bg-primary text-light p-8 md:p-12 blueprint-grid">
          <h3 className="font-display text-2xl md:text-3xl font-semibold mb-3">
            ¿Necesitas una solución personalizada?
          </h3>
          <p className="text-light/75 max-w-2xl mb-8">
            Cada proyecto es único. Recibe una propuesta adaptada a tus
            objetivos de negocio en Colombia.
          </p>
          <nav className="flex flex-col sm:flex-row gap-3">
            <a href="#contacto" className="btn btn-lg btn-primary">
              Solicitar cotización
              <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
            <a
              href="tel:3028404105"
              className="btn btn-lg border border-light/35 text-light"
            >
              Llamar ahora
              <Phone className="h-4 w-4" aria-hidden />
            </a>
          </nav>
        </section>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Servicios de Ingeniería en Colombia",
            description:
              "Catálogo completo de servicios de ingeniería civil, ambiental y agroindustrial en Colombia",
            url: "https://torhanningenieriasas.com#servicios",
            numberOfItems: 6,
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                item: {
                  "@type": "Service",
                  name: "Obras y Diseño",
                  description:
                    "Diseño, ejecución y supervisión de obras civiles en Colombia",
                  provider: {
                    "@type": "Organization",
                    name: "Torhann Ingeniería S.A.S.",
                  },
                  areaServed: { "@type": "Country", name: "Colombia" },
                  serviceType: "Ingeniería Civil",
                },
              },
              {
                "@type": "ListItem",
                position: 2,
                item: {
                  "@type": "Service",
                  name: "Consultoría Especializada",
                  description:
                    "Consultoría técnica especializada en gestión ambiental y proyectos en Colombia",
                  provider: {
                    "@type": "Organization",
                    name: "Torhann Ingeniería S.A.S.",
                  },
                  areaServed: { "@type": "Country", name: "Colombia" },
                  serviceType: "Consultoría Técnica",
                },
              },
              {
                "@type": "ListItem",
                position: 3,
                item: {
                  "@type": "Service",
                  name: "Marketing Digital",
                  description:
                    "Servicios de marketing digital para empresas de ingeniería en Colombia",
                  provider: {
                    "@type": "Organization",
                    name: "Torhann Ingeniería S.A.S.",
                  },
                  areaServed: { "@type": "Country", name: "Colombia" },
                  serviceType: "Marketing Digital",
                },
              },
              {
                "@type": "ListItem",
                position: 4,
                item: {
                  "@type": "Service",
                  name: "Capacitación Empresarial",
                  description:
                    "Capacitación en normativas técnicas y procesos empresariales en Colombia",
                  provider: {
                    "@type": "Organization",
                    name: "Torhann Ingeniería S.A.S.",
                  },
                  areaServed: { "@type": "Country", name: "Colombia" },
                  serviceType: "Capacitación",
                },
              },
              {
                "@type": "ListItem",
                position: 5,
                item: {
                  "@type": "Service",
                  name: "Sostenibilidad",
                  description:
                    "Servicios de sostenibilidad ambiental y bonos de carbono en Colombia",
                  provider: {
                    "@type": "Organization",
                    name: "Torhann Ingeniería S.A.S.",
                  },
                  areaServed: { "@type": "Country", name: "Colombia" },
                  serviceType: "Sostenibilidad Ambiental",
                },
              },
              {
                "@type": "ListItem",
                position: 6,
                item: {
                  "@type": "Service",
                  name: "Drones y Geoespacial",
                  description:
                    "Servicios de topografía con drones y análisis geoespacial en Colombia",
                  provider: {
                    "@type": "Organization",
                    name: "Torhann Ingeniería S.A.S.",
                  },
                  areaServed: { "@type": "Country", name: "Colombia" },
                  serviceType: "Topografía y Geoespacial",
                },
              },
            ],
          }),
        }}
      />
    </section>
  );
}
