"use client";

import Image from "next/image";
import SectionHeading from "./SectionHeading";

export default function ClientsSlider() {
  const clients = [
    { name: "Agro", logo: "/agro.png" },
    { name: "Pilis", logo: "/pill.png" },
    { name: "T", logo: "/logo.png" },
    { name: "Pan", logo: "/pan.jpg" },
  ];

  return (
    <section
      id="clientes"
      className="py-20 md:py-24 bg-light"
      aria-label="Clientes y aliados de Torhann Ingeniería en Colombia"
    >
      <div className="container mx-auto px-4">
        <SectionHeading
          index="07"
          kicker="Aliados"
          title="Clientes y aliados"
        >
          Organizaciones públicas y privadas a nivel nacional, incluyendo
          entidades gubernamentales y empresas del sector.
        </SectionHeading>

        <div className="relative overflow-hidden border border-primary/12">
          <div className="flex w-max animate-scroll">
            {[...clients, ...clients].map((client, index) => (
              <div
                key={`${client.name}-${index}`}
                className="flex-shrink-0 flex items-center justify-center border-r border-primary/10 px-10 py-8"
                style={{ minWidth: "160px", height: "140px" }}
              >
                <Image
                  src={client.logo}
                  alt={client.name}
                  width={120}
                  height={80}
                  className="object-contain max-h-16 w-auto grayscale"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
