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
      className="fixed z-50 size-12 md:size-14 flex items-center justify-center bg-whatsapp text-white shadow-lg right-3 md:right-6 bottom-[max(0.75rem,env(safe-area-inset-bottom))]"
    >
      <img src="/was.webp" alt="" className="w-6 h-6 md:w-7 md:h-7 object-contain" />
    </button>
  );
}
