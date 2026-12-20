export const WHATSAPP_NUMBER = '5535984331546';

// Abre o WhatsApp com a mensagem pré-preenchida, em nova aba.
export function buildWhatsAppUrl(text) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export function openWhatsApp(text) {
  try {
    window.open(buildWhatsAppUrl(text), '_blank', 'noopener,noreferrer');
  } catch {
    /* bloqueio de pop-up: o link de fallback fica disponível na interface */
  }
}
