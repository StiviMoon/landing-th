import SectionHeading from "./SectionHeading";

export default function Timeline() {
  const milestones = [
    {
      year: "2017",
      title: "Inicio de Experiencia",
      description:
        "Inicio de experiencia en obras y gestión de proyectos de ingeniería.",
    },
    {
      year: "2018-2020",
      title: "Diseño Especializado",
      description:
        "Diseño estructural e hidráulico de obras de protección y desarrollo de expertise técnico.",
    },
    {
      year: "2020",
      title: "Desarrollo de Marca",
      description:
        "Desarrollo de marca asociada e inicio de nuevas líneas de negocio.",
    },
    {
      year: "2020 - 2021",
      title: "Diseño de plantas agroindustriales",
      description:
        "Diseño de plantas agroindustriales para el sector agroindustrial.",
    },
    {
      year: "2022",
      title: "Estandarización de Procesos",
      description:
        "Participación en estandarización de procesos con empresas aliadas del sector.",
    },
    {
      year: "2023-2024",
      title: "Supervisión de Obras Civiles",
      description:
        "Supervisión de obras civiles con empresas como Halliburton y consolidación de servicios.",
    },
    {
      year: "2025",
      title: "Consolidación Empresarial",
      description:
        "Consolidación de Torhann Ingeniería S.A.S. como empresa formal y líder en el sector.",
    },
  ];

  return (
    <section
      id="trayectoria"
      className="py-20 md:py-28 bg-light"
      aria-label="Trayectoria de Torhann Ingeniería en Colombia"
    >
      <div className="container mx-auto px-4">
        <SectionHeading
          index="04"
          kicker="Trayectoria"
          title="Nuestra trayectoria"
        >
          Un recorrido de crecimiento constante y consolidación en el sector de
          la ingeniería colombiana.
        </SectionHeading>

        <ol className="max-w-3xl border-l border-primary/20 ml-1">
          {milestones.map((milestone) => (
            <li key={milestone.year + milestone.title} className="relative pl-8 pb-10 last:pb-0">
              <span
                className="absolute left-0 top-1.5 size-2.5 -translate-x-[5px] rounded-full bg-highlight"
                aria-hidden
              />
              <p className="font-display text-sm tabular-nums tracking-[0.14em] text-highlight">
                {milestone.year}
              </p>
              <h3 className="mt-1 font-display text-lg md:text-xl font-semibold text-primary">
                {milestone.title}
              </h3>
              <p className="mt-2 text-sm md:text-base text-muted leading-relaxed">
                {milestone.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
