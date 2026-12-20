// Navegação por âncoras: o topo do bloco de título fica 20px abaixo das barras fixas.
export const GAP_ANCORA = 20;

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function isMobile() {
  return typeof window !== 'undefined' && window.innerWidth <= 1024;
}

// Atualiza a URL sem recarregar (falha em iframes e pré-visualizações, por isso try/catch)
export function replaceHash(hash) {
  try {
    window.history.replaceState(null, '', hash);
  } catch {
    /* ignora */
  }
}

// Calcula a posição de rolagem para a seção `id`. Retorna { y, esconderHeader, alvo }.
export function calcularDestino(id) {
  const sec = document.querySelector(id);
  if (!sec) return null;
  const alvo = sec.querySelector('[data-anchor-target]') || sec;
  // Revelações ainda não exibidas deslocam o bloco; desconta o deslocamento da animação
  const deslocado = alvo.classList.contains('kl-rv') && !alvo.classList.contains('kl-in');
  const shift = deslocado && !prefersReducedMotion() ? 22 : 0;
  alvo.classList.add('kl-in');
  const top = alvo.getBoundingClientRect().top + window.scrollY - shift;
  const descendo = top > window.scrollY;
  const esconderHeader = isMobile() && descendo && top > 300;
  const header = document.getElementById('kl-header');
  const subnav = document.getElementById('kl-subnav');
  const barras = (esconderHeader ? 0 : header?.offsetHeight || 0) + (subnav?.offsetHeight || 0);
  return { y: Math.max(0, top - barras - GAP_ANCORA), esconderHeader, alvo };
}
