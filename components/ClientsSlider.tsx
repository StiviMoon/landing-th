"use client";

import Image from "next/image";
import SectionHeading from "./SectionHeading";

export default function ClientsSlider() {
  const clients = [
    { name: "Agrosolar", logo: "/agro.png" },
    { name: "Pilis", logo: "/pill.png" },
    { name: "Almopan", logo: "/pan.jpg" },
  ];

  const row = (dup: boolean) =>
    clients.map((client) => (
      <div
        key={`${client.name}-${dup ? "b" : "a"}`}
        className="flex h-24 md:h-28 w-44 md:w-52 shrink-0 items-center justify-center px-6"
      >
        <Image
          src={client.logo}
          alt={dup ? "" : client.name}
          width={160}
          height={80}
          className="max-h-14 md:max-h-16 w-auto object-contain opacity-70"
        />
      </div>
    ));

  return (
    <section
      id="clientes"
      className="py-14 md:py-20 bg-light border-y border-primary/10"
      aria-label="Clientes y aliados de Torhann Ingeniería en Colombia"
    >
      <div className="container mx-auto px-4">
        <SectionHeading
          index="07"
          kicker="Aliados"
          title="Quienes confían en el trabajo"
        >
          Empresas del sector agroindustrial y de alimentos con las que hemos
          ejecutado consultoría, planta y procesos.
        </SectionHeading>

        <div className="logo-marquee relative overflow-hidden">
          <div className="logo-track flex w-max items-center">
            <div className="flex">{row(false)}</div>
            <div className="flex" aria-hidden="true">
              {row(true)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
