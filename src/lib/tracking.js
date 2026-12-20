// Medição pronta para GA4 / Google Tag Manager via window.dataLayer.
// Toda chamada é protegida: nunca deve quebrar a interface.
export function track(event, payload = {}) {
  try {
    if (typeof window === 'undefined') return;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event, ...payload });
  } catch {
    /* ignora falhas de medição */
  }
}

export const trackCta = (cta) => track('cta_click', { cta });
export const trackFormSubmit = (via, servico) => track('form_submit', { via, servico });
