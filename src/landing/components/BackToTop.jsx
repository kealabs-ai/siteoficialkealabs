import React, { useEffect, useState } from 'react';
import { flutuantes } from '../../content/home';
import { Icone } from '../icons';
import { prefersReducedMotion } from '../lib/scroll';

// Botão "voltar ao topo" (aparece depois de 900px de rolagem)
export default function BackToTop() {
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisivel(window.scrollY > 900);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const topo = () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    document.getElementById('main')?.focus({ preventScroll: true });
  };

  return (
    <button
      type="button"
      onClick={topo}
      aria-label={flutuantes.topo}
      className={`fixed bottom-[22px] left-[22px] z-[70] grid h-12 w-12 place-items-center rounded-full border border-kl-line bg-white text-kl-ink shadow-kl transition-all duration-200 ${
        visivel ? 'visible opacity-100' : 'invisible opacity-0'
      }`}
    >
      <Icone nome="up" />
    </button>
  );
}
