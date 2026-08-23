import SectionHeading from "./SectionHeading";

export default function Benefits() {
  const benefits = [
    "Monitoreo y mejora continua de los proyectos",
    "Diseños estructurados y seguimiento profesional",
    "Capacitación continua para el personal de nuestros clientes",
    "Estrategias alineadas con las metas de sostenibilidad de Colombia 2050",
    "Producción de contenido de valor para captar nuevos clientes",
    "Acompañamiento técnico permanente durante todo el proceso",
  ];

  return (
    <section
      id="beneficios"
      className="py-20 md:py-24 bg-primary text-light blueprint-grid"
      aria-label="Beneficios de trabajar con Torhann Ingeniería en Colombia"
    >
      <div className="container mx-auto px-4">
        <SectionHeading
          index="03"
          kicker="Beneficios"
          invert
          title="Por qué trabajar con nosotros"
        >
          Resultados con soporte permanente y compromiso con la excelencia en
          cada proyecto.
        </SectionHeading>

        <ol className="grid grid-cols-1 md:grid-cols-2 gap-px bg-light/10 border border-light/10">
          {benefits.map((benefit, index) => (
            <li
              key={benefit}
              className="bg-primary/80 p-5 md:p-6 flex gap-4"
            >
              <span className="font-display text-highlight tabular-nums text-sm tracking-[0.12em]">
                0{index + 1}
              </span>
              <p className="text-sm md:text-base text-light/90 leading-relaxed">
                {benefit}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
