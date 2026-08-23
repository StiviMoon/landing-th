"use client";

import { openWhatsApp } from "@/lib/whatsapp";

export default function WhatsAppButton() {
  const handleClick = () => {
    openWhatsApp(
      "Hola, me interesa conocer los servicios de Torhann Ingeniería. ¿Podrían orientarme?"
    );
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Chatea con nosotros en WhatsApp"
      className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-50 size-14 flex items-center justify-center bg-whatsapp text-white shadow-lg"
    >
      <img src="/was.webp" alt="" className="w-7 h-7 object-contain" />
    </button>
  );
}
