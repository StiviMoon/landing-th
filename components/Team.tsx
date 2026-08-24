import Image from "next/image";
import SectionHeading from "./SectionHeading";

export default function Team() {
  const teamMembers = [
    {
      name: "Johann Hernán León",
      position: "Gerente General",
      description:
        "Ingeniero Agroindustrial con formación en Gestión Ambiental. Experiencia en diseño de plantas alimentarias, normativas ISO y análisis financiero para PYMES en Colombia.",
      image: "/johann.jpeg",
      expertise: [
        "Ingeniería Agroindustrial",
        "Gestión Ambiental",
        "Normativas ISO",
        "Análisis Financiero",
      ],
      education: "Ingeniero Agroindustrial",
      experience: "7+ años",
    },
    {
      name: "Néstor Miguel Ramírez",
      position: "Gerente Comercial",
      description:
        "Ingeniero Civil con especialización en Ingeniería Hidráulica y Gestión de Cuencas. Experto en modelación hidráulica, diseño de redes, gestión de riesgo y proyectos públicos en Colombia.",
      image: "/miguel.jpeg",
      expertise: [
        "Ingeniería Civil",
        "Ingeniería Hidráulica",
        "Gestión de Cuencas",
        "Proyectos Públicos",
      ],
      education: "Ingeniero Civil",
      experience: "7+ años",
    },
    {
      name: "Gisell Alexa Roa Reyes",
      position: "Directora técnica de operaciones",
      description:
        "Ingeniera agroindustrial. Diplomado en líder de implementación en ISO 22000. Dirige la operación técnica de los proyectos con foco en procesos, inocuidad y cumplimiento normativo.",
      image: "/gisell.jpeg",
      expertise: [
        "Ingeniería Agroindustrial",
        "ISO 22000",
        "Operaciones técnicas",
        "Sistemas de gestión",
      ],
      education: "Ingeniera agroindustrial",
      experience: "4+ años",
    },
  ];

  return (
    <section
      id="equipo"
      className="section-y bg-primary"
      aria-label="Equipo de ingenieros en Colombia"
    >
      <div className="container mx-auto px-4">
        <SectionHeading
          index="05"
          kicker="Equipo"
          invert
          title="Ingenieros en Colombia"
        >
          Profesionales interdisciplinarios comprometidos con la excelencia en
          cada proyecto.
        </SectionHeading>

        <section
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-light/10 border border-light/10 max-w-6xl"
          aria-label="Miembros del equipo"
        >
          {teamMembers.map((member) => (
            <article key={member.name} className="bg-primary p-5 md:p-8">
              <div className="relative w-28 h-28 mb-5">
                <Image
                  src={member.image}
                  alt={`${member.name} - ${member.position} en Torhann Ingeniería Colombia`}
                  fill
                  className="object-cover"
                  style={{ objectPosition: "center top" }}
                />
              </div>
              <h3 className="font-display text-xl font-semibold text-light">
                {member.name}
              </h3>
              <p className="mt-1 text-sm text-highlight">{member.position}</p>
              <p className="mt-4 text-sm text-light/75 leading-relaxed">
                {member.description}
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {member.expertise.map((skill) => (
                  <li
                    key={skill}
                    className="text-[0.6875rem] uppercase tracking-[0.08em] text-light/70 border border-light/20 px-2 py-1"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
              <dl className="mt-5 grid grid-cols-2 gap-4 text-sm">
                <div>
                  <dt className="text-light/50 uppercase tracking-[0.12em] text-[0.6875rem]">
                    Formación
                  </dt>
                  <dd className="text-light mt-1">{member.education}</dd>
                </div>
                <div>
                  <dt className="text-light/50 uppercase tracking-[0.12em] text-[0.6875rem]">
                    Experiencia
                  </dt>
                  <dd className="text-light mt-1">{member.experience}</dd>
                </div>
              </dl>
            </article>
          ))}
        </section>

        <dl className="mt-10 grid grid-cols-3 gap-2 md:gap-4 max-w-xl border-t border-light/15 pt-6 md:pt-8">
          <div>
            <dt className="text-[0.6rem] md:text-[0.6875rem] uppercase tracking-[0.08em] text-light/50 leading-tight">
              Años combinados
            </dt>
            <dd className="font-display text-lg md:text-2xl font-semibold text-light mt-1">
              18+
            </dd>
          </div>
          <div>
            <dt className="text-[0.6rem] md:text-[0.6875rem] uppercase tracking-[0.08em] text-light/50 leading-tight">
              Proyectos
            </dt>
            <dd className="font-display text-lg md:text-2xl font-semibold text-light mt-1">
              50+
            </dd>
          </div>
          <div>
            <dt className="text-[0.6rem] md:text-[0.6875rem] uppercase tracking-[0.08em] text-light/50 leading-tight">
              Compromiso
            </dt>
            <dd className="font-display text-lg md:text-2xl font-semibold text-light mt-1">
              100%
            </dd>
          </div>
        </dl>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Equipo de Ingenieros en Colombia",
            description:
              "Equipo profesional de ingenieros especializados en servicios de ingeniería en Colombia",
            url: "https://torhanningenieriasas.com/#equipo",
            numberOfItems: 3,
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                item: {
                  "@type": "Person",
                  name: "Johann Hernán León",
                  jobTitle: "Gerente General",
                  description:
                    "Ingeniero Agroindustrial con formación en Gestión Ambiental en Colombia",
                  knowsAbout: [
                    "Ingeniería Agroindustrial",
                    "Gestión Ambiental",
                    "Normativas ISO",
                    "Análisis Financiero",
                  ],
                  worksFor: {
                    "@type": "Organization",
                    name: "Torhann Ingeniería S.A.S.",
                  },
                },
              },
              {
                "@type": "ListItem",
                position: 2,
                item: {
                  "@type": "Person",
                  name: "Néstor Miguel Ramírez",
                  jobTitle: "Gerente Comercial",
                  description:
                    "Ingeniero Civil especializado en Ingeniería Hidráulica y Gestión de Cuencas en Colombia",
                  knowsAbout: [
                    "Ingeniería Civil",
                    "Ingeniería Hidráulica",
                    "Gestión de Cuencas",
                    "Proyectos Públicos",
                  ],
                  worksFor: {
                    "@type": "Organization",
                    name: "Torhann Ingeniería S.A.S.",
                  },
                },
              },
              {
                "@type": "ListItem",
                position: 3,
                item: {
                  "@type": "Person",
                  name: "Gisell Alexa Roa Reyes",
                  jobTitle: "Directora técnica de operaciones",
                  description:
                    "Ingeniera agroindustrial. Diplomado en líder de implementación en ISO 22000.",
                  knowsAbout: [
                    "Ingeniería Agroindustrial",
                    "ISO 22000",
                    "Operaciones técnicas",
                    "Sistemas de gestión",
                  ],
                  worksFor: {
                    "@type": "Organization",
                    name: "Torhann Ingeniería S.A.S.",
                  },
                },
              },
            ],
          }),
        }}
      />
    </section>
  );
}
