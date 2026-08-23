"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import SectionHeading from "./SectionHeading";

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const galleryImages = [
    {
      src: "/puente.jpeg",
      alt: "Equipo de Torhann realizando levantamiento topográfico con drones",
      title: "Levantamiento Topográfico",
    },
    {
      src: "/rio.jpeg",
      alt: "Ingenieros de Torhann supervisando obra civil",
      title: "Supervisión de Obras",
    },
    {
      src: "/mesa.jpeg",
      alt: "Consultoría ambiental en campo",
      title: "Consultoría Ambiental",
    },
    {
      src: "/puente2.jpeg",
      alt: "Equipo trabajando en diseño estructural",
      title: "Diseño Estructural",
    },
    {
      src: "/charla1.jpeg",
      alt: "Análisis de calidad en planta agroindustrial",
      title: "Control de Calidad",
    },
    {
      src: "/charla.jpeg",
      alt: "Capacitación empresarial en normativas técnicas",
      title: "Capacitación Técnica",
    },
  ];

  useEffect(() => {
    if (selectedImage === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedImage(null);
      if (e.key === "ArrowRight") {
        setSelectedImage((i) =>
          i === null ? i : (i + 1) % galleryImages.length
        );
      }
      if (e.key === "ArrowLeft") {
        setSelectedImage((i) =>
          i === null ? i : (i - 1 + galleryImages.length) % galleryImages.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedImage, galleryImages.length]);

  return (
    <section id="galeria" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <SectionHeading
          index="06"
          kicker="Galería"
          title="Nuestro trabajo en acción"
        >
          Cómo el equipo desarrolla proyectos de ingeniería con estándares de
          calidad y profesionalismo.
        </SectionHeading>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-primary/12 border border-primary/12">
          {galleryImages.map((image, index) => (
            <button
              key={image.src}
              type="button"
              className="relative text-left bg-primary group min-h-[12rem]"
              onClick={() => setSelectedImage(index)}
            >
              <div className="aspect-[4/3] relative">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-primary/30" />
                <h3 className="absolute bottom-0 left-0 right-0 p-4 font-display text-light text-sm md:text-base">
                  {image.title}
                </h3>
              </div>
            </button>
          ))}
        </div>

        {selectedImage !== null && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-primary/92 p-4"
            role="dialog"
            aria-modal="true"
            aria-label={galleryImages[selectedImage].title}
          >
            <button
              type="button"
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 size-11 flex items-center justify-center text-light"
              aria-label="Cerrar"
            >
              <X className="h-6 w-6" />
            </button>
            <Image
              src={galleryImages[selectedImage].src}
              alt={galleryImages[selectedImage].alt}
              width={800}
              height={600}
              className="max-h-[80vh] object-contain w-full max-w-4xl"
            />
            <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-light text-sm max-w-xl text-center px-4">
              {galleryImages[selectedImage].title}
            </p>
            <button
              type="button"
              onClick={() =>
                setSelectedImage(
                  (selectedImage - 1 + galleryImages.length) %
                    galleryImages.length
                )
              }
              className="absolute left-3 top-1/2 -translate-y-1/2 size-11 flex items-center justify-center text-light bg-primary/50"
              aria-label="Anterior"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              type="button"
              onClick={() =>
                setSelectedImage((selectedImage + 1) % galleryImages.length)
              }
              className="absolute right-3 top-1/2 -translate-y-1/2 size-11 flex items-center justify-center text-light bg-primary/50"
              aria-label="Siguiente"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
