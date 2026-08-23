export const WHATSAPP_NUMBER = "573148176370";

export function buildQuoteWhatsAppMessage(data: {
  name: string;
  phone: string;
  email: string;
  message: string;
}): string {
  return [
    "Estimado equipo de Torhann Ingeniería S.A.S.,",
    "",
    "Solicito una cotización de sus servicios de ingeniería.",
    "",
    `Nombre: ${data.name.trim()}`,
    `Teléfono: ${data.phone.trim()}`,
    `Correo: ${data.email.trim()}`,
    "",
    "Descripción del proyecto:",
    data.message.trim(),
    "",
    "Quedo atento a su respuesta.",
    "Gracias.",
  ].join("\n");
}

export function whatsappUrl(text: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export function openWhatsApp(text: string): void {
  const url = whatsappUrl(text);
  const opened = window.open(url, "_blank", "noopener,noreferrer");
  if (!opened) {
    window.location.href = url;
  }
}
