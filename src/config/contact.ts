/**
 * WhatsApp click-to-chat (wa.me). Digits only: country code + number, no + or spaces.
 * +91 77998 02646 → 917799802646
 */
export const WHATSAPP_NUMBER_E164 = "917799802646";

const DEFAULT_MESSAGE = "Hi, I need help with GigShield.";

export function getWhatsAppContactUrl(message: string = DEFAULT_MESSAGE): string {
  return `https://wa.me/${WHATSAPP_NUMBER_E164}?text=${encodeURIComponent(message)}`;
}

export function openWhatsAppContact(message?: string): void {
  const url = getWhatsAppContactUrl(message);
  window.open(url, "_blank", "noopener,noreferrer");
}
